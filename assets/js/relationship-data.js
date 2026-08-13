/*
 * Learning relationships for Wonso Map.
 *
 * The cards deliberately stay within introductory periodic-table learning:
 * 2022 revised Integrated Science 1 uses electron-shell models for major
 * elements, periodicity, same-group similarity, and ionic/covalent bonding.
 * They describe tendencies with their conditions; they are not experiment
 * instructions or a guarantee of an examination scope.
 */
(function () {
  "use strict";

  const reviewedAt = "2026-08-13";
  const periodicitySources = Object.freeze([
    "CURRICULUM-2022-10통과1-02-03",
    "IUPAC-2022",
    "NIST-ASD-5.12"
  ]);
  const bondingSources = Object.freeze([
    "CURRICULUM-2022-10통과1-02-04",
    "IUPAC-2022",
    "NIST-ASD-5.12"
  ]);

  window.WONSO_RELATIONSHIPS = Object.freeze([
    Object.freeze({
      id: "h-na",
      pair: ["H", "Na"],
      title: "수소와 나트륨: 같은 1족 위치, 다른 분류",
      same: [
        "둘 다 주기율표의 1족 위치에 있습니다.",
        "중성 원자에서 가장 바깥 전자껍질에 전자가 1개 있습니다."
      ],
      different: [
        "수소는 비금속이고, 나트륨은 알칼리 금속입니다.",
        "수소는 화합물에 따라 H⁺ 또는 H⁻로 나타날 수 있지만, 나트륨은 보통 Na⁺로 나타납니다.",
        "수소는 1s¹, 나트륨은 [Ne] 3s¹로 안쪽 전자껍질 수가 다릅니다."
      ],
      reason: [
        "1족 위치는 가장 바깥 전자 배치의 한 공통점을 보여 주지만, 원소 분류와 모든 성질이 같다는 뜻은 아닙니다.",
        "안쪽 전자껍질과 원자 크기, 결합 상대가 달라지므로 두 원소의 화학적 거동을 같은 규칙 하나로 단정할 수 없습니다."
      ],
      caution: "수소를 알칼리 금속으로 분류하거나, 1족 위치라는 이유만으로 나트륨과 같은 반응성을 보인다고 말하지 마세요.",
      concepts: ["group", "electron-shell", "valence-electron", "ion", "metal", "nonmetal-concept"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "li-na",
      pair: ["Li", "Na"],
      title: "리튬과 나트륨: 같은 족의 공통점과 크기 차이",
      same: [
        "둘 다 1족 알칼리 금속입니다.",
        "중성 원자에서 최외각 전자가 1개이며, 화합물에서 +1 이온이 되는 경향이 있습니다."
      ],
      different: [
        "리튬은 2주기, 나트륨은 3주기 원소입니다.",
        "나트륨은 리튬보다 전자껍질이 하나 더 많아, 가장 바깥 전자가 원자핵에서 더 멀리 있습니다."
      ],
      reason: [
        "같은 족에서는 주족 원소의 최외각 전자 배치가 비슷해 이온 전하와 결합 경향에 공통점이 나타납니다.",
        "아래로 갈수록 전자껍질 수가 늘어 원자 크기와 전자를 떼는 데 필요한 에너지에 차이가 생기는 경향이 있습니다."
      ],
      caution: "같은 족 원소라도 모든 성질이나 반응 속도가 같지는 않습니다. 여기서는 +1 이온 경향과 전자껍질 차이를 먼저 비교하세요.",
      concepts: ["group", "period", "electron-shell", "valence-electron", "cation", "ionization-energy"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "na-k",
      pair: ["Na", "K"],
      title: "나트륨과 칼륨: 아래로 갈수록 늘어나는 전자껍질",
      same: [
        "둘 다 1족 알칼리 금속입니다.",
        "최외각 전자가 1개이고, +1 이온이 되는 경향이 있습니다."
      ],
      different: [
        "나트륨의 전자껍질 배열은 2,8,1이고 칼륨은 2,8,8,1입니다.",
        "칼륨은 나트륨보다 한 주기 아래에 있어, 가장 바깥 전자가 더 바깥 전자껍질에 있습니다."
      ],
      reason: [
        "같은 족 아래로 갈수록 전자껍질 수가 늘어 가장 바깥 전자와 원자핵 사이의 거리가 커지는 경향이 있습니다.",
        "이 차이는 원자 반지름과 제1 이온화 에너지의 경향을 설명하는 한 단서가 됩니다."
      ],
      caution: "‘아래로 갈수록 항상 같은 방식으로 반응한다’고 외우지 마세요. 실제 반응은 물질의 상태와 결합 상대, 조건에 따라 달라집니다.",
      concepts: ["group", "period", "electron-shell", "atomic-radius", "ionization-energy", "cation"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "be-mg",
      pair: ["Be", "Mg"],
      title: "베릴륨과 마그네슘: 2족 규칙의 조건 보기",
      same: [
        "둘 다 2족 위치의 주족 금속입니다.",
        "중성 원자에서 최외각 전자가 2개이고, +2 이온 형태가 흔합니다."
      ],
      different: [
        "베릴륨은 2주기, 마그네슘은 3주기 원소입니다.",
        "베릴륨 이온은 매우 작아 일부 화합물에서 공유 결합 성격이 두드러질 수 있습니다."
      ],
      reason: [
        "같은 족이라는 사실은 최외각 전자 수와 대표 이온 전하를 비교하는 데 유용합니다.",
        "하지만 이온의 크기와 전하 밀도, 결합 상대에 따라 화합물의 결합 성격은 달라질 수 있습니다."
      ],
      caution: "2족 원소의 화합물을 모두 단순한 이온 결합이라고 분류하지 마세요. 여기서 +2는 대표 경향이지 모든 화합물의 완전한 설명은 아닙니다.",
      concepts: ["group", "electron-shell", "valence-electron", "cation", "ionic-bond", "covalent-bond"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "f-cl",
      pair: ["F", "Cl"],
      title: "플루오린과 염소: 할로젠의 공통점, 같은 화학은 아님",
      same: [
        "둘 다 17족 할로젠 원소입니다.",
        "주족 원소에서 최외각 전자 7개인 배열과 연결되며, 많은 염에서 −1 이온으로 나타납니다."
      ],
      different: [
        "플루오린은 2주기, 염소는 3주기 원소입니다.",
        "플루오린과 염소는 모두 비금속이지만, 만들 수 있는 화합물과 산화수의 범위가 같지 않습니다."
      ],
      reason: [
        "같은 족의 주족 원소는 바깥 전자 배치의 특징이 비슷하여 이온 형성에 공통 경향이 나타납니다.",
        "전자껍질 수와 원자 크기가 달라 결합과 산화·환원에서의 세부 거동은 원소별로 따로 살펴야 합니다."
      ],
      caution: "‘할로젠은 모두 완전히 같은 성질’ 또는 ‘언제나 −1 산화수’라고 일반화하지 마세요. −1은 주로 단원자 이온과 많은 화합물에서의 대표 경향입니다.",
      concepts: ["group", "electron-shell", "valence-electron", "anion", "ion", "oxidation-number"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "o-s",
      pair: ["O", "S"],
      title: "산소와 황: 16족의 유사성과 산화수 예외",
      same: [
        "둘 다 16족 주족 원소입니다.",
        "중성 원자에서 최외각 전자 6개인 배열과 연결됩니다.",
        "금속과의 일부 화합물에서는 각각 O²⁻, S²⁻로 해석할 수 있습니다."
      ],
      different: [
        "산소는 2주기, 황은 3주기 원소입니다.",
        "산소와 황은 가능한 화합물의 구조와 산화수가 서로 다를 수 있습니다."
      ],
      reason: [
        "같은 족의 바깥 전자 배치는 이온과 결합 경향을 비교하는 출발점입니다.",
        "그러나 산화수는 화합물 속 전자 배정을 위한 형식적 값이므로, 원소 하나에 한 값만 고정할 수 없습니다."
      ],
      caution: "모든 산소 화합물을 O²⁻, 모든 황 화합물을 S²⁻로 보지 마세요. 화합물의 조성과 결합을 함께 확인해야 합니다.",
      concepts: ["group", "valence-electron", "anion", "chemical-bond", "oxidation-number", "period"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "c-si",
      pair: ["C", "Si"],
      title: "탄소와 규소: 같은 14족, 다른 구조",
      same: [
        "둘 다 14족 주족 원소입니다.",
        "중성 원자에서 최외각 전자 4개인 배열과 연결되고, 공유 결합을 이루는 예가 많습니다."
      ],
      different: [
        "탄소는 2주기의 비금속이고, 규소는 3주기의 준금속으로 분류합니다.",
        "탄소와 규소는 만들기 쉬운 결합 구조와 물질의 성질이 같지 않습니다."
      ],
      reason: [
        "같은 족은 바깥 전자 배치의 유사성을 보여 주어 결합을 비교하는 단서가 됩니다.",
        "원자 크기와 결합 길이, 결합 상대가 달라 실제 분자와 고체 구조는 매우 다르게 나타날 수 있습니다."
      ],
      caution: "‘같은 족이므로 같은 물질을 만든다’거나 ‘최외각 전자 4개면 언제나 네 개의 같은 결합을 만든다’고 단정하지 마세요.",
      concepts: ["group", "valence-electron", "covalent-bond", "metalloid", "nonmetal-concept", "chemical-bond"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "he-ne",
      pair: ["He", "Ne"],
      title: "헬륨과 네온: 18족의 예외를 함께 보기",
      same: [
        "둘 다 18족 비활성 기체입니다.",
        "일반적인 조건에서 반응성이 매우 낮은 편입니다."
      ],
      different: [
        "헬륨은 첫 전자껍질에 전자 2개가 채워진 1주기 원소입니다.",
        "네온은 최외각 전자 8개가 채워진 2주기 원소입니다."
      ],
      reason: [
        "첫 전자껍질은 전자 2개로, 그 다음 전자껍질의 바깥 부분은 8개로 채워진 배열과 연결됩니다.",
        "18족의 낮은 반응성은 전자 배치와 관련한 경향이며, ‘비활성’이라는 이름이 절대적인 무반응을 뜻하지는 않습니다."
      ],
      caution: "비활성 기체의 최외각 전자가 모두 8개라고 말하면 헬륨이라는 중요한 예외를 놓치게 됩니다.",
      concepts: ["group", "period", "electron-shell", "valence-electron", "electron-configuration"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "na-cl",
      pair: ["Na", "Cl"],
      title: "나트륨과 염소: 이온 결합은 전하 균형으로 읽기",
      same: [
        "둘 다 3주기 원소여서 전자껍질 모형에서는 같은 수의 전자껍질을 가집니다.",
        "둘 다 화합물에서 이온으로 나타날 수 있습니다."
      ],
      different: [
        "나트륨은 1족 금속으로 Na⁺가 되는 경향이 있고, 염소는 17족 비금속으로 Cl⁻가 되는 경향이 있습니다.",
        "나트륨의 최외각 전자는 1개, 염소의 최외각 전자는 7개입니다."
      ],
      reason: [
        "Na⁺와 Cl⁻는 전하의 크기가 같고 부호가 반대여서 1:1 비율의 NaCl 조성이 전기적으로 중성이 됩니다.",
        "고체 염화 나트륨은 독립된 NaCl 분자보다 이온들이 반복 배열한 이온 결정으로 설명합니다."
      ],
      caution: "‘금속과 비금속이면 언제나 1:1 이온 결합’은 틀립니다. 이 비율은 이온 전하와 물질의 조성으로 판단해야 합니다.",
      concepts: ["period", "valence-electron", "cation", "anion", "ionic-bond", "compound"],
      reviewedAt,
      sourceKeys: bondingSources
    }),
    Object.freeze({
      id: "ne-ar",
      pair: ["Ne", "Ar"],
      title: "네온과 아르곤: 같은 18족, 다른 전자껍질 수",
      same: [
        "둘 다 18족 비활성 기체입니다.",
        "일반적인 조건에서 반응성이 매우 낮은 편이며, 안정한 단원자 이온을 보통 만들지 않습니다."
      ],
      different: [
        "네온은 2주기, 아르곤은 3주기 원소입니다.",
        "네온의 전자껍질 배열은 2,8이고 아르곤은 2,8,8입니다."
      ],
      reason: [
        "같은 족의 주족 원소는 바깥 전자 배치의 특징이 비슷한 경향을 보입니다.",
        "아르곤은 네온보다 전자껍질이 하나 더 많으므로, 같은 족이라는 사실만으로 크기나 모든 물리적 성질이 같다고 할 수는 없습니다."
      ],
      caution: "18족 원소의 반응성이 낮다는 말은 절대적으로 반응하지 않는다는 뜻이 아닙니다. 헬륨은 최외각 전자 2개라는 별도 예외도 함께 확인하세요.",
      concepts: ["group", "period", "electron-shell", "valence-electron", "electron-configuration"],
      reviewedAt,
      sourceKeys: periodicitySources
    }),
    Object.freeze({
      id: "mg-o",
      pair: ["Mg", "O"],
      title: "마그네슘과 산소: MgO의 전하 균형",
      same: [
        "둘 다 화합물에서 이온으로 나타나는 대표적인 예가 있습니다.",
        "중성 원자 상태의 전자 배치는 결합과 이온 형성을 설명하는 출발점이 됩니다."
      ],
      different: [
        "마그네슘은 2족 금속으로 Mg²⁺가 되는 경향이 있고, 산소는 16족 비금속으로 O²⁻가 되는 경우가 많습니다.",
        "마그네슘의 최외각 전자는 2개, 산소의 최외각 전자는 6개입니다."
      ],
      reason: [
        "Mg²⁺ 하나와 O²⁻ 하나는 전하의 크기가 같고 부호가 반대여서 MgO 조성이 전기적으로 중성이 됩니다.",
        "MgO는 양이온과 음이온 사이의 정전기적 인력으로 이루어진 이온 결합 화합물의 예입니다."
      ],
      caution: "산소가 들어간 모든 물질을 O²⁻로 처리하거나, 이온 전하를 원소 기호의 아래 첨자와 혼동하지 마세요. 여기서는 MgO라는 특정 화합물을 말합니다.",
      concepts: ["valence-electron", "cation", "anion", "ion", "ionic-bond", "compound"],
      reviewedAt,
      sourceKeys: bondingSources
    }),
    Object.freeze({
      id: "na-mg",
      pair: ["Na", "Mg"],
      title: "나트륨과 마그네슘: 같은 3주기에서 한 칸 이동",
      same: [
        "둘 다 3주기 금속 원소입니다.",
        "전자껍질 모형에서 둘 다 2,8 뒤에 최외각 전자가 배치됩니다."
      ],
      different: [
        "나트륨은 원자 번호 11, 최외각 전자 1개이며 Na⁺가 되는 경향이 있습니다.",
        "마그네슘은 원자 번호 12, 최외각 전자 2개이며 Mg²⁺가 되는 경향이 있습니다."
      ],
      reason: [
        "같은 주기에서 오른쪽으로 한 칸 이동하면 원자 번호가 1 증가하고, 주족 원소에서는 최외각 전자 수의 변화가 결합과 대표 이온 전하 비교에 단서가 됩니다.",
        "같은 주기의 성질 변화는 원자 번호와 전자 배치의 변화에 따른 경향으로 읽어야 합니다."
      ],
      caution: "같은 주기라고 해서 모든 성질이 일정한 간격으로 변하거나, 족 번호 규칙을 d-블록 원소까지 똑같이 적용할 수 있는 것은 아닙니다.",
      concepts: ["period", "atomic-number", "electron-shell", "valence-electron", "cation", "periodicity"],
      reviewedAt,
      sourceKeys: periodicitySources
    })
  ]);

  window.WONSO_CONFUSABLE_PAIRS = Object.freeze([
    Object.freeze({
      id: "atomic-number-mass-number",
      title: "원자 번호와 질량수",
      left: Object.freeze({ term: "원자 번호", definition: "원자핵 속 양성자 수입니다. 원소의 종류를 정합니다." }),
      right: Object.freeze({ term: "질량수", definition: "특정 원자의 양성자 수와 중성자 수의 합입니다." }),
      shared: "둘 다 원자핵과 관련된 정수이며, 원소 기호와 함께 쓰일 수 있습니다.",
      condition: "중성 원자에서만 전자 수가 원자 번호와 같습니다. 질량수는 같은 원소의 동위 원소마다 달라질 수 있습니다.",
      concepts: ["atomic-number", "mass-number", "proton", "neutron", "isotope"],
      reviewedAt
    }),
    Object.freeze({
      id: "relative-atomic-mass-representative-mass-number",
      title: "상대 원자량과 대표 질량수",
      left: Object.freeze({ term: "상대 원자량", definition: "자연계 동위 원소의 질량과 존재비를 반영한 상대적 평균값입니다." }),
      right: Object.freeze({ term: "대표 질량수", definition: "표준 원자량이 없는 원소에 대괄호로 보이는 질량수 표기입니다." }),
      shared: "둘 다 주기율표에서 원소 이름 근처에 보일 수 있고, 동위 원소 정보와 관련됩니다.",
      condition: "대괄호 값은 평균 원자량이 아닙니다. IUPAC 표에서는 자연 지상 시료에 특징적 동위 원소 존재비가 없는 원소에 대해, 확인된 반감기가 가장 긴 핵종의 질량수를 표시합니다.",
      concepts: ["relative-atomic-mass", "mass-number", "isotope"],
      reviewedAt
    }),
    Object.freeze({
      id: "period-group",
      title: "주기와 족",
      left: Object.freeze({ term: "주기", definition: "주기율표의 가로줄입니다." }),
      right: Object.freeze({ term: "족", definition: "주기율표의 세로줄입니다." }),
      shared: "둘 다 원소의 표 속 위치를 나타내는 좌표입니다.",
      condition: "주족 원소에서는 같은 족의 최외각 전자 배치가 비슷한 경향이 있지만, 수소와 d·f-블록 원소까지 한 규칙으로 단정하면 안 됩니다.",
      concepts: ["period", "group", "electron-shell", "valence-electron"],
      reviewedAt
    }),
    Object.freeze({
      id: "electron-shell-orbital",
      title: "전자껍질과 오비탈",
      left: Object.freeze({ term: "전자껍질", definition: "전자를 주된 에너지 준위별로 단순화해 나타내는 모형입니다." }),
      right: Object.freeze({ term: "오비탈", definition: "원자 안에서 전자를 발견할 가능성을 양자역학적으로 나타내는 공간적 상태입니다." }),
      shared: "둘 다 전자가 원자 안에 어떻게 배치되는지 설명하는 데 사용합니다.",
      condition: "전자껍질과 오비탈은 같은 말이 아닙니다. 입문에서는 1~20번 원소를 전자껍질 모형으로 읽고, 심화에서는 오비탈 표기와 예외를 함께 봅니다.",
      concepts: ["electron-shell", "orbital", "electron-configuration", "electron", "valence-electron"],
      reviewedAt
    }),
    Object.freeze({
      id: "ion-charge-oxidation-number",
      title: "이온 전하와 산화수",
      left: Object.freeze({ term: "이온 전하", definition: "이온 전체가 실제로 띠는 알짜 전하입니다." }),
      right: Object.freeze({ term: "산화수", definition: "화합물에서 전자를 가정하여 배정한 형식 전하입니다." }),
      shared: "단원자 이온에서는 이온 전하와 산화수가 같은 경우가 많습니다.",
      condition: "공유 결합 화합물이나 다원자 이온에서는 산화수와 실제 이온 전하를 같은 것으로 취급하지 마세요. 산화수는 정해진 규칙에 따라 따로 계산합니다.",
      concepts: ["ion", "cation", "anion", "oxidation-number", "oxidation", "reduction"],
      reviewedAt
    }),
    Object.freeze({
      id: "atomic-radius-ionic-radius",
      title: "원자 반지름과 이온 반지름",
      left: Object.freeze({ term: "원자 반지름", definition: "중성 원자의 크기를 정해진 측정 정의로 나타낸 값입니다." }),
      right: Object.freeze({ term: "이온 반지름", definition: "양이온 또는 음이온의 크기를 정해진 구조와 배위 조건에서 나타낸 값입니다." }),
      shared: "둘 다 입자의 크기를 비교하기 위한 반지름이며, 하나의 절대 경계선을 뜻하지는 않습니다.",
      condition: "반지름 수치는 정의와 결합·배위 조건에 따라 달라집니다. 같은 반지름 종류와 같은 조건의 값끼리만 비교하세요.",
      concepts: ["atomic-radius", "ionic-radius", "ion", "cation", "anion", "electron-shell"],
      reviewedAt
    })
  ]);
}());
