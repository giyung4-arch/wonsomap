/*
 * Element identity data for Wonso Map v1.
 *
 * Validation sources
 * - Atomic number, symbol and English name: IUPAC periodic table (2022)
 * - Korean names / searchable alternatives: Korean Chemical Society nomenclature
 * - Standard weights: CIAAW Abridged Standard Atomic Weights 2024
 * - Bracketed entries are representative mass numbers, NOT atomic weights.
 *
 * Deliberately omitted from v1: a single universal atomic-radius number and
 * speculative superheavy properties. Neutral ground-state shells and first
 * ionization energies below are transcribed from NIST ASD, not calculated.
 */
(function () {
  const rows = [
    // z|symbol|English name|Korean display name|Korean aliases (;)|period|group|category|mass kind|mass display|shells (first 20 only)
    "1|H|hydrogen|수소||1|1|nonmetal|standard|1.0080 ± 0.0002|1",
    "2|He|helium|헬륨||1|18|noble|standard|4.0026 ± 0.0001|2",
    "3|Li|lithium|리튬||2|1|alkali|standard|6.94 ± 0.06|2,1",
    "4|Be|beryllium|베릴륨||2|2|alkaline|standard|9.0122 ± 0.0001|2,2",
    "5|B|boron|붕소||2|13|metalloid|standard|10.81 ± 0.02|2,3",
    "6|C|carbon|탄소||2|14|nonmetal|standard|12.011 ± 0.002|2,4",
    "7|N|nitrogen|질소||2|15|nonmetal|standard|14.007 ± 0.001|2,5",
    "8|O|oxygen|산소||2|16|nonmetal|standard|15.999 ± 0.001|2,6",
    "9|F|fluorine|플루오린|불소|2|17|halogen|standard|18.998 ± 0.001|2,7",
    "10|Ne|neon|네온||2|18|noble|standard|20.180 ± 0.001|2,8",
    "11|Na|sodium|나트륨|소듐|3|1|alkali|standard|22.990 ± 0.001|2,8,1",
    "12|Mg|magnesium|마그네슘||3|2|alkaline|standard|24.305 ± 0.002|2,8,2",
    "13|Al|aluminium|알루미늄||3|13|post|standard|26.982 ± 0.001|2,8,3",
    "14|Si|silicon|규소|실리콘|3|14|metalloid|standard|28.085 ± 0.001|2,8,4",
    "15|P|phosphorus|인||3|15|nonmetal|standard|30.974 ± 0.001|2,8,5",
    "16|S|sulfur|황||3|16|nonmetal|standard|32.06 ± 0.02|2,8,6",
    "17|Cl|chlorine|염소||3|17|halogen|standard|35.45 ± 0.01|2,8,7",
    "18|Ar|argon|아르곤||3|18|noble|standard|39.95 ± 0.16|2,8,8",
    "19|K|potassium|칼륨|포타슘|4|1|alkali|standard|39.098 ± 0.001|2,8,8,1",
    "20|Ca|calcium|칼슘||4|2|alkaline|standard|40.078 ± 0.004|2,8,8,2",
    "21|Sc|scandium|스칸듐||4|3|dblock|standard|44.956 ± 0.001|",
    "22|Ti|titanium|타이타늄||4|4|dblock|standard|47.867 ± 0.001|",
    "23|V|vanadium|바나듐||4|5|dblock|standard|50.942 ± 0.001|",
    "24|Cr|chromium|크로뮴|크롬|4|6|dblock|standard|51.996 ± 0.001|",
    "25|Mn|manganese|망가니즈||4|7|dblock|standard|54.938 ± 0.001|",
    "26|Fe|iron|철||4|8|dblock|standard|55.845 ± 0.002|",
    "27|Co|cobalt|코발트||4|9|dblock|standard|58.933 ± 0.001|",
    "28|Ni|nickel|니켈||4|10|dblock|standard|58.693 ± 0.001|",
    "29|Cu|copper|구리||4|11|dblock|standard|63.546 ± 0.003|",
    "30|Zn|zinc|아연||4|12|dblock|standard|65.38 ± 0.02|",
    "31|Ga|gallium|갈륨||4|13|post|standard|69.723 ± 0.001|",
    "32|Ge|germanium|게르마늄||4|14|metalloid|standard|72.630 ± 0.008|",
    "33|As|arsenic|비소||4|15|metalloid|standard|74.922 ± 0.001|",
    "34|Se|selenium|셀레늄||4|16|nonmetal|standard|78.971 ± 0.008|",
    "35|Br|bromine|브로민|브롬|4|17|halogen|standard|79.904 ± 0.003|",
    "36|Kr|krypton|크립톤||4|18|noble|standard|83.798 ± 0.002|",
    "37|Rb|rubidium|루비듐||5|1|alkali|standard|85.468 ± 0.001|",
    "38|Sr|strontium|스트론튬||5|2|alkaline|standard|87.62 ± 0.01|",
    "39|Y|yttrium|이트륨||5|3|dblock|standard|88.906 ± 0.001|",
    "40|Zr|zirconium|지르코늄||5|4|dblock|standard|91.222 ± 0.003|",
    "41|Nb|niobium|나이오븀||5|5|dblock|standard|92.906 ± 0.001|",
    "42|Mo|molybdenum|몰리브데넘||5|6|dblock|standard|95.95 ± 0.01|",
    "43|Tc|technetium|테크네튬||5|7|dblock|mass-number|[97]|",
    "44|Ru|ruthenium|루테늄||5|8|dblock|standard|101.07 ± 0.02|",
    "45|Rh|rhodium|로듐||5|9|dblock|standard|102.91 ± 0.01|",
    "46|Pd|palladium|팔라듐||5|10|dblock|standard|106.42 ± 0.01|",
    "47|Ag|silver|은||5|11|dblock|standard|107.87 ± 0.01|",
    "48|Cd|cadmium|카드뮴||5|12|dblock|standard|112.41 ± 0.01|",
    "49|In|indium|인듐||5|13|post|standard|114.82 ± 0.01|",
    "50|Sn|tin|주석||5|14|post|standard|118.71 ± 0.01|",
    "51|Sb|antimony|안티모니||5|15|metalloid|standard|121.76 ± 0.01|",
    "52|Te|tellurium|텔루륨||5|16|metalloid|standard|127.60 ± 0.03|",
    "53|I|iodine|아이오딘|요오드|5|17|halogen|standard|126.90 ± 0.01|",
    "54|Xe|xenon|제논||5|18|noble|standard|131.29 ± 0.01|",
    "55|Cs|caesium|세슘||6|1|alkali|standard|132.91 ± 0.01|",
    "56|Ba|barium|바륨||6|2|alkaline|standard|137.33 ± 0.01|",
    "57|La|lanthanum|란타넘||6||lanthanide|standard|138.91 ± 0.01|",
    "58|Ce|cerium|세륨||6||lanthanide|standard|140.12 ± 0.01|",
    "59|Pr|praseodymium|프라세오디뮴||6||lanthanide|standard|140.91 ± 0.01|",
    "60|Nd|neodymium|네오디뮴||6||lanthanide|standard|144.24 ± 0.01|",
    "61|Pm|promethium|프로메튬||6||lanthanide|mass-number|[145]|",
    "62|Sm|samarium|사마륨||6||lanthanide|standard|150.36 ± 0.02|",
    "63|Eu|europium|유로퓸||6||lanthanide|standard|151.96 ± 0.01|",
    "64|Gd|gadolinium|가돌리늄||6||lanthanide|standard|157.25 ± 0.01|",
    "65|Tb|terbium|터븀||6||lanthanide|standard|158.93 ± 0.01|",
    "66|Dy|dysprosium|디스프로슘||6||lanthanide|standard|162.50 ± 0.01|",
    "67|Ho|holmium|홀뮴||6||lanthanide|standard|164.93 ± 0.01|",
    "68|Er|erbium|어븀||6||lanthanide|standard|167.26 ± 0.01|",
    "69|Tm|thulium|툴륨||6||lanthanide|standard|168.93 ± 0.01|",
    "70|Yb|ytterbium|이터븀||6||lanthanide|standard|173.05 ± 0.02|",
    "71|Lu|lutetium|루테튬||6||lanthanide|standard|174.97 ± 0.01|",
    "72|Hf|hafnium|하프늄||6|4|dblock|standard|178.49 ± 0.01|",
    "73|Ta|tantalum|탄탈럼||6|5|dblock|standard|180.95 ± 0.01|",
    "74|W|tungsten|텅스텐|볼프람|6|6|dblock|standard|183.84 ± 0.01|",
    "75|Re|rhenium|레늄||6|7|dblock|standard|186.21 ± 0.01|",
    "76|Os|osmium|오스뮴||6|8|dblock|standard|190.23 ± 0.03|",
    "77|Ir|iridium|이리듐||6|9|dblock|standard|192.22 ± 0.01|",
    "78|Pt|platinum|백금||6|10|dblock|standard|195.08 ± 0.02|",
    "79|Au|gold|금||6|11|dblock|standard|196.97 ± 0.01|",
    "80|Hg|mercury|수은|머큐리|6|12|dblock|standard|200.59 ± 0.01|",
    "81|Tl|thallium|탈륨||6|13|post|standard|204.38 ± 0.01|",
    "82|Pb|lead|납||6|14|post|standard|207.2 ± 1.1|",
    "83|Bi|bismuth|비스무트||6|15|post|standard|208.98 ± 0.01|",
    "84|Po|polonium|폴로늄||6|16|unknown|mass-number|[209]|",
    "85|At|astatine|아스타틴||6|17|unknown|mass-number|[210]|",
    "86|Rn|radon|라돈||6|18|noble|mass-number|[222]|",
    "87|Fr|francium|프랑슘||7|1|alkali|mass-number|[223]|",
    "88|Ra|radium|라듐||7|2|alkaline|mass-number|[226]|",
    "89|Ac|actinium|악티늄||7||actinide|mass-number|[227]|",
    "90|Th|thorium|토륨||7||actinide|standard|232.04 ± 0.01|",
    "91|Pa|protactinium|프로트악티늄||7||actinide|standard|231.04 ± 0.01|",
    "92|U|uranium|우라늄||7||actinide|standard|238.03 ± 0.01|",
    "93|Np|neptunium|넵투늄||7||actinide|mass-number|[237]|",
    "94|Pu|plutonium|플루토늄||7||actinide|mass-number|[244]|",
    "95|Am|americium|아메리슘||7||actinide|mass-number|[243]|",
    "96|Cm|curium|퀴륨||7||actinide|mass-number|[247]|",
    "97|Bk|berkelium|버클륨||7||actinide|mass-number|[247]|",
    "98|Cf|californium|캘리포늄||7||actinide|mass-number|[251]|",
    "99|Es|einsteinium|아인슈타이늄||7||actinide|mass-number|[252]|",
    "100|Fm|fermium|페르뮴||7||actinide|mass-number|[257]|",
    "101|Md|mendelevium|멘델레븀||7||actinide|mass-number|[258]|",
    "102|No|nobelium|노벨륨||7||actinide|mass-number|[259]|",
    "103|Lr|lawrencium|로렌슘||7||actinide|mass-number|[262]|",
    "104|Rf|rutherfordium|러더포듐||7|4|dblock|mass-number|[267]|",
    "105|Db|dubnium|더브늄|두브늄|7|5|dblock|mass-number|[268]|",
    "106|Sg|seaborgium|시보귬||7|6|dblock|mass-number|[269]|",
    "107|Bh|bohrium|보륨||7|7|dblock|mass-number|[270]|",
    "108|Hs|hassium|하슘||7|8|dblock|mass-number|[269]|",
    "109|Mt|meitnerium|마이트너륨||7|9|dblock|mass-number|[277]|",
    "110|Ds|darmstadtium|다름슈타튬||7|10|dblock|mass-number|[281]|",
    "111|Rg|roentgenium|뢴트게늄||7|11|dblock|mass-number|[282]|",
    "112|Cn|copernicium|코페르니슘||7|12|dblock|mass-number|[285]|",
    "113|Nh|nihonium|니호늄||7|13|unknown|mass-number|[286]|",
    "114|Fl|flerovium|플레로븀||7|14|unknown|mass-number|[290]|",
    "115|Mc|moscovium|모스코븀||7|15|unknown|mass-number|[290]|",
    "116|Lv|livermorium|리버모륨||7|16|unknown|mass-number|[293]|",
    "117|Ts|tennessine|테네신||7|17|unknown|mass-number|[294]|",
    "118|Og|oganesson|오가네손||7|18|unknown|mass-number|[294]|"
  ];

  const categoryLabels = Object.freeze({
    alkali: "알칼리 금속(수소 제외)",
    alkaline: "알칼리 토금속",
    dblock: "d-블록 위치",
    post: "p-블록 금속",
    metalloid: "준금속",
    nonmetal: "비금속",
    halogen: "할로젠",
    noble: "비활성 기체",
    lanthanide: "란타넘족 배열",
    actinide: "악티늄족 배열",
    unknown: "분류를 단정하지 않음"
  });

  const simpleCategoryLabels = Object.freeze({
    metal: "금속",
    metalloid: "준금속",
    nonmetal: "비금속",
    unknown: "분류 보류"
  });

  const subgroupLabels = Object.freeze({
    alkali: "1족 금속",
    alkaline: "2족 금속",
    dblock: "d-블록 위치",
    post: "기타 금속",
    lanthanide: "란타넘족",
    actinide: "악티늄족",
    metalloid: "준금속",
    nonmetal: "비금속",
    halogen: "할로젠",
    noble: "비활성 기체",
    unknown: "분류 보류"
  });

  function simpleCategoryFor(category) {
    if (["alkali", "alkaline", "dblock", "post", "lanthanide", "actinide"].includes(category)) return "metal";
    if (category === "metalloid") return "metalloid";
    if (["nonmetal", "halogen", "noble"].includes(category)) return "nonmetal";
    return "unknown";
  }

  const specialLearning = Object.freeze({
    H: "수소는 1족 위치에 놓이지만 비금속입니다. 표의 위치와 분류는 같은 뜻이 아닙니다.",
    He: "헬륨은 18족에 배치됩니다. 첫 전자껍질이 전자 2개로 채워진 비활성 기체입니다.",
    Na: "나트륨은 ‘소듐’으로도 검색됩니다. 3주기 1족에 위치하며 전자껍질 배열은 2,8,1입니다.",
    K: "칼륨은 ‘포타슘’이라는 이름도 함께 쓰입니다. 나트륨과 같은 1족 원소입니다.",
    Cl: "염소는 3주기 17족의 할로젠 원소입니다.",
    Si: "규소는 ‘실리콘’이라는 이름도 자주 보입니다. 준금속 분류는 표를 읽기 위한 보조 구분입니다.",
    Fe: "철은 d-블록 위치 원소입니다. 주족 원소의 단순한 족 규칙만으로 성질을 정할 수 없습니다.",
    Cu: "구리는 d-블록 위치 원소입니다. 전자 배치에는 단순 규칙의 예외가 있습니다.",
    Tc: "테크네튬에는 CIAAW 축약 표준 원자량이 없습니다. [97]은 원자량이 아니라 대표 질량수 표기입니다.",
    La: "란타넘족 배열은 표 아래에 따로 놓습니다. 3족의 구성에는 학술적 논의가 있어 이 사이트는 이를 단정하는 표현을 피합니다.",
    Ac: "악티늄족 배열은 표 아래에 따로 놓습니다. 방사성 원소의 대표 질량수 표기와 표준 원자량을 구분해 보세요.",
    U: "우라늄은 표준 원자량이 있는 악티늄족 원소입니다. 원소의 방사성 여부와 ‘표준 원자량 유무’는 같은 기준이 아닙니다.",
    Og: "오가네손은 118번 원소입니다. 초중원소의 성질에는 실험으로 충분히 확인되지 않은 부분이 있어 이 기본표에서는 추정 성질을 넣지 않습니다."
  });

  /*
   * Familiar substances for the first 20 elements. An example can contain the
   * element rather than consist only of that element; that distinction is
   * stated in the UI. The compact detail view intentionally keeps these as
   * short text examples rather than loading large third-party images.
   */
  const firstTwentyMaterials = Object.freeze({
    H: { type: "compound", name: "물", formula: "H₂O", note: "수소와 산소로 이루어진 화합물입니다." },
    He: { type: "gas", name: "헬륨 기체", formula: "He", note: "풍선과 저온 장치 등에 쓰이는 단원자 기체입니다." },
    Li: { type: "device", name: "리튬 이온 전지", formula: "Li 화합물", note: "리튬 원소 자체가 아니라 리튬을 포함한 화합물을 이용합니다." },
    Be: { type: "mineral", name: "베릴", formula: "Be₃Al₂Si₆O₁₈", note: "베릴륨을 포함하는 광물입니다." },
    B: { type: "material", name: "붕규산 유리", formula: "B₂O₃ 포함", note: "붕소 산화물을 포함한 유리의 한 종류입니다." },
    C: { type: "element", name: "흑연", formula: "C", note: "탄소 원자가 층상 구조를 이루는 탄소의 동소체입니다." },
    N: { type: "gas", name: "질소 기체", formula: "N₂", note: "두 질소 원자가 삼중 결합한 분자입니다." },
    O: { type: "gas", name: "산소 기체", formula: "O₂", note: "두 산소 원자가 결합한 분자입니다." },
    F: { type: "compound", name: "플루오린화 나트륨", formula: "NaF", note: "나트륨 이온과 플루오린화 이온으로 이루어진 화합물입니다." },
    Ne: { type: "device", name: "네온 방전관", formula: "Ne", note: "전기가 통할 때 특유의 빛을 내는 네온 기체를 이용합니다." },
    Na: { type: "compound", name: "염화 나트륨", formula: "NaCl", note: "나트륨 이온과 염화 이온이 규칙적으로 배열한 이온 결정입니다." },
    Mg: { type: "compound", name: "산화 마그네슘", formula: "MgO", note: "마그네슘과 산소가 결합한 이온성 화합물입니다." },
    Al: { type: "element", name: "알루미늄 금속", formula: "Al", note: "알루미늄 원소가 금속 결합을 이루는 고체입니다." },
    Si: { type: "material", name: "규소 웨이퍼", formula: "Si", note: "규소 단결정을 얇게 가공한 반도체 재료입니다." },
    P: { type: "ion", name: "인산 이온", formula: "PO₄³⁻", note: "인과 산소로 이루어진 다원자 이온입니다." },
    S: { type: "element", name: "황 결정", formula: "S₈", note: "대표 분자 황(S₈)을 기준으로 한 황 결정입니다." },
    Cl: { type: "compound", name: "염화 나트륨", formula: "NaCl", note: "염소는 이 물질에서 염화 이온 Cl⁻로 들어 있습니다." },
    Ar: { type: "gas", name: "아르곤 기체", formula: "Ar", note: "용접 보호 기체와 전구 내부 등에 쓰이는 단원자 기체입니다." },
    K: { type: "compound", name: "염화 칼륨", formula: "KCl", note: "칼륨 이온과 염화 이온으로 이루어진 이온성 화합물입니다." },
    Ca: { type: "compound", name: "탄산 칼슘", formula: "CaCO₃", note: "석회암·조개껍데기 등에 많은 칼슘 화합물입니다." }
  });

  /* NIST ASD 5.12 neutral-atom ground shells and first ionization energy.
     Energy values are displayed in eV rounded to three decimals. Brackets are
     retained where NIST marks interpolated/semi-empirical data; parentheses
     retain NIST's theoretical-data notation. NIST has no corresponding row
     in this data set for elements 109–118. */
  const atomicSpectraRows = [
    "1|1s¹|13.598", "2|1s²|24.587", "3|1s² 2s¹|5.392", "4|1s² 2s²|9.323", "5|1s² 2s² 2p¹|8.298", "6|1s² 2s² 2p²|11.260", "7|1s² 2s² 2p³|14.534", "8|1s² 2s² 2p⁴|13.618", "9|1s² 2s² 2p⁵|17.423", "10|1s² 2s² 2p⁶|21.565",
    "11|[Ne] 3s¹|5.139", "12|[Ne] 3s²|7.646", "13|[Ne] 3s² 3p¹|5.986", "14|[Ne] 3s² 3p²|8.152", "15|[Ne] 3s² 3p³|10.487", "16|[Ne] 3s² 3p⁴|10.360", "17|[Ne] 3s² 3p⁵|12.968", "18|[Ne] 3s² 3p⁶|15.760", "19|[Ar] 4s¹|4.341", "20|[Ar] 4s²|6.113",
    "21|[Ar] 3d¹ 4s²|6.561", "22|[Ar] 3d² 4s²|6.828", "23|[Ar] 3d³ 4s²|6.746", "24|[Ar] 3d⁵ 4s¹|6.767", "25|[Ar] 3d⁵ 4s²|7.434", "26|[Ar] 3d⁶ 4s²|7.902", "27|[Ar] 3d⁷ 4s²|7.881", "28|[Ar] 3d⁸ 4s²|7.640", "29|[Ar] 3d¹⁰ 4s¹|7.726", "30|[Ar] 3d¹⁰ 4s²|9.394",
    "31|[Ar] 3d¹⁰ 4s² 4p¹|5.999", "32|[Ar] 3d¹⁰ 4s² 4p²|7.899", "33|[Ar] 3d¹⁰ 4s² 4p³|9.789", "34|[Ar] 3d¹⁰ 4s² 4p⁴|9.752", "35|[Ar] 3d¹⁰ 4s² 4p⁵|11.814", "36|[Ar] 3d¹⁰ 4s² 4p⁶|14.000", "37|[Kr] 5s¹|4.177", "38|[Kr] 5s²|5.695", "39|[Kr] 4d¹ 5s²|6.217", "40|[Kr] 4d² 5s²|6.634",
    "41|[Kr] 4d⁴ 5s¹|6.759", "42|[Kr] 4d⁵ 5s¹|7.092", "43|[Kr] 4d⁵ 5s²|7.119", "44|[Kr] 4d⁷ 5s¹|7.361", "45|[Kr] 4d⁸ 5s¹|7.459", "46|[Kr] 4d¹⁰|8.337", "47|[Kr] 4d¹⁰ 5s¹|7.576", "48|[Kr] 4d¹⁰ 5s²|8.994", "49|[Cd] 5p¹|5.786", "50|[Cd] 5p²|7.344",
    "51|[Cd] 5p³|8.608", "52|[Cd] 5p⁴|9.010", "53|[Cd] 5p⁵|10.451", "54|[Cd] 5p⁶|12.130", "55|[Xe] 6s¹|3.894", "56|[Xe] 6s²|5.212", "57|[Xe] 5d¹ 6s²|5.577", "58|[Xe] 4f¹ 5d¹ 6s²|5.539", "59|[Xe] 4f³ 6s²|[5.470]", "60|[Xe] 4f⁴ 6s²|5.525",
    "61|[Xe] 4f⁵ 6s²|5.582", "62|[Xe] 4f⁶ 6s²|5.644", "63|[Xe] 4f⁷ 6s²|5.670", "64|[Xe] 4f⁷ 5d¹ 6s²|6.150", "65|[Xe] 4f⁹ 6s²|5.864", "66|[Xe] 4f¹⁰ 6s²|5.939", "67|[Xe] 4f¹¹ 6s²|6.022", "68|[Xe] 4f¹² 6s²|6.108", "69|[Xe] 4f¹³ 6s²|6.184", "70|[Xe] 4f¹⁴ 6s²|6.254",
    "71|[Xe] 4f¹⁴ 5d¹ 6s²|5.426", "72|[Xe] 4f¹⁴ 5d² 6s²|6.825", "73|[Xe] 4f¹⁴ 5d³ 6s²|7.550", "74|[Xe] 4f¹⁴ 5d⁴ 6s²|7.864", "75|[Xe] 4f¹⁴ 5d⁵ 6s²|7.834", "76|[Xe] 4f¹⁴ 5d⁶ 6s²|8.438", "77|[Xe] 4f¹⁴ 5d⁷ 6s²|8.967", "78|[Xe] 4f¹⁴ 5d⁹ 6s¹|8.959", "79|[Xe] 4f¹⁴ 5d¹⁰ 6s¹|9.226", "80|[Xe] 4f¹⁴ 5d¹⁰ 6s²|10.438",
    "81|[Hg] 6p¹|6.108", "82|[Hg] 6p²|7.417", "83|[Hg] 6p³|7.286", "84|[Hg] 6p⁴|8.418", "85|[Hg] 6p⁵|9.318", "86|[Hg] 6p⁶|10.749", "87|[Rn] 7s¹|4.073", "88|[Rn] 7s²|5.278", "89|[Rn] 6d¹ 7s²|5.380", "90|[Rn] 6d² 7s²|6.307",
    "91|[Rn] 5f² 6d¹ 7s²|[5.890]", "92|[Rn] 5f³ 6d¹ 7s²|6.194", "93|[Rn] 5f⁴ 6d¹ 7s²|6.266", "94|[Rn] 5f⁶ 7s²|6.026", "95|[Rn] 5f⁷ 7s²|5.974", "96|[Rn] 5f⁷ 6d¹ 7s²|5.992", "97|[Rn] 5f⁹ 7s²|6.198", "98|[Rn] 5f¹⁰ 7s²|6.282", "99|[Rn] 5f¹¹ 7s²|6.368", "100|[Rn] 5f¹² 7s²|[6.500]",
    "101|[Rn] 5f¹³ 7s²|[6.580]", "102|[Rn] 5f¹⁴ 7s²|6.626", "103|[Rn] 5f¹⁴ 7s² 7p¹|4.960", "104|[Rn] 5f¹⁴ 6d² 7s²|(6.020)", "105|[Rn] 5f¹⁴ 6d³ 7s²|(6.800)", "106|[Rn] 5f¹⁴ 6d⁴ 7s²|[7.800]", "107|[Rn] 5f¹⁴ 6d⁵ 7s²|[7.700]", "108|[Rn] 5f¹⁴ 6d⁶ 7s²|[7.600]"
  ];
  const atomicSpectra = Object.freeze(Object.fromEntries(atomicSpectraRows.map((row) => {
    const [atomicNumber, configuration, firstIonizationEnergy] = row.split("|");
    return [Number(atomicNumber), Object.freeze({ configuration, firstIonizationEnergy })];
  })));

  /* PubChem periodic-table values in K. A blank field remains blank: no
   * melting or boiling point is invented for data-limited elements. */
  const phaseChangeRows = [
    "1|13.81|20.28", "2|0.95|4.22", "3|453.65|1615", "4|1560|2744", "5|2348|4273", "6|3823|4098", "7|63.15|77.36", "8|54.36|90.20", "9|53.53|85.03", "10|24.56|27.07",
    "11|370.95|1156", "12|923|1363", "13|933.437|2792", "14|1687|3538", "15|317.30|553.65", "16|388.36|717.75", "17|171.65|239.11", "18|83.80|87.30", "19|336.53|1032", "20|1115|1757",
    "21|1814|3109", "22|1941|3560", "23|2183|3680", "24|2180|2944", "25|1519|2334", "26|1811|3134", "27|1768|3200", "28|1728|3186", "29|1357.77|2835", "30|692.68|1180",
    "31|302.91|2477", "32|1211.4|3106", "33|1090|887", "34|493.65|958", "35|265.95|331.95", "36|115.79|119.93", "37|312.46|961", "38|1050|1655", "39|1795|3618", "40|2128|4682",
    "41|2750|5017", "42|2896|4912", "43|2430|4538", "44|2607|4423", "45|2237|3968", "46|1828.05|3236", "47|1234.93|2435", "48|594.22|1040", "49|429.75|2345", "50|505.08|2875",
    "51|903.78|1860", "52|722.66|1261", "53|386.85|457.55", "54|161.36|165.03", "55|301.59|944", "56|1000|2170", "57|1191|3737", "58|1071|3697", "59|1204|3793", "60|1294|3347",
    "61|1315|3273", "62|1347|2067", "63|1095|1802", "64|1586|3546", "65|1629|3503", "66|1685|2840", "67|1747|2973", "68|1802|3141", "69|1818|2223", "70|1092|1469",
    "71|1936|3675", "72|2506|4876", "73|3290|5731", "74|3695|5828", "75|3459|5869", "76|3306|5285", "77|2719|4701", "78|2041.55|4098", "79|1337.33|3129", "80|234.32|629.88",
    "81|577|1746", "82|600.61|2022", "83|544.55|1837", "84|527|1235", "85|575|", "86|202|211.45", "87|300|", "88|973|1413", "89|1324|3471", "90|2023|5061",
    "91|1845|", "92|1408|4404", "93|917|4175", "94|913|3501", "95|1449|2284", "96|1618|3400", "97|1323|", "98|1173|", "99|1133|", "100|1800|",
    "101|1100|", "102|1100|", "103|1900|"
  ];
  const phaseChangeData = Object.freeze(Object.fromEntries(phaseChangeRows.map((row) => {
    const [atomicNumber, meltingK, boilingK] = row.split("|");
    return [Number(atomicNumber), Object.freeze({ meltingK: meltingK || null, boilingK: boilingK || null })];
  })));

  /*
   * Curated descriptions for the 20 elements most often encountered first.
   * “Representative ion” means a common introductory-chemistry form, not the
   * only possible chemical species. Keep a source note when extending this map.
   */
  const firstTwentyDetails = Object.freeze({
    H: { outer: "1", ion: "H⁺ 또는 H⁻", bonding: "비금속과 주로 공유 결합", text: "수소는 1족 위치에 있지만 비금속이다. 산성 수용액에서 H⁺는 물 분자와 결합한 형태로 존재하며, 일부 금속 수소화물에서는 H⁻가 나타난다." },
    He: { outer: "2", ion: "보통 안정한 단원자 이온을 만들지 않음", bonding: "보통 화합물을 만들지 않음", text: "헬륨의 첫 전자껍질은 전자 2개로 채워져 있다. 비활성 기체로 분류되며, 일반적인 조건에서 반응성이 매우 낮다." },
    Li: { outer: "1", ion: "Li⁺", bonding: "금속과 비금속 사이에서는 이온 결합이 흔함", text: "리튬은 1족 알칼리 금속이다. 최외각 전자 1개를 잃어 Li⁺가 되는 경향이 있으며, 이온성 화합물에서 리튬 이온으로 자주 나타난다." },
    Be: { outer: "2", ion: "Be²⁺", bonding: "화합물에 공유 결합 성격이 나타날 수 있음", text: "베릴륨은 2족 원소다. Be²⁺가 대표적으로 알려져 있으나, 작은 이온 반지름과 큰 전하 때문에 화합물의 결합 성격을 단순한 이온 결합으로만 보기는 어렵다." },
    B: { outer: "3", ion: "단순한 B³⁺ 이온은 일반적이지 않음", bonding: "주로 공유 결합", text: "붕소는 준금속으로 분류하는 경우가 많다. 전자 3개를 이용해 공유 결합을 이루는 성질이 두드러지며, 수용액에서 단순한 B³⁺ 이온으로 존재하는 것은 일반적이지 않다." },
    C: { outer: "4", ion: "대표 단원자 이온이 일반적이지 않음", bonding: "공유 결합", text: "탄소는 네 개의 공유 결합을 만들 수 있어 매우 다양한 분자와 구조를 이룬다. 탄소 화합물의 성질은 결합 상대와 구조에 따라 크게 달라진다." },
    N: { outer: "5", ion: "금속 질화물에서 N³⁻", bonding: "N₂에서는 삼중 공유 결합", text: "질소 원소는 N₂ 분자로 존재하며 두 질소 원자 사이에 강한 삼중 공유 결합이 있다. 금속과 결합한 질화물에서는 N³⁻로 해석하는 경우가 있다." },
    O: { outer: "6", ion: "O²⁻", bonding: "비금속과 공유 결합, 금속 산화물에서 이온 결합", text: "산소는 많은 화합물에서 산화수 −2를 보인다. 금속 산화물에서는 O²⁻로 나타나는 경우가 많고, 비금속과는 공유 결합을 흔히 이룬다." },
    F: { outer: "7", ion: "F⁻", bonding: "금속과 이온 결합, 비금속과 공유 결합", text: "플루오린은 할로젠 원소다. 전자 1개를 얻어 F⁻가 되는 경향이 강하며, 일반적인 화합물에서 산화수는 −1이다." },
    Ne: { outer: "8", ion: "보통 안정한 이온을 만들지 않음", bonding: "보통 화합물을 만들지 않음", text: "네온은 최외각 전자 8개를 가진 비활성 기체다. 일반적인 조건에서 안정한 전자 배열 때문에 반응성이 매우 낮다." },
    Na: { outer: "1", ion: "Na⁺", bonding: "염화 나트륨 등에서 이온 결합", text: "나트륨은 소듐이라고도 한다. 최외각 전자 1개를 잃어 Na⁺가 되며, 염화 나트륨처럼 음이온과 이루는 이온성 화합물이 대표적이다." },
    Mg: { outer: "2", ion: "Mg²⁺", bonding: "산화 마그네슘 등에서 이온 결합", text: "마그네슘은 2족 금속이다. 최외각 전자 2개를 잃어 Mg²⁺가 되는 경향이 있으며, 산화물·염류에서 마그네슘 이온으로 자주 나타난다." },
    Al: { outer: "3", ion: "Al³⁺", bonding: "이온 결합과 극성 공유 결합 성격이 함께 나타날 수 있음", text: "알루미늄은 13족 금속이다. Al³⁺가 대표적인 이온이지만, 작은 양이온과 큰 전하 때문에 화합물의 결합 성격은 단순한 구분보다 복합적으로 볼 필요가 있다." },
    Si: { outer: "4", ion: "대표 단원자 이온이 일반적이지 않음", bonding: "강한 공유 결합의 그물 구조", text: "규소는 실리콘이라고도 한다. 네 개의 공유 결합을 바탕으로 이산화 규소와 규산염 같은 구조를 이루며, 고체 상태에서는 공유 결합 그물 구조를 보일 수 있다." },
    P: { outer: "5", ion: "금속 인화물에서 P³⁻", bonding: "주로 공유 결합", text: "인은 여러 공유 결합 화합물을 만든다. 금속과 결합한 인화물에서는 P³⁻로 해석하는 경우가 있으나, 인의 화학은 분자와 산소산 이온 등 다양한 형태를 함께 고려해야 한다." },
    S: { outer: "6", ion: "금속 황화물에서 S²⁻", bonding: "공유 결합과 이온 결합 모두 가능", text: "황은 산소와 같은 16족 원소다. 금속 황화물에서는 S²⁻로 나타날 수 있으며, 비금속과는 다양한 공유 결합 화합물을 만든다." },
    Cl: { outer: "7", ion: "Cl⁻", bonding: "금속과 이온 결합, 비금속과 공유 결합", text: "염소는 할로젠 원소다. 전자 1개를 얻어 Cl⁻가 되는 경우가 많으며, 나트륨과는 이온 결합을, 수소와는 공유 결합을 이룬다." },
    Ar: { outer: "8", ion: "보통 안정한 이온을 만들지 않음", bonding: "보통 화합물을 만들지 않음", text: "아르곤은 비활성 기체다. 최외각 전자껍질이 안정한 배열을 이루며, 일반적인 조건에서 반응성이 매우 낮다." },
    K: { outer: "1", ion: "K⁺", bonding: "염류에서 이온 결합", text: "칼륨은 포타슘이라고도 한다. 1족 금속으로 최외각 전자 1개를 잃어 K⁺가 되며, 나트륨과 같은 족에 있어 비슷한 이온 전하 경향을 보인다." },
    Ca: { outer: "2", ion: "Ca²⁺", bonding: "산화 칼슘·염화 칼슘 등에서 이온 결합", text: "칼슘은 2족 금속이다. 최외각 전자 2개를 잃어 Ca²⁺가 되는 경향이 있으며, 여러 이온성 화합물에서 칼슘 이온으로 나타난다." }
  });

  function getLayout(atomicNumber, period, group) {
    if (atomicNumber >= 57 && atomicNumber <= 71) return { row: 8, column: atomicNumber - 53 };
    if (atomicNumber >= 89 && atomicNumber <= 103) return { row: 9, column: atomicNumber - 85 };
    return { row: period, column: Number(group) };
  }

  function relatedFor(element) {
    const base = ["atomic-number", "period", "group"];
    if (element.atomicNumber <= 20) return ["atomic-number", "electron-configuration", "valence-electron", "period", "group"];
    if (["alkali", "alkaline", "halogen", "noble"].includes(element.category)) return ["electron-configuration", "valence-electron", "group", "ion"];
    if (["lanthanide", "actinide", "dblock"].includes(element.category)) return ["electron-configuration", "period", "group", "ionization-energy"];
    return base;
  }

  function learningNoteFor(element) {
    if (specialLearning[element.symbol]) return specialLearning[element.symbol];
    if (element.category === "noble") return "18족 위치 원소입니다. 일반적인 조건에서 반응성이 매우 낮지만, ‘전혀 반응하지 않는다’고 단정할 수는 없습니다.";
    if (element.category === "halogen") return "17족 위치 원소입니다. 주족 원소에서는 최외각 전자가 7개인 배열과 연결됩니다.";
    if (element.category === "alkali") return "수소를 제외한 1족 알칼리 금속입니다. 전자 1개를 잃어 +1 이온이 되는 경향이 있습니다.";
    if (element.category === "alkaline") return "2족 알칼리 토금속입니다. 전자 2개를 잃어 +2 이온이 되는 경향이 있습니다.";
    if (element.category === "dblock") return "d-블록 위치 원소입니다. 이온 전하와 전자 배치가 다양할 수 있습니다.";
    if (element.category === "lanthanide" || element.category === "actinide") return "표 아래에 따로 배치하는 f-블록 배열입니다.";
    if (element.category === "unknown") return "이 원소는 표준 원자량이 없거나 성질의 실험적 확인이 제한적인 부분이 있습니다. 이 사이트에서는 확인되지 않은 성질을 단정해 넣지 않았습니다.";
    return "원자 번호, 주기, 족으로 표의 위치를 나타냅니다.";
  }

  const elements = rows.map((row) => {
    const [z, symbol, nameEn, nameKo, aliasText, period, group, category, massKind, massDisplay, shells] = row.split("|");
    const element = {
      atomicNumber: Number(z),
      symbol,
      nameEn,
      nameKo,
      aliasesKo: aliasText ? aliasText.split(";") : [],
      period: Number(period),
      group: group ? Number(group) : null,
      category,
      simpleCategory: simpleCategoryFor(category),
      simpleCategoryLabel: simpleCategoryLabels[simpleCategoryFor(category)],
      subgroupLabel: subgroupLabels[category],
      categoryLabel: `${simpleCategoryLabels[simpleCategoryFor(category)]} · ${subgroupLabels[category]}`,
      mass: {
        kind: massKind,
        display: massDisplay,
        label: massKind === "standard" ? "축약 표준 원자량" : "대표 질량수"
      },
      shells: shells || null,
      spectra: atomicSpectra[Number(z)] || null,
      phaseChange: phaseChangeData[Number(z)] || Object.freeze({ meltingK: null, boilingK: null }),
      sources: [
        ...(massKind === "standard" ? ["IUPAC-2022", "KCS-2021", "CIAAW-2024"] : ["IUPAC-2022", "KCS-2021"]),
        ...(atomicSpectra[Number(z)] ? ["NIST-ASD-5.12"] : []),
        ...(phaseChangeData[Number(z)] ? ["PubChem-PeriodicTable"] : [])
      ],
      reviewedAt: "2026-08-13"
    };
    Object.assign(element, getLayout(element.atomicNumber, element.period, element.group));
    element.related = relatedFor(element);
    element.learningNote = learningNoteFor(element);
    element.detail = firstTwentyDetails[element.symbol] || null;
    element.material = firstTwentyMaterials[element.symbol] || null;
    return Object.freeze(element);
  });

  const validation = Object.freeze({
    elementCount: elements.length,
    hasFullSequence: elements.every((element, index) => element.atomicNumber === index + 1),
    uniqueSymbols: new Set(elements.map((element) => element.symbol)).size === elements.length,
    blankKoreanNames: elements.filter((element) => !element.nameKo).map((element) => element.symbol),
    invalidMassEntries: elements
      .filter((element) => element.mass.kind === "standard" && element.mass.display.startsWith("["))
      .map((element) => element.symbol)
  });

  if (!validation.hasFullSequence || !validation.uniqueSymbols || validation.blankKoreanNames.length || validation.invalidMassEntries.length) {
    console.error("Wonso Map element data validation failed", validation);
  }

  window.PERIODIC_DATA = Object.freeze(elements);
  window.PERIODIC_DATA_VALIDATION = validation;
  window.PERIODIC_CATEGORY_LABELS = Object.freeze({ ...categoryLabels, ...simpleCategoryLabels });
}());
