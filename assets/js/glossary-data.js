/*
 * Reviewed learning concepts. Keep scientific definitions here rather than
 * scattering them through the UI so corrections have a single source.
 */
window.GLOSSARY = [
  {
    id: "atom",
    term: "원자",
    en: "atom",
    level: "기초",
    summary: "원소의 성질을 유지하는 기본 입자입니다.",
    explanation: "원자는 양성자와 중성자로 이루어진 원자핵, 그리고 그 주위의 전자로 설명합니다. 원자는 전기적으로 중성일 때 양성자 수와 전자 수가 같습니다.",
    next: ["element", "atomic-number"],
    tags: ["원자 구조", "기초"]
  },
  {
    id: "element",
    term: "원소",
    en: "element",
    level: "기초",
    summary: "같은 원자 번호를 가진 원자들의 종류입니다.",
    explanation: "원소는 원자 번호, 즉 양성자 수로 구별합니다. 탄소 원자는 모두 양성자 6개를 가지므로 탄소라는 같은 원소입니다.",
    next: ["atomic-number", "isotope"],
    tags: ["원자 구조", "주기율표"]
  },
  {
    id: "atomic-number",
    term: "원자 번호",
    en: "atomic number",
    level: "기초",
    summary: "원자핵 속 양성자 수이며, 원소를 결정하는 번호입니다.",
    explanation: "원자 번호가 다르면 서로 다른 원소입니다. 전기적으로 중성인 원자에서는 전자 수와도 같지만, 이온에서는 전자 수가 달라질 수 있습니다.",
    next: ["element", "isotope", "ion"],
    tags: ["원자 구조", "핵심"]
  },
  {
    id: "isotope",
    term: "동위 원소",
    en: "isotope",
    level: "기초",
    summary: "원자 번호는 같고 중성자 수가 다른 같은 원소의 원자입니다.",
    explanation: "동위 원소는 양성자 수가 같으므로 같은 원소이지만, 중성자 수가 달라 질량수가 다릅니다. 화학적 성질은 대체로 비슷하지만 질량에 관련된 차이가 나타날 수 있습니다.",
    next: ["mass-number", "relative-atomic-mass"],
    tags: ["원자 구조"]
  },
  {
    id: "mass-number",
    term: "질량수",
    en: "mass number",
    level: "기초",
    summary: "한 원자 안의 양성자 수와 중성자 수의 합입니다.",
    explanation: "질량수는 특정 동위 원소 하나에 대한 정수입니다. 주기율표에 표시되는 원자량과 혼동하지 않도록 주의하세요.",
    next: ["isotope", "relative-atomic-mass"],
    tags: ["원자 구조", "계산"]
  },
  {
    id: "relative-atomic-mass",
    term: "상대 원자량",
    en: "relative atomic mass",
    level: "기초",
    summary: "자연계 동위 원소 조성을 반영한 원자 질량의 상대적 평균값입니다.",
    explanation: "원소마다 자연계 동위 원소의 존재비가 달라 대개 소수가 됩니다. 표준 원자량이 정의되지 않는 원소에는 IUPAC 표에서 가장 긴 반감기가 확인된 핵종의 질량수를 대괄호로 표시합니다. 이 숫자는 원자량이 아닙니다.",
    next: ["isotope", "mass-number"],
    tags: ["원자 구조", "계산"]
  },
  {
    id: "electron-configuration",
    term: "전자 배치",
    en: "electron configuration",
    level: "기초",
    summary: "원자 안 전자가 에너지 준위와 오비탈에 분포한 방식입니다.",
    explanation: "전자 배치는 원소의 주기성과 결합 성질을 이해하는 핵심입니다. 이 사이트의 기초 껍질 배열은 입문용이며, 정확한 전자 배치는 오비탈 표기와 예외까지 함께 보아야 합니다.",
    next: ["period", "group", "valence-electron"],
    tags: ["전자", "주기율표"]
  },
  {
    id: "period",
    term: "주기",
    en: "period",
    level: "기초",
    summary: "주기율표의 가로줄입니다.",
    explanation: "같은 주기의 원소는 바닥상태 전자 배치에서 가장 바깥 전자가 들어 있는 주된 에너지 준위가 같습니다. 왼쪽에서 오른쪽으로 갈수록 성질이 규칙적으로 변합니다.",
    next: ["group", "effective-nuclear-charge", "atomic-radius"],
    tags: ["주기율표", "핵심"]
  },
  {
    id: "group",
    term: "족",
    en: "group",
    level: "기초",
    summary: "주기율표의 세로줄입니다.",
    explanation: "같은 족 원소는 최외각 전자 배치의 특징이 비슷하여 화학적 성질에 공통점이 나타나는 경우가 많습니다. 다만 모든 성질이 완전히 같은 것은 아닙니다.",
    next: ["valence-electron", "atomic-radius", "ionization-energy"],
    tags: ["주기율표", "핵심"]
  },
  {
    id: "valence-electron",
    term: "최외각 전자",
    en: "valence electron",
    level: "기초",
    summary: "가장 바깥 에너지 준위에 있어 결합과 이온 형성에 크게 관여하는 전자입니다.",
    explanation: "주족 원소에서는 최외각 전자 수가 같은 족의 성질을 비교하는 유용한 단서입니다. 전이 원소에서는 d 오비탈 전자까지 고려해야 하므로 더 조심스럽게 해석합니다.",
    next: ["electron-configuration", "ion", "group"],
    tags: ["전자", "화학 결합"]
  },
  {
    id: "ion",
    term: "이온",
    en: "ion",
    level: "기초",
    summary: "전자 수가 양성자 수와 달라 전하를 띠는 원자 또는 원자단입니다.",
    explanation: "전자를 잃으면 양이온, 얻으면 음이온이 됩니다. 원자 번호는 이온이 되어도 변하지 않습니다.",
    next: ["atomic-number", "valence-electron", "ionization-energy"],
    tags: ["전자", "화학 결합"]
  },
  {
    id: "effective-nuclear-charge",
    term: "유효 핵전하",
    en: "effective nuclear charge",
    level: "심화",
    summary: "전자가 실제로 느끼는 핵의 양전하 효과입니다.",
    explanation: "안쪽 전자의 가림 효과 때문에 모든 핵전하를 그대로 느끼지는 않습니다. 같은 주기에서 일반적으로 유효 핵전하가 커지면 전자가 더 강하게 끌립니다.",
    next: ["atomic-radius", "ionization-energy", "electronegativity"],
    tags: ["주기성", "심화"]
  },
  {
    id: "atomic-radius",
    term: "원자 반지름",
    en: "atomic radius",
    level: "핵심",
    summary: "원자의 크기를 비교하기 위해 정의한 반지름입니다.",
    explanation: "원자에 딱 잘라진 경계가 있는 것은 아니어서 결합 방식에 따라 여러 정의가 있습니다. 비교할 때는 같은 주기에서 대체로 감소하고, 같은 족 아래로 갈수록 대체로 증가하는 경향을 먼저 봅니다.",
    next: ["effective-nuclear-charge", "ionization-energy"],
    tags: ["주기성", "비교"]
  },
  {
    id: "ionic-radius",
    term: "이온 반지름",
    en: "ionic radius",
    level: "심화",
    summary: "이온의 크기를 정해진 구조와 조건에서 비교한 반지름입니다.",
    explanation: "이온 반지름은 이온 전하와 배위수, 결정 구조에 따라 달라질 수 있습니다. 같은 원소라도 양이온과 음이온의 반지름은 중성 원자 반지름과 같지 않으므로, 같은 정의와 조건의 값끼리 비교해야 합니다.",
    next: ["atomic-radius", "ion", "cation", "anion"],
    tags: ["주기성", "이온", "비교"]
  },
  {
    id: "ionization-energy",
    term: "이온화 에너지",
    en: "ionization energy",
    level: "핵심",
    summary: "기체 상태의 원자에서 전자 1개를 떼어 내는 데 필요한 에너지입니다.",
    explanation: "같은 주기에서 일반적으로 오른쪽으로 갈수록 커지고, 같은 족 아래로 갈수록 작아지는 경향이 있습니다. 전자 배치 때문에 예외가 있으므로 ‘항상’이라는 표현은 피해야 합니다.",
    next: ["effective-nuclear-charge", "electron-configuration", "atomic-radius"],
    tags: ["주기성", "에너지"]
  },
  {
    id: "electronegativity",
    term: "전기 음성도",
    en: "electronegativity",
    level: "핵심",
    summary: "화학 결합에서 공유 전자쌍을 끌어당기는 상대적 경향입니다.",
    explanation: "전기 음성도는 고립 원자의 절대 성질이 아니라 결합 상황을 설명하기 위한 척도입니다. 일반적인 폴링 척도에서는 플루오린이 가장 큽니다.",
    next: ["effective-nuclear-charge", "chemical-bond"],
    tags: ["주기성", "화학 결합"]
  },
  {
    id: "chemical-bond",
    term: "화학 결합",
    en: "chemical bond",
    level: "기초",
    summary: "원자들이 더 안정한 상태를 이루며 서로 연결되는 상호 작용입니다.",
    explanation: "이온 결합, 공유 결합, 금속 결합 등은 전자의 이동 또는 공유와 관련됩니다. 원소 위치와 전자 배치를 먼저 이해하면 결합 단원을 더 수월하게 볼 수 있습니다.",
    next: ["valence-electron", "ion", "electronegativity"],
    tags: ["화학 결합"]
  }
];

window.GLOSSARY_EXPANDED = Object.freeze({
  atom: { title: "원자", paragraphs: ["원자는 원소의 화학적 성질을 나타내는 기본 입자다. 원자핵에는 양성자와 중성자가 있고, 전자는 원자핵 주위의 에너지 준위와 오비탈에 분포한다.", "원자 번호는 양성자 수를 뜻한다. 전기적으로 중성인 원자에서는 양성자 수와 전자 수가 같지만, 전자를 잃거나 얻어 이온이 되면 전자 수는 달라진다."], points: ["양성자 수가 원소의 종류를 정한다.", "중성자 수가 바뀌면 동위 원소가 된다.", "전자 수가 바뀌면 이온이 된다."] },
  element: { title: "원소", paragraphs: ["원소는 원자 번호가 같은 원자들을 구별하는 기준이다. 예를 들어 원자핵에 양성자가 8개 있으면 모두 산소 원소다.", "원소의 종류는 양성자 수가 정하므로, 화학 반응에서 전자를 주고받아 이온이 되어도 원소 자체는 바뀌지 않는다. 원소가 바뀌려면 원자핵의 변화가 필요하다."], points: ["원소 기호는 원소를 짧게 나타내는 국제 표기다.", "주기율표는 원자 번호가 증가하는 순서로 배열한다."] },
  "atomic-number": { title: "원자 번호", paragraphs: ["원자 번호는 원자핵 속 양성자 수다. 원자 번호가 같으면 같은 원소이고, 다르면 다른 원소다.", "중성 원자에서는 전자 수가 원자 번호와 같지만, 이온에서는 같지 않을 수 있다. 따라서 ‘원자 번호는 전자 수’라는 문장은 중성 원자라는 조건이 있을 때만 맞다."], points: ["H의 원자 번호는 1, O는 8, Na는 11이다.", "원자 번호는 질량수와 다르다."] },
  isotope: { title: "동위 원소", paragraphs: ["동위 원소는 양성자 수가 같고 중성자 수가 다른 같은 원소의 원자다. 양성자 수가 같으므로 원자 번호와 원소 이름은 같다.", "중성자 수가 달라지면 질량수가 달라진다. 자연계에는 여러 동위 원소가 섞여 있어, 주기율표의 상대 원자량이 정수가 아닌 경우가 많다."], points: ["원자 번호 = 양성자 수", "질량수 = 양성자 수 + 중성자 수"] },
  "mass-number": { title: "질량수", paragraphs: ["질량수는 특정 원자 하나에 들어 있는 양성자 수와 중성자 수의 합이다. 그래서 항상 정수로 나타낸다.", "질량수는 동위 원소 하나의 값이고, 주기율표에 있는 상대 원자량과 같은 말이 아니다. 탄소-12의 ‘12’는 질량수다."], points: ["전자 질량은 매우 작아 질량수 계산에 넣지 않는다.", "같은 원소의 동위 원소는 질량수가 다를 수 있다."] },
  "relative-atomic-mass": { title: "상대 원자량", paragraphs: ["상대 원자량은 자연계에 존재하는 동위 원소들의 질량과 존재비를 반영한 상대적 평균값이다. 따라서 보통 소수로 표시된다.", "원소에 따라 자연 시료의 동위 원소 조성이 달라질 수 있다. 표준 원자량이 없는 원소에 붙는 대괄호 숫자는 원자량이 아니라, IUPAC 표에서 가장 긴 반감기가 확인된 핵종의 질량수다."], points: ["질량수는 정수, 상대 원자량은 평균값이다.", "계산에서는 문제에서 준 원자량을 우선한다."] },
  "electron-configuration": { title: "전자 배치", paragraphs: ["전자 배치는 전자가 원자 안에서 에너지 준위와 오비탈에 배열된 모습을 말한다. 주기율표의 주기와 족, 결합 성질을 이해하는 중요한 단서다.", "원소 카드의 ‘바닥상태 전자 배치’는 NIST 원자 스펙트럼 데이터베이스의 중성 원자 바닥상태 표기다. [Ne]처럼 대괄호 안의 기호는 앞선 비활성 기체의 전자 배치를 줄여 쓴 것이다. 21번 이후에는 d 오비탈이 관여하며 크로뮴·구리처럼 단순 규칙의 예외도 있으므로, 이 표기를 단순 계산으로 만들지 않았다."], points: ["Na: [Ne] 3s¹", "Cl: [Ne] 3s² 3p⁵", "Ar: [Ne] 3s² 3p⁶"] },
  period: { title: "주기", paragraphs: ["주기는 주기율표의 가로줄이다. 같은 주기 원소는 바닥상태 전자 배치에서 가장 바깥 전자가 들어 있는 주된 에너지 준위가 같다.", "왼쪽에서 오른쪽으로 원자 번호가 하나씩 늘어나며, 유효 핵전하와 전자 배치 변화에 따라 원자 크기·이온화 에너지 같은 성질에 일정한 경향이 나타난다."], points: ["2주기: Li부터 Ne", "3주기: Na부터 Ar"] },
  group: { title: "족", paragraphs: ["족은 주기율표의 세로줄이다. 주족 원소에서는 최외각 전자 배치가 비슷하여 같은 족 원소가 유사한 화학적 성질을 보이는 경향이 있다.", "다만 같은 족 원소가 모든 성질에서 같다는 뜻은 아니다. 원자 크기와 반응성은 아래로 갈수록 달라질 수 있고, d-블록 원소에는 간단한 주족 규칙을 그대로 적용할 수 없다."], points: ["1족 금속: 보통 +1 이온", "17족 할로젠: 보통 −1 이온", "18족: 반응성이 매우 낮은 경향"] },
  "valence-electron": { title: "최외각 전자", paragraphs: ["최외각 전자는 가장 바깥 에너지 준위에 있는 전자다. 주족 원소에서 최외각 전자 수는 이온 형성과 공유 결합의 수를 이해하는 단서가 된다.", "주족 원소의 족 번호와 최외각 전자 수를 연결하는 설명은 편리하지만, d-블록 원소에는 그대로 적용되지 않는다. 이 원소들은 d 오비탈 전자도 결합과 이온 형성에 관여할 수 있다."], points: ["Na의 최외각 전자: 1개", "O의 최외각 전자: 6개", "Cl의 최외각 전자: 7개"] },
  ion: { title: "이온", paragraphs: ["이온은 전자 수가 양성자 수와 달라 전하를 띠는 입자다. 전자를 잃으면 양전하를 띠는 양이온, 전자를 얻으면 음전하를 띠는 음이온이 된다.", "이온이 되어도 원자핵의 양성자 수는 변하지 않는다. 예를 들어 Na는 Na⁺가 되어도 원자 번호 11인 나트륨 원소다."], points: ["Na → Na⁺ + e⁻", "Cl + e⁻ → Cl⁻", "이온 전하는 양성자 수와 전자 수의 차이에서 생긴다."] },
  "effective-nuclear-charge": { title: "유효 핵전하", paragraphs: ["유효 핵전하는 한 전자가 실제로 느끼는 원자핵의 양전하 효과다. 안쪽 전자가 바깥 전자와 원자핵 사이에서 일부를 가려 주기 때문에, 핵의 전체 양전하와 같지 않다.", "같은 주기에서 오른쪽으로 갈수록 양성자 수가 늘어나고 가림 효과의 변화는 비교적 작아, 바깥 전자가 느끼는 인력이 대체로 커진다. 다만 어느 전자를 대상으로 하는지와 어떤 계산 모형을 쓰는지에 따라 값이 달라진다. 그래서 이 사이트는 유효 핵전하를 원소당 하나의 확정 숫자로 표시하지 않고 경향으로만 보여 준다."], points: ["유효 핵전하 증가는 원자 반지름 감소 경향과 연결된다.", "전자 배치와 차폐 효과에 따른 예외를 함께 고려해야 한다."] },
  "atomic-radius": { title: "원자 반지름", paragraphs: ["원자에는 단단한 표면이 없기 때문에 원자 반지름은 측정 정의에 따라 달라질 수 있다. 공유 결합 반지름, 금속 반지름, 반데르발스 반지름은 같은 값이 아니다.", "비교에서는 같은 주기에서 대체로 작아지고, 같은 족 아래로 갈수록 대체로 커지는 경향을 본다. 이는 유효 핵전하와 전자껍질 수의 변화와 관련된다. 이 사이트는 서로 다른 정의의 수치를 섞어 오해를 만들지 않기 위해 단일 ‘원자 크기’ 값을 싣지 않는다."], points: ["수치를 비교할 때는 같은 정의·같은 단위의 값을 사용한다.", "‘대체로’라는 조건이 중요하다."] },
  "ionization-energy": { title: "이온화 에너지", paragraphs: ["제1 이온화 에너지는 기체 상태의 중성 원자에서 전자 1개를 떼어 내는 데 필요한 에너지다. ‘제1’이라는 말은 가장 먼저 떼어 내는 전자에 대한 값이라는 뜻이다.", "원소 카드의 eV 값은 NIST 원자 스펙트럼 데이터베이스가 제시한 중성 원자 바닥상태의 제1 이온화 에너지다. 같은 주기에서는 일반적으로 오른쪽으로 갈수록 커지고, 같은 족 아래로 갈수록 작아지는 경향이 있다. 전자 배치 때문에 일부 예외가 있으므로 방향만 기계적으로 적용하면 안 된다. 대괄호 값은 보간·외삽 또는 반경험적 추정, 소괄호 값은 이론값임을 NIST가 함께 표시한다."], points: ["이온화 에너지가 클수록 전자를 떼기 어렵다.", "값을 말할 때는 기체 상태·제1 이온화 에너지인지 확인한다.", "대괄호·소괄호 표기는 수치의 성격을 함께 알려 준다."] },
  electronegativity: { title: "전기 음성도", paragraphs: ["전기 음성도는 공유 결합에서 원자가 공유 전자 밀도를 끌어당기는 상대적 경향이다. 고립된 원자 하나에만 붙는 절대적인 힘이라고 보기는 어렵다.", "폴링 척도에서는 플루오린의 전기 음성도가 가장 크다. 두 원소의 전기 음성도 차이는 결합의 극성을 생각할 때 중요한 단서가 된다."], points: ["전기 음성도와 이온화 에너지는 같은 뜻이 아니다.", "금속·비금속 사이의 차이를 이해할 때 자주 사용한다."] },
  "chemical-bond": { title: "화학 결합", paragraphs: ["화학 결합은 원자들이 전자를 주고받거나 함께 사용하면서 더 안정한 상태를 이루는 상호 작용이다. 이온 결합, 공유 결합, 금속 결합은 전자의 관여 방식이 다르다.", "이온 결합은 양이온과 음이온의 정전기적 인력으로 설명한다. 공유 결합은 원자들이 전자쌍을 함께 쓰는 결합이며, 금속 결합은 금속 원자들의 전자가 넓게 퍼져 있는 모형으로 설명한다."], points: ["NaCl: Na⁺와 Cl⁻의 이온 결합", "H₂O: 공유 결합", "금속 고체: 금속 결합 모형"] }
});

/* Expanded index: grouped so the glossary can stay compact without losing range. */
window.GLOSSARY.push(
  { id: "proton", term: "양성자", en: "proton", level: "기초", summary: "원자핵에 있으며 +1의 전하를 띠는 입자입니다.", explanation: "양성자 수가 원자 번호이며 원소의 종류를 정합니다. 중성 원자에서 전자 수와 같지만, 이온에서는 전자 수가 달라질 수 있습니다.", next: ["atom", "atomic-number", "neutron"], tags: ["원자 구조", "입자"] },
  { id: "neutron", term: "중성자", en: "neutron", level: "기초", summary: "원자핵에 있으며 전하를 띠지 않는 입자입니다.", explanation: "중성자 수가 달라지면 같은 원소 안에서도 동위 원소가 됩니다. 질량수는 양성자 수와 중성자 수의 합입니다.", next: ["atom", "isotope", "mass-number"], tags: ["원자 구조", "입자"] },
  { id: "electron", term: "전자", en: "electron", level: "기초", summary: "원자핵 주위에 분포하며 −1의 전하를 띠는 입자입니다.", explanation: "전자 수의 변화는 이온 형성과 연결되고, 전자 배치는 원소의 결합 성질을 설명하는 중요한 단서입니다.", next: ["electron-configuration", "ion", "chemical-bond"], tags: ["원자 구조", "전자"] },
  { id: "nucleus", term: "원자핵", en: "atomic nucleus", level: "기초", summary: "양성자와 중성자가 모여 있는 원자 중심부입니다.", explanation: "원자 질량의 대부분은 원자핵에 집중되어 있습니다. 원자핵 속 양성자 수가 원소를 결정합니다.", next: ["proton", "neutron", "atomic-number"], tags: ["원자 구조"] },
  { id: "electron-shell", term: "전자껍질", en: "electron shell", level: "기초", summary: "전자를 에너지 준위별로 단순화해 나타내는 모형입니다.", explanation: "처음에는 전자를 전자껍질에 나누어 배치하는 방식으로 주기와 최외각 전자를 이해할 수 있습니다. 심화에서는 오비탈 모형을 사용합니다.", next: ["electron", "electron-configuration", "valence-electron"], tags: ["전자", "전자 배치"] },
  { id: "orbital", term: "오비탈", en: "orbital", level: "심화", summary: "원자 안에서 전자를 발견할 가능성을 나타내는 양자역학적 상태입니다.", explanation: "오비탈은 전자가 도는 정해진 궤도가 아닙니다. s·p·d·f 같은 오비탈에는 정해진 수의 전자가 들어갈 수 있으며, 전자 배치의 상자 도식은 이 점유를 단순화해 나타냅니다.", next: ["electron-configuration", "electron-shell", "valence-electron"], tags: ["전자", "전자 배치", "심화"] },
  { id: "molecule", term: "분자", en: "molecule", level: "기초", summary: "원자들이 공유 결합으로 연결된 독립적인 입자입니다.", explanation: "H₂, O₂, H₂O처럼 원자들이 전자쌍을 공유해 하나의 입자를 이룰 수 있습니다. 이온 결정처럼 분자로 나누기 어려운 물질도 있습니다.", next: ["chemical-bond", "covalent-bond", "compound"], tags: ["화학 결합"] },
  { id: "compound", term: "화합물", en: "compound", level: "기초", summary: "둘 이상의 원소가 일정한 비율로 결합한 순물질입니다.", explanation: "물 H₂O와 염화 나트륨 NaCl은 화합물입니다. 공기처럼 여러 물질이 섞인 혼합물과는 구별합니다.", next: ["element", "molecule", "chemical-bond"], tags: ["물질"] },
  { id: "cation", term: "양이온", en: "cation", level: "기초", summary: "전자를 잃어 양전하를 띠는 이온입니다.", explanation: "금속 원소는 전자를 잃어 양이온이 되는 경우가 많습니다. Na⁺, Mg²⁺, Ca²⁺가 대표적인 예입니다.", next: ["ion", "anion", "ionic-bond"], tags: ["이온", "화학 결합"] },
  { id: "anion", term: "음이온", en: "anion", level: "기초", summary: "전자를 얻어 음전하를 띠는 이온입니다.", explanation: "비금속 원소는 전자를 얻어 음이온이 되는 경우가 많습니다. Cl⁻, O²⁻가 대표적인 예입니다.", next: ["ion", "cation", "ionic-bond"], tags: ["이온", "화학 결합"] },
  { id: "ionic-bond", term: "이온 결합", en: "ionic bond", level: "기초", summary: "양이온과 음이온 사이의 정전기적 인력입니다.", explanation: "전자 이동으로 생성된 양이온과 음이온이 서로 끌어당겨 배열을 이룹니다. NaCl은 Na⁺와 Cl⁻의 이온 결합으로 설명합니다.", next: ["ion", "cation", "anion"], tags: ["화학 결합"] },
  { id: "covalent-bond", term: "공유 결합", en: "covalent bond", level: "기초", summary: "원자들이 전자쌍을 함께 사용하며 만드는 결합입니다.", explanation: "비금속 원소 사이에서 흔히 나타납니다. 공유하는 전자쌍의 수에 따라 단일·이중·삼중 결합으로 구분할 수 있습니다.", next: ["chemical-bond", "molecule", "electronegativity"], tags: ["화학 결합"] },
  { id: "metallic-bond", term: "금속 결합", en: "metallic bond", level: "기초", summary: "금속 원자 사이에서 전자가 넓게 퍼져 있는 것으로 설명하는 결합 모형입니다.", explanation: "금속의 전기 전도성, 광택, 연성과 같은 성질을 설명할 때 사용합니다. 개별 분자가 아니라 금속 격자 전체의 상호 작용으로 봅니다.", next: ["chemical-bond", "metal"], tags: ["화학 결합", "금속"] },
  { id: "oxidation-number", term: "산화수", en: "oxidation number", level: "심화", summary: "화합물에서 전자가 이동했다고 가정해 원자에 배정하는 형식 전하입니다.", explanation: "산화수는 실제 이온 전하와 항상 같은 것은 아닙니다. 산화·환원 반응을 정리하고 화합물의 전자 이동을 추적하는 데 사용합니다.", next: ["oxidation", "reduction", "ion"], tags: ["산화 환원", "심화"] },
  { id: "oxidation", term: "산화", en: "oxidation", level: "심화", summary: "전자를 잃거나 산화수가 증가하는 변화입니다.", explanation: "산화와 환원은 항상 함께 일어납니다. 전자를 잃은 물질은 산화되고, 그 전자를 받은 물질은 환원됩니다.", next: ["reduction", "oxidation-number", "electron"], tags: ["산화 환원"] },
  { id: "reduction", term: "환원", en: "reduction", level: "심화", summary: "전자를 얻거나 산화수가 감소하는 변화입니다.", explanation: "산화와 반대되는 변화이며, 반응식에서는 전자의 이동 또는 산화수 변화를 기준으로 판단합니다.", next: ["oxidation", "oxidation-number", "electron"], tags: ["산화 환원"] },
  { id: "shielding", term: "차폐 효과", en: "shielding effect", level: "심화", summary: "안쪽 전자가 바깥 전자와 원자핵 사이에서 인력을 줄여 주는 효과입니다.", explanation: "차폐 효과 때문에 바깥 전자가 핵의 전체 양전하를 그대로 느끼지 않습니다. 유효 핵전하와 원자 크기 경향을 설명할 때 필요합니다.", next: ["effective-nuclear-charge", "electron-shell", "atomic-radius"], tags: ["주기성", "심화"] },
  { id: "periodicity", term: "원소의 주기성", en: "periodicity", level: "핵심", summary: "원자 번호가 증가할 때 성질이 반복적으로 변하는 경향입니다.", explanation: "전자 배치가 일정한 방식으로 반복되기 때문에 주기율표에서 원자 크기, 이온화 에너지, 결합 성질 등의 규칙적인 변화가 나타납니다.", next: ["period", "group", "effective-nuclear-charge"], tags: ["주기율표", "주기성"] },
  { id: "metal", term: "금속", en: "metal", level: "기초", summary: "광택·전기 전도성·연성과 같은 성질을 보이는 원소의 큰 분류입니다.", explanation: "주기율표의 왼쪽과 가운데에 많이 분포합니다. 금속 원소는 양이온을 만드는 경향이 있지만, 실제 성질과 이온 전하는 원소마다 다릅니다.", next: ["metallic-bond", "cation", "nonmetal-concept"], tags: ["원소 분류"] },
  { id: "nonmetal-concept", term: "비금속", en: "nonmetal", level: "기초", summary: "금속과 다른 전자·결합 성질을 보이는 원소의 분류입니다.", explanation: "주기율표의 오른쪽 위에 많이 분포합니다. 비금속은 공유 결합을 만들거나 음이온이 되는 경우가 많지만, 모든 비금속이 같은 성질을 보이지는 않습니다.", next: ["covalent-bond", "anion", "metalloid"], tags: ["원소 분류"] },
  { id: "metalloid", term: "준금속", en: "metalloid", level: "기초", summary: "금속과 비금속 사이의 성질을 보이는 것으로 분류하는 원소입니다.", explanation: "붕소·규소·저마늄 등은 상황에 따라 금속과 비금속의 중간 성질을 보일 수 있습니다. 준금속의 정확한 목록은 분류 기준에 따라 조금 달라질 수 있습니다.", next: ["metal", "nonmetal-concept", "chemical-bond"], tags: ["원소 분류"] },
  { id: "melting-freezing-point", term: "녹는점·어는점", en: "melting point · freezing point", level: "기초", summary: "고체와 액체가 서로 바뀌는 온도입니다.", explanation: "순수한 물질은 같은 압력에서 녹는점과 어는점이 같은 온도입니다. 녹을 때는 고체에서 액체로, 얼 때는 액체에서 고체로 상태가 바뀝니다. 온도는 압력과 물질의 순도에 따라 달라질 수 있습니다.", next: ["boiling-point", "periodicity"], tags: ["물질의 상태", "온도"] },
  { id: "boiling-point", term: "끓는점", en: "boiling point", level: "기초", summary: "액체가 기체가 되는 변화가 물질 전체에서 일어나는 온도입니다.", explanation: "끓는점은 액체의 증기압이 바깥 압력과 같아질 때의 온도로 설명합니다. 따라서 압력이 바뀌면 끓는점도 바뀝니다. 원소 카드의 값은 PubChem 주기율표 데이터에 실린 켈빈(K) 값이며, 자료가 없는 원소에는 값을 만들지 않습니다.", next: ["melting-freezing-point", "periodicity"], tags: ["물질의 상태", "온도"] }
);
