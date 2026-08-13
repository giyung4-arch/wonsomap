"use strict";

/*
 * Lightweight maintenance checks for Wonso Map.
 * Run with: node scripts/verify-site-data.js
 * No package or browser is required.
 */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
global.window = global;

for (const filename of ["periodic-data.js", "glossary-data.js", "relationship-data.js"]) {
  const source = fs.readFileSync(path.join(root, "assets", "js", filename), "utf8");
  vm.runInThisContext(source, { filename });
}

const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

const elements = global.PERIODIC_DATA;
const glossary = global.GLOSSARY;
const relationships = global.WONSO_RELATIONSHIPS;
const confusablePairs = global.WONSO_CONFUSABLE_PAIRS;
const appSource = fs.readFileSync(path.join(root, "assets", "js", "app.js"), "utf8");

assert(Array.isArray(elements) && elements.length === 118, "Expected exactly 118 elements.");
elements.forEach((element, index) => {
  assert(element.atomicNumber === index + 1, `Atomic-number sequence failed at position ${index + 1}.`);
  assert(Boolean(element.symbol && element.nameKo && element.nameEn), `Missing identity field for Z=${index + 1}.`);
  assert(Array.isArray(element.aliasesKo), `Missing aliases array for Z=${index + 1}.`);
  assert(Boolean(element.mass?.kind && element.mass?.label && element.mass?.display), `Missing mass label for Z=${index + 1}.`);
  if (element.material) {
    assert(
      ["compound", "element", "gas", "device", "mineral", "ion", "material"].includes(element.material.type),
      `Unexpected related-example type for Z=${index + 1}.`
    );
  }
});

const superscriptDigits = Object.freeze({
  "\u2070": 0, "\u00b9": 1, "\u00b2": 2, "\u00b3": 3, "\u2074": 4,
  "\u2075": 5, "\u2076": 6, "\u2077": 7, "\u2078": 8, "\u2079": 9
});
const coreElectronCounts = Object.freeze({ Ne: 10, Ar: 18, Kr: 36, Xe: 54, Rn: 86, Cd: 48, Hg: 80 });

function electronCount(configuration) {
  const core = configuration.match(/^\[([^\]]+)\]/);
  let count = core ? coreElectronCounts[core[1]] : 0;
  if (core && count === undefined) return Number.NaN;
  const tail = configuration.replace(/^\[[^\]]+\]\s*/, "");
  for (const match of tail.matchAll(/\d[spdf]([\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079]+)/g)) {
    count += [...match[1]].reduce((number, digit) => number * 10 + superscriptDigits[digit], 0);
  }
  return count;
}

elements.filter((element) => element.atomicNumber <= 108).forEach((element) => {
  assert(Boolean(element.spectra?.configuration), `Missing NIST configuration for Z=${element.atomicNumber}.`);
  assert(
    electronCount(element.spectra.configuration) === element.atomicNumber,
    `Electron count does not match Z for ${element.symbol}.`
  );
});

for (const expectation of [
  ["Na", "소듐"], ["K", "포타슘"], ["F", "플루오린"], ["Db", "두브늄"]
]) {
  const [symbol, searchableName] = expectation;
  const element = elements.find((item) => item.symbol === symbol);
  assert(Boolean(element), `Missing ${symbol}.`);
  assert(
    [element?.symbol, element?.nameKo, element?.nameEn, ...(element?.aliasesKo || [])].includes(searchableName),
    `${searchableName} is not searchable for ${symbol}.`
  );
}

const resolveInput = (value) => {
  const query = String(value).trim().toLowerCase();
  return elements.find((element) => [
    element.symbol, element.nameKo, element.nameEn, String(element.atomicNumber), ...element.aliasesKo
  ].some((candidate) => String(candidate).toLowerCase() === query));
};
for (const [query, atomicNumber] of [["Na", 11], ["나트륨", 11], ["sodium", 11], ["11", 11], ["소듐", 11], ["Cl", 17], ["chlorine", 17]]) {
  assert(resolveInput(query)?.atomicNumber === atomicNumber, `Comparison search does not resolve ${query}.`);
}

const symbolSet = new Set(elements.map((element) => element.symbol));
const conceptSet = new Set(glossary.map((item) => item.id));
const requiredRelationshipPairs = [
  "H-Na", "Li-Na", "Na-K", "Be-Mg", "F-Cl", "O-S", "C-Si", "He-Ne", "Ne-Ar", "Na-Cl", "Mg-O", "Na-Mg"
];
const canonicalPair = (first, second) => [first, second].sort().join("-");
const knownRelationshipPairs = new Set(relationships.map((item) => canonicalPair(...item.pair)));

requiredRelationshipPairs.forEach((pair) => {
  assert(knownRelationshipPairs.has(canonicalPair(...pair.split("-"))), `Missing reviewed relationship card ${pair}.`);
});

relationships.forEach((relationship) => {
  assert(relationship.pair?.length === 2 && relationship.pair.every((symbol) => symbolSet.has(symbol)), `Invalid relationship symbols: ${relationship.pair}.`);
  assert(Boolean(relationship.title && relationship.caution && relationship.reviewedAt), `Incomplete relationship card: ${relationship.pair}.`);
  assert(Array.isArray(relationship.same) && relationship.same.length > 0, `Missing shared facts: ${relationship.pair}.`);
  assert(Array.isArray(relationship.different) && relationship.different.length > 0, `Missing differing facts: ${relationship.pair}.`);
  assert(Array.isArray(relationship.reason) && relationship.reason.length > 0, `Missing reason chain: ${relationship.pair}.`);
  relationship.concepts.forEach((id) => assert(conceptSet.has(id), `Missing relationship concept ${id}.`));
});

assert(Array.isArray(confusablePairs) && confusablePairs.length === 6, "Expected six confusable-pair cards.");
confusablePairs.forEach((pair) => {
  assert(Boolean(pair.left?.definition && pair.right?.definition && pair.shared && pair.condition), `Incomplete confusable pair ${pair.id}.`);
  pair.concepts.forEach((id) => assert(conceptSet.has(id), `Missing confusable-pair concept ${id}.`));
});

const lanthanides = elements.filter((element) => element.category === "lanthanide");
const actinides = elements.filter((element) => element.category === "actinide");
assert(lanthanides.length === 15, "Expected 15 lanthanides.");
assert(actinides.length === 15, "Expected 15 actinides.");
[26, 29, 57, 89, 109, 118].forEach((atomicNumber) => assert(Boolean(elements[atomicNumber - 1]), `Missing check element Z=${atomicNumber}.`));
assert(elements.slice(108).every((element) => !element.spectra), "Z=109–118 must remain without unverified NIST spectra fields.");

assert(appSource.includes("function setComparisonSelection"), "Comparison selection handler is missing.");
assert(appSource.includes("function resolveComparisonElement"), "Comparison text-search resolver is missing.");
assert(appSource.includes("data-relationship-save"), "Relationship save control is missing.");
assert(appSource.includes("data-exploration-clear"), "Exploration clear control is missing.");
assert(appSource.includes("matchingSeries"), "Series-search reveal logic is missing.");
assert(appSource.includes("atomicNumber >= 104"), "Superheavy-data limitation guard is missing.");
assert(appSource.includes("role=\"tablist\""), "Accessible comparison-view tabs are missing.");
assert(appSource.includes("role=\"tabpanel\""), "Accessible comparison-view panel is missing.");
assert(appSource.includes("ArrowLeft") && appSource.includes("ArrowRight"), "Keyboard tab navigation is missing.");
assert(appSource.includes("for=\"relationship-left\""), "First comparison selection label is missing.");
assert(appSource.includes("for=\"relationship-right\""), "Second comparison selection label is missing.");
assert(appSource.includes("list=\"relationship-options\""), "Comparison suggestion list is missing.");
const factMarkupSource = appSource.slice(appSource.indexOf("function factMarkup"), appSource.indexOf("function factDifference"));
assert(!factMarkupSource.includes("phaseChange"), "Relationship facts must not include phase-change values.");

const indexSource = fs.readFileSync(path.join(root, "index.html"), "utf8");
const stylesheet = fs.readFileSync(path.join(root, "assets", "css", "site.css"), "utf8");
assert(indexSource.indexOf("glossary-data.js") < indexSource.indexOf("relationship-data.js"), "Relationship data must load after glossary data.");
assert(indexSource.indexOf("relationship-data.js") < indexSource.indexOf("app.js"), "Relationship data must load before app.js.");
assert(!indexSource.includes("전이 금속"), "Use d-block-position wording instead of a universal transition-metal label.");
assert(stylesheet.includes("@media (max-width: 760px)") && stylesheet.includes(".comparison-picker { grid-template-columns: 1fr;"), "Narrow-screen comparison layout is missing.");
assert(stylesheet.includes(".exploration-history-grid { grid-template-columns: 1fr;"), "Narrow-screen history layout is missing.");

const localPath = (reference, from) => {
  const clean = reference.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(clean)) return null;
  return path.resolve(path.dirname(from), clean);
};
for (const filename of fs.readdirSync(root).filter((item) => item.endsWith(".html"))) {
  const fullPath = path.join(root, filename);
  const source = fs.readFileSync(fullPath, "utf8");
  for (const match of source.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    const target = localPath(match[1], fullPath);
    if (target) assert(fs.existsSync(target), `Broken local reference in ${filename}: ${match[1]}`);
  }
}

if (failures.length) {
  console.error(`Verification failed (${failures.length}):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log("Verified: 118 elements, configurations through Z=108, relationships, confusable pairs, and guarded explorer behavior.");
}
