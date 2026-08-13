/* global WONSO_CONFIG, PERIODIC_DATA, PERIODIC_DATA_VALIDATION, GLOSSARY */
(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const categoryColor = {
    metal: "#fce2b8", metalloid: "#e6dcfa", nonmetal: "#cbeee3", unknown: "#e8edf1"
  };
  const relatedExampleTypes = Object.freeze({
    compound: "화합물", element: "원소 물질", gas: "기체", device: "기기", mineral: "광물", ion: "이온", material: "재료"
  });

  const localStore = Object.freeze({
    read(key, fallback) {
      try {
        const value = window.localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch {
        return fallback;
      }
    },
    write(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Local exploration still works when browser storage is unavailable.
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Nothing to clear when browser storage is unavailable.
      }
    }
  });

  function tooltipTextFor(target) {
    if (target.dataset.tooltip) return target.dataset.tooltip;
    const conceptId = target.dataset.concept;
    const concept = conceptId ? GLOSSARY.find((item) => item.id === conceptId) : null;
    return concept ? concept.summary : "";
  }

  function initHoverNotes() {
    const note = document.createElement("div");
    note.className = "hover-note";
    note.id = "hover-note";
    note.setAttribute("role", "tooltip");
    document.body.appendChild(note);
    let timer = null;
    let activeTarget = null;

    function position(target) {
      const rect = target.getBoundingClientRect();
      const noteWidth = Math.min(310, window.innerWidth - 28);
      let left = rect.right + 10;
      let top = rect.top - 8;
      if (left + noteWidth > window.innerWidth - 12) left = Math.max(12, rect.left - noteWidth - 10);
      if (top < 12) top = Math.min(window.innerHeight - 80, rect.bottom + 10);
      note.style.left = `${left}px`;
      note.style.top = `${top}px`;
    }

    function show(target, immediate) {
      const text = tooltipTextFor(target);
      if (!text) return;
      window.clearTimeout(timer);
      const reveal = () => {
        activeTarget = target;
        note.textContent = text;
        position(target);
        note.classList.add("is-visible");
        target.setAttribute("aria-describedby", "hover-note");
      };
      if (immediate) reveal(); else timer = window.setTimeout(reveal, 350);
    }

    function hide(target) {
      window.clearTimeout(timer);
      if (activeTarget === target) {
        note.classList.remove("is-visible");
        target.removeAttribute("aria-describedby");
        activeTarget = null;
      }
    }

    document.addEventListener("pointerover", (event) => {
      const target = event.target.closest("[data-tooltip], [data-concept]");
      if (target && !target.contains(event.relatedTarget)) show(target, false);
    });
    document.addEventListener("pointerout", (event) => {
      const target = event.target.closest("[data-tooltip], [data-concept]");
      if (target && !target.contains(event.relatedTarget)) hide(target);
    });
    document.addEventListener("focusin", (event) => {
      const target = event.target.closest("[data-tooltip], [data-concept]");
      if (target) show(target, true);
    });
    document.addEventListener("focusout", (event) => {
      const target = event.target.closest("[data-tooltip], [data-concept]");
      if (target) hide(target);
    });
    window.addEventListener("scroll", () => activeTarget && position(activeTarget), { passive: true });
    window.addEventListener("resize", () => activeTarget && position(activeTarget));
  }

  function initNavigation() {
    const toggle = byId("nav-toggle");
    const nav = byId("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  function getElementSearchText(element) {
    return [
      element.atomicNumber,
      element.symbol,
      element.nameEn,
      element.nameKo,
      ...element.aliasesKo,
      element.simpleCategoryLabel,
      element.subgroupLabel,
      element.categoryLabel,
      `주기 ${element.period}`,
      element.group ? `족 ${element.group}` : ""
    ].join(" ").toLowerCase();
  }

  function universalElementDetail(element) {
    if (element.atomicNumber >= 104) {
      return {
        outer: "자료 제한",
        ion: "확인된 자료가 제한적",
        bonding: "확인된 자료가 제한적",
        text: `${element.nameKo}은(는) ${element.period}주기 ${element.group || "표 아래"} 위치에 놓인다. 초중원소의 화학 성질은 실험 자료가 제한되거나 예측을 포함할 수 있어, 이 사이트에서는 위치와 검증된 기본 표기만 우선 보여 준다.`
      };
    }
    const groupValence = element.group && element.group >= 13 ? element.group - 10 : null;
    const location = element.group ? `${element.period}주기 ${element.group}족` : `${element.period}주기 f-블록 배열`;
    switch (element.category) {
      case "alkali":
        return { outer: "1", ion: "+1 이온이 흔함", bonding: "금속 결합 · 염류에서 이온 결합", text: `${element.nameKo}은(는) ${location}의 알칼리 금속이다. 최외각 전자 1개를 잃어 +1 이온이 되는 경향이 있으며, 비금속 음이온과 이온성 화합물을 이룬다.` };
      case "alkaline":
        return { outer: "2", ion: "+2 이온이 흔함", bonding: "금속 결합 · 염류에서 이온 결합", text: `${element.nameKo}은(는) ${location}의 알칼리 토금속이다. 최외각 전자 2개를 잃어 +2 이온이 되는 경향이 있으며, 산화물·할로젠화물 등에서 이온성 화합물을 이룬다.` };
      case "halogen":
        return { outer: "7", ion: "−1 이온이 흔함", bonding: "비금속과 공유 결합 · 금속과 이온 결합", text: `${element.nameKo}은(는) ${location}의 할로젠 원소다. 주족 원소에서 최외각 전자 7개를 가지며, 전자 1개를 얻어 −1 이온이 되는 경우가 많다.` };
      case "noble":
        return { outer: "8", ion: "보통 안정한 단원자 이온을 만들지 않음", bonding: "일반적인 조건에서 반응성이 매우 낮음", text: `${element.nameKo}은(는) ${location}의 비활성 기체다. 헬륨을 제외한 비활성 기체는 최외각 전자가 8개인 안정한 배열과 연결되며, 일반적인 조건에서 반응성이 매우 낮다.` };
      case "dblock":
        return { outer: "d-오비탈 전자를 함께 고려", ion: "여러 산화수·이온 형태가 가능", bonding: "금속 결합 · 화합물에서 이온/공유 성격", text: `${element.nameKo}은(는) ${location}의 d-블록 위치 원소다. 주족 원소처럼 족 번호만으로 최외각 전자 수나 이온 전하를 단정하기 어렵고, d-오비탈 전자와 여러 산화수를 함께 고려한다.` };
      case "lanthanide":
        return { outer: "f-블록 전자를 함께 고려", ion: "+3 이온이 대표적이나 예외가 있음", bonding: "금속 결합 · 화합물에서 이온성 성격", text: `${element.nameKo}은(는) 57~71번 란타넘족 배열에 속한다. f-블록 전자가 채워지는 계열이며, 화합물에서 +3 산화수가 대표적이지만 원소에 따라 다른 산화수도 나타날 수 있다.` };
      case "actinide":
        return { outer: "f-블록 전자를 함께 고려", ion: "여러 산화수·이온 형태가 가능", bonding: "금속 결합 · 화합물에서 다양한 결합 성격", text: `${element.nameKo}은(는) 89~103번 악티늄족 배열에 속한다. f-블록 전자를 포함하며, 원소에 따라 여러 산화수와 복잡한 화합물 형태가 나타날 수 있다.` };
      case "metalloid":
        return { outer: groupValence ? String(groupValence) : "원소별로 확인 필요", ion: "단순한 단원자 이온은 일반적이지 않은 경우가 많음", bonding: "주로 공유 결합", text: `${element.nameKo}은(는) ${location}의 준금속으로 분류하는 경우가 많다. 금속과 비금속 사이의 성질을 보이며, 화합물에서는 공유 결합 성격이 두드러지는 경우가 많다.` };
      case "post":
        return { outer: groupValence ? String(groupValence) : "원소별로 확인 필요", ion: "원소에 따라 여러 산화수 가능", bonding: "금속 결합 · 화합물에서 이온/공유 성격", text: `${element.nameKo}은(는) ${location}의 p-블록 금속이다. 최외각 전자 수는 ${groupValence || "원소별"}로 볼 수 있으나, 실제 이온 형태와 결합 성격은 원소와 화합물에 따라 달라진다.` };
      case "nonmetal":
        return { outer: groupValence ? String(groupValence) : "원소별로 확인 필요", ion: "화합물에 따라 다름", bonding: "주로 공유 결합", text: `${element.nameKo}은(는) ${location}의 비금속 원소다. 비금속 원소는 다른 비금속과 공유 결합을 이루는 경우가 많으며, 금속과 결합할 때는 음이온으로 해석되는 경우도 있다.` };
      default:
        return { outer: "자료 제한", ion: "확인된 자료가 제한적", bonding: "확인된 자료가 제한적", text: `${element.nameKo}은(는) ${location}에 위치한다. 초중원소 또는 자료가 제한된 원소의 성질은 실험으로 충분히 확인되지 않은 부분이 있어, 이 사이트에서는 확인되지 않은 이온 형태나 결합 성질을 단정하지 않는다.` };
    }
  }

  function createElementButton(element) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `element element--${element.simpleCategory || element.category}`;
    button.dataset.atomicNumber = String(element.atomicNumber);
    button.style.gridColumn = String(element.column + 1);
    button.style.gridRow = String(element.row + 1);
    button.setAttribute("aria-label", `${element.atomicNumber}번 ${element.nameKo} ${element.symbol} 상세 보기`);
    button.title = `${element.atomicNumber} ${element.symbol} · ${element.nameKo}`;
    button.innerHTML = `<span class="element-number">${element.atomicNumber}</span><strong class="element-symbol">${element.symbol}</strong><span class="element-name">${escapeHtml(element.nameKo)}</span>`;
    return button;
  }

  function createSeriesToggle(range, name, row, category) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "series-toggle";
    button.dataset.seriesToggle = category;
    button.style.gridColumn = "4";
    button.style.gridRow = String(row + 1);
    button.setAttribute("aria-label", `${name} 펼치기`);
    button.innerHTML = `<span>${range}</span><strong>${name}</strong>`;
    return button;
  }

  function createAxisLabel(text, column, row, className = "") {
    const label = document.createElement("div");
    label.className = `periodic-axis ${className}`.trim();
    label.style.gridColumn = String(column);
    label.style.gridRow = String(row);
    label.setAttribute("aria-hidden", "true");
    label.textContent = text;
    return label;
  }

  function initPeriodicTable() {
    const grid = byId("periodic-grid");
    if (!grid || !Array.isArray(window.PERIODIC_DATA)) return;

    const input = byId("element-search");
    const resultMeta = byId("element-result-meta");
    const filterNote = byId("filter-note");
    const detail = byId("element-detail");
    const comparePanel = byId("element-compare");
    const trendPanel = byId("trend-panel");
    const closeDetail = byId("detail-close");
    const elementsByNumber = new Map(PERIODIC_DATA.map((element) => [element.atomicNumber, element]));
    let selected = null;
    let activeFilter = "all";
    let openSeries = null;
    let comparisonSelection = { left: null, right: null };
    let comparisonView = "side-by-side";
    let recentElements = localStore.read("wonsomap:recent-elements:v1", [])
      .filter((number) => Number.isInteger(number) && elementsByNumber.has(number))
      .slice(0, 8);
    let savedRelationships = localStore.read("wonsomap:saved-relationships:v1", [])
      .filter((pair) => Array.isArray(pair)
        && pair.length === 2
        && pair.every((number) => Number.isInteger(number) && elementsByNumber.has(number))
        && pair[0] !== pair[1])
      .map((pair) => pair.slice(0, 2))
      .slice(0, 12);

    grid.appendChild(createAxisLabel("주기\n족", 1, 1, "periodic-axis--corner"));
    for (let group = 1; group <= 18; group += 1) {
      grid.appendChild(createAxisLabel(String(group), group + 1, 1, "periodic-axis--group"));
    }
    for (let period = 1; period <= 7; period += 1) {
      grid.appendChild(createAxisLabel(String(period), 1, period + 1, "periodic-axis--period"));
    }
    PERIODIC_DATA.forEach((element) => {
      const button = createElementButton(element);
      if (["lanthanide", "actinide"].includes(element.category)) button.classList.add("is-series-hidden");
      grid.appendChild(button);
    });
    grid.appendChild(createSeriesToggle("57–71", "란타넘족", 6, "lanthanide"));
    grid.appendChild(createSeriesToggle("89–103", "악티늄족", 7, "actinide"));

    function matchingElements() {
      const query = (input?.value || "").trim().toLowerCase();
      return PERIODIC_DATA.filter((element) => {
        const filterMatch = activeFilter === "all" || element.simpleCategory === activeFilter || element.category === activeFilter;
        const queryMatch = !query || getElementSearchText(element).includes(query);
        return filterMatch && queryMatch;
      });
    }

    function updateTable() {
      const matches = matchingElements();
      const matchNumbers = new Set(matches.map((element) => element.atomicNumber));
      const query = (input?.value || "").trim();
      const matchingSeries = new Set(matches
        .filter((element) => ["lanthanide", "actinide"].includes(element.category))
        .map((element) => element.category));
      if (query && matchingSeries.size === 1) openSeries = Array.from(matchingSeries)[0];
      grid.querySelectorAll(".element").forEach((button) => {
        button.classList.toggle("is-muted", !matchNumbers.has(Number(button.dataset.atomicNumber)));
        const element = elementsByNumber.get(Number(button.dataset.atomicNumber));
        const isSeries = element && ["lanthanide", "actinide"].includes(element.category);
        button.classList.toggle("is-series-hidden", Boolean(isSeries && element.category !== openSeries));
      });
      grid.classList.toggle("is-series-open", Boolean(openSeries));
      if (resultMeta) {
        const filterName = activeFilter === "all" ? "전체" : (window.PERIODIC_CATEGORY_LABELS?.[activeFilter] || activeFilter);
        resultMeta.textContent = `${filterName} · ${matches.length}개 원소가 표시되었습니다. 기호, 한글 이름, 영어 이름, 번호로 검색할 수 있습니다.`;
      }
      updateFilterNote();
    }

    function filterButtonFor(filter) {
      return Array.from(document.querySelectorAll("[data-element-filter]")).find((button) => button.dataset.elementFilter === filter);
    }

    function syncFilterButtons() {
      document.querySelectorAll("[data-element-filter]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.elementFilter === activeFilter);
      });
    }

    function updateFilterNote() {
      if (!filterNote) return;
      const description = activeFilter === "all" ? "" : filterButtonFor(activeFilter)?.dataset.tooltip;
      filterNote.hidden = !description;
      filterNote.textContent = description || "";
    }

    const trendContent = Object.freeze({
      effective: {
        title: "유효 핵전하",
        rows: [
          ["→", "같은 주기에서", "대체로 증가"],
          ["↓", "같은 족에서", "대상 전자·계산 모형에 따라 단일 경향으로 단정하지 않음"]
        ],
        note: "안쪽 전자의 차폐 효과 때문에 전자가 실제로 느끼는 핵의 인력입니다."
      },
      radius: {
        title: "원자 반지름",
        rows: [
          ["→", "같은 주기에서", "대체로 감소"],
          ["↓", "같은 족에서 아래로", "대체로 증가"]
        ],
        note: "원자에는 단단한 경계가 없으므로, 이 화살표는 같은 정의로 비교할 때의 경향입니다."
      }
    });

    function showTrend(type) {
      if (!trendPanel || !trendContent[type]) return;
      const isAlreadyOpen = !trendPanel.hidden && trendPanel.dataset.activeTrend === type;
      if (isAlreadyOpen) {
        trendPanel.hidden = true;
        delete trendPanel.dataset.activeTrend;
        document.querySelectorAll("[data-trend]").forEach((button) => button.classList.remove("is-active"));
        return;
      }
      const trend = trendContent[type];
      trendPanel.innerHTML = `<h3>${trend.title}</h3><div>${trend.rows.map(([arrow, label, value]) => `<p><b>${arrow}</b><span>${label}</span><strong>${value}</strong></p>`).join("")}</div><small>${trend.note}</small>`;
      trendPanel.dataset.activeTrend = type;
      trendPanel.hidden = false;
      document.querySelectorAll("[data-trend]").forEach((button) => button.classList.toggle("is-active", button.dataset.trend === type));
    }

    function setSelectedButton(atomicNumber) {
      grid.querySelectorAll(".element").forEach((button) => {
        button.classList.toggle("is-selected", Number(button.dataset.atomicNumber) === atomicNumber);
      });
    }

    const superscriptDigits = Object.freeze({ "\u2070": "0", "\u00b9": "1", "\u00b2": "2", "\u00b3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9" });
    const orbitalOrder = Object.freeze(["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s", "4f", "5d", "6p", "7s", "5f", "6d", "7p"]);
    const orbitalCapacities = Object.freeze({ s: 2, p: 6, d: 10, f: 14 });

    function electronShellPopulation(element, seen = new Set()) {
      if (!element || seen.has(element.symbol)) return null;
      if (element.shells) {
        const shells = element.shells.split(",").map((value) => Number(value.trim()));
        return shells.every((value) => Number.isFinite(value) && value >= 0) ? shells : null;
      }
      if (!element.spectra?.configuration) return null;

      const normalized = element.spectra.configuration.replace(/[\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079]/g, (digit) => superscriptDigits[digit]);
      const referenceSymbol = normalized.match(/\[([A-Z][a-z]?)\]/)?.[1];
      const reference = referenceSymbol
        ? PERIODIC_DATA.find((candidate) => candidate.symbol === referenceSymbol)
        : null;
      const nextSeen = new Set(seen);
      nextSeen.add(element.symbol);
      const shells = reference ? electronShellPopulation(reference, nextSeen) : [];
      if (reference && !shells) return null;
      const output = [...shells];
      const remainder = normalized.replace(/\[[A-Z][a-z]?\]/g, " ");

      for (const match of remainder.matchAll(/(\d)([spdf])(\d+)/g)) {
        const shellIndex = Number(match[1]) - 1;
        const count = Number(match[3]);
        output[shellIndex] = (output[shellIndex] || 0) + count;
      }

      const total = output.reduce((sum, count) => sum + count, 0);
      return total === element.atomicNumber ? output : null;
    }

    function expandedOrbitalConfiguration(element, seen = new Set()) {
      if (!element?.spectra?.configuration || seen.has(element.symbol)) return null;
      const normalized = element.spectra.configuration.replace(/[\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079]/g, (digit) => superscriptDigits[digit]);
      const referenceSymbol = normalized.match(/\[([A-Z][a-z]?)\]/)?.[1];
      const nextSeen = new Set(seen);
      nextSeen.add(element.symbol);
      const reference = referenceSymbol ? PERIODIC_DATA.find((candidate) => candidate.symbol === referenceSymbol) : null;
      const inherited = reference ? expandedOrbitalConfiguration(reference, nextSeen) : [];
      if (reference && !inherited) return null;
      const counts = new Map(inherited.map((item) => [item.label, item.count]));
      const remainder = normalized.replace(/\[[A-Z][a-z]?\]/g, " ");

      for (const match of remainder.matchAll(/(\d)([spdf])(\d+)/g)) {
        const label = `${match[1]}${match[2]}`;
        const count = Number(match[3]);
        if (!orbitalCapacities[match[2]] || count > orbitalCapacities[match[2]]) return null;
        counts.set(label, count);
      }

      const output = orbitalOrder
        .filter((label) => counts.has(label))
        .map((label) => ({ label, type: label.at(-1), count: counts.get(label) }));
      const total = output.reduce((sum, item) => sum + item.count, 0);
      return total === element.atomicNumber ? output : null;
    }

    function orbitalBoxes(type, count) {
      const boxCount = orbitalCapacities[type] / 2;
      return Array.from({ length: boxCount }, (_, index) => {
        const up = index < count ? "↑" : "";
        const down = index < count - boxCount ? "↓" : "";
        const electronCount = Number(Boolean(up)) + Number(Boolean(down));
        return `<i class="orbital-box" aria-label="${index + 1}번째 ${type} 오비탈: 전자 ${electronCount}개"><span class="orbital-arrow orbital-arrow--up" aria-hidden="true">${up}</span><span class="orbital-arrow orbital-arrow--down" aria-hidden="true">${down}</span></i>`;
      }).join("");
    }

    function orbitalDiagramMarkup(element) {
      const orbitals = expandedOrbitalConfiguration(element);
      const shells = electronShellPopulation(element);
      if (!orbitals || !shells) {
        return `<section class="orbital-map orbital-map--unavailable"><div class="orbital-map-head"><b>오비탈 상자 전자배치</b><span>중성 원자 기준</span></div><p>시각화에 필요한 검증된 전자배치 자료가 아직 제공되지 않습니다.</p></section>`;
      }

      const rows = orbitals.map((orbital) => `<div class="orbital-row orbital-row--${orbital.type}"><b>${orbital.label}</b><div class="orbital-boxes">${orbitalBoxes(orbital.type, orbital.count)}</div><span>${orbital.label}<sup>${orbital.count}</sup></span></div>`).join("");
      return `<section class="orbital-map" aria-label="${escapeHtml(element.nameKo)}의 오비탈 상자 전자배치"><div class="orbital-map-head"><b><button class="term-label" type="button" data-concept="electron-configuration">오비탈 상자 전자배치</button></b><span>중성 원자 기준</span></div><p class="orbital-intro">상자 하나는 오비탈 하나이며, 화살표 하나는 전자 하나입니다.</p><div class="orbital-legend" aria-hidden="true"><span class="orbital-key orbital-key--s">s</span><span class="orbital-key orbital-key--p">p</span><span class="orbital-key orbital-key--d">d</span><span class="orbital-key orbital-key--f">f</span></div><div class="orbital-rows">${rows}</div><p class="orbital-shells">전자껍질별 전자 수: <b>${shells.join(" · ")}</b></p></section>`;
    }

    function shortShellText(element) {
      const shells = electronShellPopulation(element);
      return shells ? shells.join(" · ") : "검증된 자료 미제공";
    }

    function getElementDetail(element) {
      return element.detail || universalElementDetail(element);
    }

    function comparedElements() {
      return [comparisonSelection.left, comparisonSelection.right]
        .map((number) => elementsByNumber.get(Number(number)))
        .filter(Boolean);
    }

    function relationshipKey(left, right) {
      return [Number(left), Number(right)].sort((a, b) => a - b).join("-");
    }

    function isRelationshipSaved(left, right) {
      const key = relationshipKey(left, right);
      return savedRelationships.some((pair) => relationshipKey(pair[0], pair[1]) === key);
    }

    function rememberElement(element) {
      if (!element) return;
      recentElements = [element.atomicNumber, ...recentElements.filter((number) => number !== element.atomicNumber)].slice(0, 8);
      localStore.write("wonsomap:recent-elements:v1", recentElements);
      renderExplorationHistory();
    }

    function setComparisonSelection(first, second) {
      const left = Number(first);
      const right = Number(second);
      comparisonSelection = {
        left: elementsByNumber.has(left) ? left : null,
        right: elementsByNumber.has(right) && right !== left ? right : null
      };
      renderComparison();
    }

    function syncCompareButton() {
      const button = detail?.querySelector("[data-compare-element]");
      if (!button) return;
      const atomicNumber = Number(button.dataset.compareElement);
      const isIncluded = [comparisonSelection.left, comparisonSelection.right].includes(atomicNumber);
      button.textContent = isIncluded ? "비교에서 빼기" : "비교에 담기";
      button.setAttribute("aria-pressed", String(isIncluded));
    }

    function comparisonCard(element) {
      const info = getElementDetail(element);
      const material = element.material;
      const position = element.group ? `${element.period}주기 · ${element.group}족` : `${element.period}주기 · 별도 배열`;
      const example = material
        ? `${escapeHtml(material.name)} · ${escapeHtml(material.formula)} <small>(${escapeHtml(relatedExampleTypes[material.type] || "예시")})</small>`
        : "검토된 예시 없음";
      return `<article class="compare-card"><header><span class="compare-symbol" style="background:${categoryColor[element.simpleCategory] || "#e8edf1"}">${escapeHtml(element.symbol)}</span><div><b>${escapeHtml(element.nameKo)}</b><span>${escapeHtml(element.nameEn)}</span></div><button type="button" data-compare-remove="${element.atomicNumber}" aria-label="${escapeHtml(element.nameKo)} 비교에서 빼기">×</button></header><dl><div><dt>표의 위치</dt><dd>${position}</dd></div><div><dt>전자껍질 분포</dt><dd>${shortShellText(element)}</dd></div><div><dt>최외각 전자</dt><dd>${escapeHtml(info.outer)}</dd></div><div><dt>대표 이온 형태</dt><dd>${escapeHtml(info.ion)}</dd></div><div><dt>관련 예시</dt><dd>${example}</dd></div></dl></article>`;
    }

    function factMarkup(element) {
      const position = element.group ? `${element.period}주기 · ${element.group}족` : `${element.period}주기 · 표 아래 배열`;
      const shell = shortShellText(element);
      const spectra = element.spectra;
      return `<article class="relationship-facts-card"><header><span class="compare-symbol" style="background:${categoryColor[element.simpleCategory] || "#e8edf1"}">${escapeHtml(element.symbol)}</span><div><b>${escapeHtml(element.nameKo)}</b><span>${escapeHtml(element.nameEn)}</span></div></header><dl><div><dt>원자 번호</dt><dd>${element.atomicNumber}</dd></div><div><dt>표의 위치</dt><dd>${position}</dd></div><div><dt>분류</dt><dd>${escapeHtml(element.categoryLabel)}</dd></div><div><dt>${escapeHtml(element.mass.label)}</dt><dd>${escapeHtml(element.mass.display)}</dd></div><div class="relationship-fact--wide"><dt>바닥상태 전자 배치</dt><dd>${spectra ? escapeHtml(spectra.configuration) : "NIST 중성 원자 자료 미제공"}</dd></div><div><dt>전자껍질별 전자 수</dt><dd>${escapeHtml(shell)}</dd></div><div><dt>제1 이온화 에너지</dt><dd>${spectra ? `${escapeHtml(spectra.firstIonizationEnergy)} eV` : "확정값 미제공"}</dd></div></dl></article>`;
    }

    function factDifference(left, right) {
      const differences = [];
      if (left.period !== right.period) differences.push(`주기가 ${left.period}주기와 ${right.period}주기로 다릅니다.`);
      if (left.group && right.group && left.group !== right.group) differences.push(`족이 ${left.group}족과 ${right.group}족으로 다릅니다.`);
      if (left.simpleCategory !== right.simpleCategory) differences.push(`큰 분류가 ${left.simpleCategoryLabel}과 ${right.simpleCategoryLabel}으로 다릅니다.`);
      if (left.mass.kind !== right.mass.kind) differences.push(`${left.nameKo}과 ${right.nameKo}의 질량 표기 기준이 다릅니다.`);
      if (left.spectra && right.spectra && left.spectra.firstIonizationEnergy !== right.spectra.firstIonizationEnergy) differences.push("제1 이온화 에너지 값이 다릅니다. 값은 기체 상태 중성 원자 기준입니다.");
      return differences.length ? differences : ["선택한 기본 표기에서 큰 차이는 적지만, 원소마다 화합물과 조건에 따른 성질은 달라질 수 있습니다."];
    }

    function genericRelationship(left, right) {
      const same = [];
      if (left.period === right.period) same.push(`둘 다 ${left.period}주기에 있습니다.`);
      if (left.group && left.group === right.group) same.push(`둘 다 ${left.group}족에 있습니다.`);
      if (left.simpleCategory === right.simpleCategory) same.push(`둘 다 ${left.simpleCategoryLabel}으로 분류합니다.`);
      if (!same.length) same.push("두 원소의 위치와 전자배치를 나란히 보며 차이를 확인할 수 있습니다.");
      const guarded = [left, right].some((element) => element.atomicNumber >= 104 || ["H", "He"].includes(element.symbol) || ["dblock", "lanthanide", "actinide"].includes(element.category));
      return {
        title: `${left.nameKo}과 ${right.nameKo}의 기본 비교`,
        same,
        different: factDifference(left, right),
        reason: ["위치, 바닥상태 전자 배치, 제1 이온화 에너지는 출처와 조건이 분명한 항목입니다.", "이 비교는 실제 반응이나 생성물을 예측하지 않고, 표의 사실을 나란히 읽기 위한 것입니다."],
        caution: guarded
          ? "이 조합에는 수소·헬륨·d/f-블록·초중원소처럼 주족의 간단한 규칙을 그대로 적용하기 어려운 원소가 포함됩니다. 개별 원소의 자료와 조건을 먼저 확인하세요."
          : "원자 번호는 중성 원자에서만 전자 수와 같습니다. 같은 족의 유사성이나 주기성은 경향이며 모든 성질을 하나의 규칙으로 단정할 수 없습니다.",
        concepts: ["period", "group", "electron-configuration", "ionization-energy"],
        reviewedAt: WONSO_CONFIG.lastReviewed,
        sourceKeys: ["IUPAC-2022", "KCS-2021", "CIAAW-2024", "NIST-ASD-5.12"]
      };
    }

    function relationshipFor(left, right) {
      const key = relationshipKey(left.atomicNumber, right.atomicNumber);
      return (window.WONSO_RELATIONSHIPS || []).find((item) => relationshipKey(
        PERIODIC_DATA.find((element) => element.symbol === item.pair[0])?.atomicNumber,
        PERIODIC_DATA.find((element) => element.symbol === item.pair[1])?.atomicNumber
      ) === key) || genericRelationship(left, right);
    }

    function relationshipMarkup(left, right) {
      const relation = relationshipFor(left, right);
      const saved = isRelationshipSaved(left.atomicNumber, right.atomicNumber);
      const conceptButtons = relation.concepts.map((id) => {
        const concept = GLOSSARY.find((item) => item.id === id);
        return concept ? `<button type="button" data-concept="${escapeHtml(id)}">${escapeHtml(concept.term)}</button>` : "";
      }).join("");
      const list = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
      return `<section class="relationship-view" aria-label="${escapeHtml(left.nameKo)}과 ${escapeHtml(right.nameKo)}의 관계"><header class="relationship-title"><div><span>관계로 보기</span><h3>${escapeHtml(relation.title)}</h3><p>확인 가능한 사실과 적용 조건을 분리해 봅니다.</p></div><button class="relationship-save" type="button" data-relationship-save="${left.atomicNumber}-${right.atomicNumber}" aria-pressed="${saved}">${saved ? "저장됨" : "관계 저장"}</button></header><section class="relationship-facts"><h4>표에서 확인되는 사실</h4><div class="relationship-facts-grid">${factMarkup(left)}${factMarkup(right)}</div></section><div class="relationship-insights"><article><span>같은 점</span>${list(relation.same)}</article><article><span>다른 점</span>${list(relation.different)}</article><article class="relationship-reason"><span>연결되는 이유</span>${list(relation.reason)}</article><article class="relationship-caution"><span>조건과 예외</span><p>${escapeHtml(relation.caution)}</p></article></div><div class="relationship-concepts"><b>관련 용어</b>${conceptButtons}</div><p class="relationship-source">검토 ${escapeHtml(relation.reviewedAt || WONSO_CONFIG.lastReviewed)} · ${escapeHtml((relation.sourceKeys || []).join(" · "))}</p></section>`;
    }

    function comparisonPickerMarkup() {
      const displayValue = (atomicNumber) => elementsByNumber.get(atomicNumber)?.symbol || "";
      const options = PERIODIC_DATA.flatMap((element) => {
        const label = `${element.symbol} · ${element.nameKo} · ${element.nameEn} · ${element.atomicNumber}`;
        return [element.symbol, element.nameKo, element.nameEn, String(element.atomicNumber), ...element.aliasesKo]
          .map((value) => `<option value="${escapeHtml(value)}" label="${escapeHtml(label)}"></option>`);
      }).join("");
      return `<form class="comparison-picker" id="comparison-picker"><div><label for="relationship-left">첫 번째 원소</label><input id="relationship-left" name="left" type="search" list="relationship-options" value="${escapeHtml(displayValue(comparisonSelection.left))}" autocomplete="off" placeholder="Na, 나트륨, sodium, 11"></div><span aria-hidden="true">↔</span><div><label for="relationship-right">두 번째 원소</label><input id="relationship-right" name="right" type="search" list="relationship-options" value="${escapeHtml(displayValue(comparisonSelection.right))}" autocomplete="off" placeholder="Cl, 염소, chlorine, 17"></div><button type="submit">비교하기</button><datalist id="relationship-options">${options}</datalist><p class="comparison-picker-help">기호 · 한글명 · 영문명 · 원자 번호로 찾을 수 있습니다.</p></form>`;
    }

    function resolveComparisonElement(value) {
      const query = String(value || "").trim().toLowerCase();
      if (!query) return null;
      return PERIODIC_DATA.find((element) => [
        element.symbol,
        element.nameKo,
        element.nameEn,
        String(element.atomicNumber),
        ...element.aliasesKo
      ].some((candidate) => String(candidate).toLowerCase() === query)) || null;
    }

    function renderExplorationHistory() {
      const history = byId("exploration-history");
      if (!history) return;
      const recent = recentElements.map((number) => elementsByNumber.get(number)).filter(Boolean);
      const saved = savedRelationships.map((pair) => pair.map((number) => elementsByNumber.get(number))).filter((pair) => pair.every(Boolean));
      history.innerHTML = `<div class="exploration-history-head"><div><span>이 기기 안의 탐색 기록</span><p>최근 본 원소와 저장한 관계만 이 브라우저에 남습니다.</p></div><button type="button" data-exploration-clear>기록 지우기</button></div><div class="exploration-history-grid"><section><b>최근 본 원소</b><div class="history-chips">${recent.length ? recent.map((element) => `<button type="button" data-history-element="${element.atomicNumber}">${escapeHtml(element.symbol)} ${escapeHtml(element.nameKo)}</button>`).join("") : "<span class=\"muted\">아직 본 원소가 없습니다.</span>"}</div></section><section><b>저장한 관계</b><div class="history-chips">${saved.length ? saved.map(([left, right]) => `<button type="button" data-history-relationship="${left.atomicNumber}-${right.atomicNumber}">${escapeHtml(left.symbol)} · ${escapeHtml(right.symbol)}</button>`).join("") : "<span class=\"muted\">저장한 관계가 없습니다.</span>"}</div></section></div>`;
    }

    function comparisonViewMarkup(compared) {
      if (compared.length !== 2) return "";
      const activeView = comparisonView === "relationship" ? "relationship" : "side-by-side";
      const activeTabId = `comparison-${activeView}-tab`;
      const content = activeView === "relationship"
        ? relationshipMarkup(compared[0], compared[1])
        : `<div class="compare-cards">${compared.map(comparisonCard).join("")}</div>`;
      return `<div class="comparison-tabs" role="tablist" aria-label="비교 보기"><button id="comparison-side-by-side-tab" type="button" role="tab" aria-controls="comparison-view-content" aria-selected="${activeView === "side-by-side"}" tabindex="${activeView === "side-by-side" ? "0" : "-1"}" class="${activeView === "side-by-side" ? "is-active" : ""}" data-comparison-view="side-by-side">나란히 보기</button><button id="comparison-relationship-tab" type="button" role="tab" aria-controls="comparison-view-content" aria-selected="${activeView === "relationship"}" tabindex="${activeView === "relationship" ? "0" : "-1"}" class="${activeView === "relationship" ? "is-active" : ""}" data-comparison-view="relationship">관계로 보기</button></div><div id="comparison-view-content" role="tabpanel" aria-labelledby="${activeTabId}">${content}</div>`;
    }

    function renderComparison() {
      if (!comparePanel) return;
      const compared = comparedElements();
      const hasPair = compared.length === 2;
      const intro = hasPair
        ? "두 원소를 나란히 보거나, 왜 비슷하고 다른지 관계로 볼 수 있습니다."
        : "원소 두 개를 고르면 위치·전자배치·조건을 함께 살펴볼 수 있습니다.";
      comparePanel.innerHTML = `<div class="compare-heading"><div><span>관계 탐색실</span><h3>${hasPair ? `${compared[0].nameKo}과 ${compared[1].nameKo}` : "두 원소를 골라 보세요"}</h3><p>${intro}</p></div>${compared.length ? "<button type=\"button\" class=\"compare-clear\" data-compare-clear>선택 비우기</button>" : ""}</div>${comparisonPickerMarkup()}${comparisonViewMarkup(compared)}`;
      comparePanel.hidden = false;
      syncCompareButton();
    }

    function toggleComparison(element) {
      const atomicNumber = element.atomicNumber;
      if (comparisonSelection.left === atomicNumber) comparisonSelection.left = null;
      else if (comparisonSelection.right === atomicNumber) comparisonSelection.right = null;
      else if (!comparisonSelection.left) comparisonSelection.left = atomicNumber;
      else if (!comparisonSelection.right) comparisonSelection.right = atomicNumber;
      else comparisonSelection = { left: comparisonSelection.right, right: atomicNumber };
      renderComparison();
      syncCompareButton();
    }

    function openElement(element, focusPanel) {
      if (!element || !detail) return;
      selected = element.atomicNumber;
      setSelectedButton(selected);
      const aliases = element.aliasesKo.length ? ` · 검색 별칭: ${escapeHtml(element.aliasesKo.join(", "))}` : "";
      const groupText = element.group ? `${element.group}족` : "표 아래 별도 배열";
      const phaseSensitiveSymbols = new Set(["He", "C", "P", "S", "As"]);
      const temperatureText = (value) => {
        if (!value) return "자료 없음";
        const kelvin = Number(value);
        const celsius = kelvin - 273.15;
        return `${value} K · ${celsius < 0 ? "−" : ""}${Math.abs(celsius).toFixed(1)} °C`;
      };
      const shellFact = element.shells
        ? `<div><dt><button class="term-label" type="button" data-concept="electron-configuration">전자껍질 배열</button></dt><dd>${escapeHtml(element.shells)}</dd></div>`
        : "";
      const spectraFact = element.spectra
        ? `<div class="detail-fact--wide"><dt><button class="term-label" type="button" data-concept="electron-configuration">바닥상태 전자 배치</button></dt><dd class="electron-configuration">${escapeHtml(element.spectra.configuration)}</dd></div>
          <div><dt><button class="term-label" type="button" data-concept="ionization-energy">제1 이온화 에너지</button></dt><dd>${escapeHtml(element.spectra.firstIonizationEnergy)} eV</dd></div>`
        : `<div class="detail-fact--wide detail-fact--muted"><dt><button class="term-label" type="button" data-concept="electron-configuration">바닥상태 전자 배치</button></dt><dd>NIST 중성 원자 자료 미제공</dd></div>
          <div class="detail-fact--muted"><dt><button class="term-label" type="button" data-concept="ionization-energy">제1 이온화 에너지</button></dt><dd>확정값 미제공</dd></div>`;
      const phaseChangeFact = phaseSensitiveSymbols.has(element.symbol)
        ? `<div class="detail-fact--wide detail-fact--muted"><dt>상변화 수치</dt><dd>압력·동소체·승화 조건이 함께 필요해 이 카드에서는 단일 값으로 표시하지 않습니다.</dd></div>`
        : `<div><dt><button class="term-label" type="button" data-concept="melting-freezing-point">녹는점 · 어는점</button></dt><dd>${temperatureText(element.phaseChange?.meltingK)}</dd></div><div><dt><button class="term-label" type="button" data-concept="boiling-point">끓는점</button></dt><dd>${temperatureText(element.phaseChange?.boilingK)}</dd></div>`;
      const massNote = element.mass.kind === "standard"
        ? "CIAAW 2024의 축약 표준 원자량입니다. 자연 동위 원소 조성에 따라 달라질 수 있습니다."
        : "대괄호 값은 표준 원자량이 아닌 대표 질량수입니다.";
      const detailedInfo = getElementDetail(element);
      const outerDisplay = detailedInfo.outer === "1" || detailedInfo.outer === "2" || detailedInfo.outer === "3" || detailedInfo.outer === "4" || detailedInfo.outer === "5" || detailedInfo.outer === "6" || detailedInfo.outer === "7" || detailedInfo.outer === "8" ? `${detailedInfo.outer}개` : detailedInfo.outer;
      const curatedFactMarkup = `
        <div><dt><button class="term-label" type="button" data-concept="valence-electron">최외각 전자</button></dt><dd>${escapeHtml(outerDisplay)}</dd></div>
        <div><dt>대표 이온 형태</dt><dd>${escapeHtml(detailedInfo.ion)}</dd></div>`;
      const characteristic = detailedInfo.text;
      const material = element.material;
      const materialOverview = material
        ? `<article class="overview-card"><span>관련 예시 · ${escapeHtml(relatedExampleTypes[material.type] || "예시")}</span><strong>${escapeHtml(material.name)}</strong><p>${escapeHtml(material.formula)} · ${escapeHtml(material.note)}</p></article>`
        : "";
      const overviewMarkup = `<section class="element-overview" aria-label="${escapeHtml(element.nameKo)} 한눈에 보기"><article class="overview-card"><span>표의 위치</span><strong>${element.period}주기 · ${groupText}</strong><p>${escapeHtml(element.categoryLabel)}</p></article><article class="overview-card"><span>대표 이온 형태</span><strong>${escapeHtml(detailedInfo.ion)}</strong><p>최외각 전자 ${escapeHtml(outerDisplay)}</p></article>${materialOverview}</section>`;
      detail.innerHTML = `
        <div class="detail-top">
          <div class="detail-token" style="background:${categoryColor[element.simpleCategory] || "#e8edf1"}"><b>${escapeHtml(element.symbol)}</b><span>No. ${element.atomicNumber}</span></div>
          <div class="detail-heading">
            <p>${element.atomicNumber}번 원소 · ${escapeHtml(element.nameEn)}</p>
            <h3>${escapeHtml(element.nameKo)} <span class="muted small">(${escapeHtml(element.symbol)})</span></h3>
            <p>${escapeHtml(element.categoryLabel)}${aliases}</p>
          </div>
          <div class="detail-actions"><button class="compare-toggle" type="button" data-compare-element="${element.atomicNumber}" aria-pressed="false">비교에 담기</button><button class="detail-close" id="detail-close" type="button" aria-label="원소 상세 닫기">×</button></div>
        </div>
        ${overviewMarkup}
        <div class="detail-body">
          <aside class="detail-sidebar" aria-label="${escapeHtml(element.nameKo)} 정보">
            <dl class="detail-facts">
              <div><dt><button class="term-label" type="button" data-concept="atomic-number">원자 번호</button></dt><dd>${element.atomicNumber}</dd></div>
              <div><dt><button class="term-label" type="button" data-concept="period">표의 위치</button></dt><dd>${element.period}주기 · ${groupText}</dd></div>
              <div><dt>${escapeHtml(element.mass.label)}</dt><dd>${escapeHtml(element.mass.display)}</dd></div>
              ${shellFact}
              ${spectraFact}
              ${phaseChangeFact}
              ${curatedFactMarkup}
            </dl>
          </aside>
          <div class="detail-copy">
            ${orbitalDiagramMarkup(element)}
            <section class="detail-characteristic"><span>특징</span><p>${escapeHtml(characteristic)}</p></section>
            <details class="detail-reference"><summary>수치와 표기 기준</summary><p>${massNote}</p></details>
          </div>
        </div>`;
      detail.hidden = false;
      rememberElement(element);
      syncCompareButton();
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (focusPanel) byId("detail-close")?.focus({ preventScroll: true });
    }

    grid.addEventListener("click", (event) => {
      const seriesToggle = event.target.closest("[data-series-toggle]");
      if (seriesToggle) {
        const requestedSeries = seriesToggle.dataset.seriesToggle;
        openSeries = openSeries === requestedSeries ? null : requestedSeries;
        activeFilter = "all";
        syncFilterButtons();
        updateTable();
        return;
      }
      const button = event.target.closest(".element");
      if (!button || button.classList.contains("is-muted")) return;
      openElement(elementsByNumber.get(Number(button.dataset.atomicNumber)), false);
    });

    input?.addEventListener("input", updateTable);
    document.querySelectorAll("[data-element-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const requestedFilter = button.dataset.elementFilter || "all";
        activeFilter = requestedFilter !== "all" && activeFilter === requestedFilter ? "all" : requestedFilter;
        openSeries = ["lanthanide", "actinide"].includes(activeFilter) ? activeFilter : null;
        syncFilterButtons();
        updateTable();
      });
    });

    document.querySelectorAll("[data-quick-element]").forEach((button) => {
      button.addEventListener("click", () => {
        const element = PERIODIC_DATA.find((candidate) => candidate.symbol === button.dataset.quickElement);
        if (!element) return;
        if (input) input.value = "";
        activeFilter = "all";
        openSeries = null;
        syncFilterButtons();
        updateTable();
        openElement(element, false);
      });
    });

    document.querySelectorAll("[data-trend]").forEach((button) => {
      button.addEventListener("click", () => showTrend(button.dataset.trend));
    });


    detail?.addEventListener("click", (event) => {
      const compareButton = event.target.closest("[data-compare-element]");
      if (compareButton) {
        const element = elementsByNumber.get(Number(compareButton.dataset.compareElement));
        if (element) toggleComparison(element);
        return;
      }
      if (event.target.closest("#detail-close")) {
        detail.hidden = true;
        if (selected) grid.querySelector(`[data-atomic-number="${selected}"]`)?.focus();
      }
    });

    comparePanel?.addEventListener("click", (event) => {
      if (event.target.closest("[data-compare-clear]")) {
        comparisonSelection = { left: null, right: null };
        comparisonView = "side-by-side";
        renderComparison();
        syncCompareButton();
        return;
      }
      const form = event.target.closest("#comparison-picker");
      if (form) return;
      const viewButton = event.target.closest("[data-comparison-view]");
      if (viewButton) {
        comparisonView = viewButton.dataset.comparisonView === "relationship" ? "relationship" : "side-by-side";
        renderComparison();
        return;
      }
      const saveButton = event.target.closest("[data-relationship-save]");
      if (saveButton) {
        const [left, right] = saveButton.dataset.relationshipSave.split("-").map(Number);
        const key = relationshipKey(left, right);
        if (isRelationshipSaved(left, right)) savedRelationships = savedRelationships.filter((pair) => relationshipKey(pair[0], pair[1]) !== key);
        else savedRelationships = [[left, right], ...savedRelationships].slice(0, 12);
        localStore.write("wonsomap:saved-relationships:v1", savedRelationships);
        renderComparison();
        renderExplorationHistory();
        return;
      }
      const removeButton = event.target.closest("[data-compare-remove]");
      if (!removeButton) return;
      const number = Number(removeButton.dataset.compareRemove);
      if (comparisonSelection.left === number) comparisonSelection.left = null;
      if (comparisonSelection.right === number) comparisonSelection.right = null;
      renderComparison();
      syncCompareButton();
    });

    comparePanel?.addEventListener("keydown", (event) => {
      const currentTab = event.target.closest("[data-comparison-view]");
      if (!currentTab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const views = ["side-by-side", "relationship"];
      const currentIndex = Math.max(0, views.indexOf(currentTab.dataset.comparisonView));
      const nextIndex = event.key === "Home" ? 0
        : event.key === "End" ? views.length - 1
          : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + views.length) % views.length;
      comparisonView = views[nextIndex];
      renderComparison();
      comparePanel.querySelector(`[data-comparison-view="${comparisonView}"]`)?.focus();
    });

    comparePanel?.addEventListener("submit", (event) => {
      const form = event.target.closest("#comparison-picker");
      if (!form) return;
      event.preventDefault();
      const formData = new FormData(form);
      const left = resolveComparisonElement(formData.get("left"));
      const right = resolveComparisonElement(formData.get("right"));
      setComparisonSelection(left?.atomicNumber, right?.atomicNumber);
    });

    const history = byId("exploration-history");
    history?.addEventListener("click", (event) => {
      if (event.target.closest("[data-exploration-clear]")) {
        recentElements = [];
        savedRelationships = [];
        localStore.remove("wonsomap:recent-elements:v1");
        localStore.remove("wonsomap:saved-relationships:v1");
        renderExplorationHistory();
        renderComparison();
        return;
      }
      const elementButton = event.target.closest("[data-history-element]");
      if (elementButton) {
        const element = elementsByNumber.get(Number(elementButton.dataset.historyElement));
        if (element) openElement(element, true);
        return;
      }
      const relationshipButton = event.target.closest("[data-history-relationship]");
      if (relationshipButton) {
        const [left, right] = relationshipButton.dataset.historyRelationship.split("-").map(Number);
        setComparisonSelection(left, right);
        comparisonView = "relationship";
        renderComparison();
        comparePanel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    updateTable();
    renderComparison();
    renderExplorationHistory();

    const initialElement = new URLSearchParams(window.location.search).get("element");
    if (initialElement) {
      const bySymbol = PERIODIC_DATA.find((element) => element.symbol.toLowerCase() === initialElement.toLowerCase());
      const byNumber = elementsByNumber.get(Number(initialElement));
      openElement(bySymbol || byNumber, false);
    }
  }

  function initGlossary() {
    const list = byId("glossary-list");
    const detail = byId("glossary-detail");
    if (!list || !detail || !Array.isArray(window.GLOSSARY)) return;

    const glossarySearch = byId("glossary-search");
    const pagination = byId("glossary-pagination");
    let selectedId = GLOSSARY[0].id;
    let glossaryPage = 1;
    const itemsPerPage = 13;

    function renderDetail(id, options = {}) {
      const item = GLOSSARY.find((concept) => concept.id === id) || GLOSSARY[0];
      const expanded = window.GLOSSARY_EXPANDED?.[item.id];
      const detailContent = expanded || {
        paragraphs: [item.explanation],
        points: item.next.map((nextId) => GLOSSARY.find((concept) => concept.id === nextId)?.term).filter(Boolean)
      };
      selectedId = item.id;
      detail.innerHTML = `
        <span class="level">${escapeHtml(item.level)} · 용어</span>
        <h3>${escapeHtml(item.term)}</h3>
        <p class="small">${escapeHtml(item.en)}</p>
        <p><strong>${escapeHtml(item.summary)}</strong></p>
        <details class="glossary-expanded" open>
          <summary>자세한 설명</summary>
          ${detailContent.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
          <b>핵심 정리</b>
          <ul>${detailContent.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
        </details>
        <div class="glossary-next"><b>관련 용어</b>${item.next.map((nextId) => {
          const next = GLOSSARY.find((concept) => concept.id === nextId);
          return next ? `<button type="button" data-concept="${escapeHtml(next.id)}">${escapeHtml(next.term)}</button>` : "";
        }).join("")}</div>
        <p class="small muted">원자 구조 · 주기율표 · 주기성 · 이온과 화학 결합</p>`;
      list.querySelectorAll(".glossary-item").forEach((button) => button.classList.toggle("is-active", button.dataset.concept === item.id));
      if (options.updateHash) history.replaceState(null, "", `#concept-${item.id}`);
      if (options.focus) detail.focus({ preventScroll: true });
    }

    function renderList() {
      const query = (glossarySearch?.value || "").trim().toLowerCase();
      const matching = GLOSSARY.filter((item) => [item.term, item.en, item.summary, ...item.tags].join(" ").toLowerCase().includes(query));
      const totalPages = Math.max(1, Math.ceil(matching.length / itemsPerPage));
      if (glossaryPage > totalPages) glossaryPage = totalPages;
      const pageItems = matching.slice((glossaryPage - 1) * itemsPerPage, glossaryPage * itemsPerPage);
      list.innerHTML = pageItems.map((item) => `
        <button class="glossary-item${item.id === selectedId ? " is-active" : ""}" type="button" data-concept="${escapeHtml(item.id)}">
          <strong>${escapeHtml(item.term)}</strong><small>${escapeHtml(item.en)}</small><span>${escapeHtml(item.summary)}</span>
        </button>`).join("") || `<p class="muted">일치하는 개념이 없습니다. 다른 말로 검색해 보세요.</p>`;
      if (pagination) {
        pagination.innerHTML = query ? "" : Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          return `<button type="button" class="${page === glossaryPage ? "is-active" : ""}" data-glossary-page="${page}" aria-label="개념 사전 ${page}페이지" ${page === glossaryPage ? "aria-current=\"page\"" : ""}>${page}</button>`;
        }).join("");
      }
    }

    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-concept]");
      if (button) renderDetail(button.dataset.concept, { updateHash: true, focus: false });
    });
    glossarySearch?.addEventListener("input", () => { glossaryPage = 1; renderList(); });
    pagination?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-glossary-page]");
      if (!button) return;
      glossaryPage = Number(button.dataset.glossaryPage);
      renderList();
      list.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    detail.addEventListener("click", (event) => {
      const button = event.target.closest("[data-concept]");
      if (button) renderDetail(button.dataset.concept, { updateHash: true, focus: false });
    });

    renderList();
    const hash = decodeURIComponent(window.location.hash || "");
    const hashId = hash.startsWith("#concept-") ? hash.slice(9) : "";
    renderDetail(GLOSSARY.some((item) => item.id === hashId) ? hashId : selectedId, { updateHash: false });
    if (hashId && byId("concepts")) {
      window.setTimeout(() => byId("concepts")?.scrollIntoView({ block: "start" }), 0);
    }

    window.WonsoMap = window.WonsoMap || {};
    window.WonsoMap.openConcept = (id) => {
      renderDetail(id, { updateHash: true, focus: false });
      byId("concepts")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  function initConfusablePairs() {
    const list = byId("confusable-list");
    const pairs = window.WONSO_CONFUSABLE_PAIRS;
    if (!list || !Array.isArray(pairs)) return;

    const conceptButtons = (ids) => ids.map((id) => {
      const concept = GLOSSARY.find((item) => item.id === id);
      return concept ? `<button type="button" data-concept="${escapeHtml(id)}">${escapeHtml(concept.term)}</button>` : "";
    }).join("");

    list.innerHTML = pairs.map((pair) => `<article class="confusable-card" id="pair-${escapeHtml(pair.id)}"><header><span>헷갈림 짝</span><h3>${escapeHtml(pair.title)}</h3></header><div class="confusable-definitions"><section><b>${escapeHtml(pair.left.term)}</b><p>${escapeHtml(pair.left.definition)}</p></section><section><b>${escapeHtml(pair.right.term)}</b><p>${escapeHtml(pair.right.definition)}</p></section></div><dl><div><dt>함께 볼 점</dt><dd>${escapeHtml(pair.shared)}</dd></div><div class="confusable-condition"><dt>적용 조건</dt><dd>${escapeHtml(pair.condition)}</dd></div></dl><div class="confusable-concepts"><b>관련 용어</b>${conceptButtons(pair.concepts)}</div></article>`).join("");
  }

  function bindConceptLinks() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-concept]");
      if (!trigger) return;
      const id = trigger.dataset.concept;
      if (!id) return;
      if (window.WonsoMap?.openConcept) {
        event.preventDefault();
        window.WonsoMap.openConcept(id);
      } else {
        event.preventDefault();
        window.location.href = `index.html#concept-${encodeURIComponent(id)}`;
      }
    });
  }

  function initDataStatus() {
    const status = byId("data-status");
    if (!status || !window.PERIODIC_DATA_VALIDATION) return;
    const isValid = PERIODIC_DATA_VALIDATION.hasFullSequence
      && PERIODIC_DATA_VALIDATION.uniqueSymbols
      && !PERIODIC_DATA_VALIDATION.blankKoreanNames.length
      && !PERIODIC_DATA_VALIDATION.invalidMassEntries.length;
    status.textContent = isValid
      ? `118개 기본 항목 검증 완료 · ${WONSO_CONFIG.lastReviewed} 검토`
      : "데이터 검토 상태를 확인 중입니다";
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initHoverNotes();
    bindConceptLinks();
    initPeriodicTable();
    initGlossary();
    initConfusablePairs();
    initDataStatus();
  });
}());
