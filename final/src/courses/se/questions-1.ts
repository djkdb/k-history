import type { Question } from "@/lib/types";

/* req · model */
export const QUESTIONS_1: Question[] = [
  // re-definition
  { kind: "mc", id: "se-q-rd-1", concept: "re-definition", q: "요구공학(Requirement Engineering)의 정의로 가장 알맞은 것은?", options: ["코드를 테스트해 결함을 찾는 과정", "고객이 시스템에 바라는 서비스와 시스템이 운영·개발될 때의 제약을 정하는 과정", "시스템의 전체 구조를 설계하는 과정", "모델에서 코드를 자동 생성하는 과정"], answer: 1, explain: "== 정답: 서비스와 제약을 정하는 과정\n그 결과로 나온 서비스·제약의 설명이 시스템 요구사항이에요." },
  { kind: "mc", id: "se-q-rd-2", concept: "re-definition", q: "요구사항이 '입찰(bid)의 근거'로 쓰일 때 가져야 할 성질은?", options: ["상세하게 정의돼야 한다", "해석의 여지가 있어야 한다(open to interpretation)", "수학적으로 명세돼야 한다", "코드로 작성돼야 한다"], answer: 1, explain: "== 정답: 해석의 여지\n여러 업체가 서로 다른 방법으로 입찰할 수 있게. 계약 자체의 근거일 때는 상세해야 한다." },
  { kind: "ox", id: "se-q-rd-3", concept: "re-definition", q: "Davis에 따르면 발주 회사가 입찰용으로 쓴 추상적 문서만 요구사항 문서라 부르고, 계약 후 업체가 쓴 상세한 정의는 설계 문서라 부른다.", answer: false, explain: "== 정답: X\n둘 다 요구사항 문서라 부를 수 있다(Both of these documents may be called the requirements document)." },

  // user-system-req
  { kind: "mc", id: "se-q-us-1", concept: "user-system-req", q: "사용자 요구사항(user requirements)에 대한 설명으로 옳은 것은?", options: ["구현할 내용을 정한 구조화된 상세 문서다", "자연어와 다이어그램으로 서비스와 운영 제약을 쓴 것이며 고객을 위해 쓴다", "소프트웨어 개발자만 읽는다", "수학적 명세로만 쓴다"], answer: 1, explain: "== 정답: 둘째\n구조화된 상세 문서는 시스템 요구사항." },
  { kind: "mc", id: "se-q-us-2", concept: "user-system-req", q: "시스템 요구사항 명세의 독자가 아닌 것은?", options: ["시스템 최종 사용자", "고객 엔지니어", "소프트웨어 개발자", "계약자 관리자(contractor managers)"], answer: 3, explain: "== 정답: 계약자 관리자\n계약자 관리자와 고객 관리자는 사용자 요구사항만 읽는다." },
  { kind: "mc", id: "se-q-us-3", concept: "user-system-req", q: "사용자 요구사항만 읽고 시스템 요구사항은 읽지 않는 독자는?", options: ["시스템 아키텍트", "고객 엔지니어", "고객 관리자(client managers)", "시스템 최종 사용자"], answer: 2, explain: "== 정답: 고객 관리자\n아키텍트·고객 엔지니어·최종 사용자는 둘 다 읽는다." },
  { kind: "ox", id: "se-q-us-4", concept: "user-system-req", q: "사용자 요구사항은 무엇을 구현할지 정한 구조화된 상세 문서라서 계약의 일부가 된다.", answer: false, explain: "== 정답: X\n그건 **시스템** 요구사항. 사용자 요구사항은 고객을 위한 자연어 + 다이어그램 서술." },

  // stakeholders
  { kind: "mc", id: "se-q-sh-1", concept: "stakeholders", q: "강의에서 든 이해당사자 유형이 아닌 것은?", options: ["최종 사용자", "시스템 관리자", "시스템 소유자", "컴파일러"], answer: 3, explain: "== 정답: 컴파일러\n유형: 최종 사용자, 시스템 관리자, 시스템 소유자, 외부 이해당사자." },
  { kind: "ox", id: "se-q-sh-2", concept: "stakeholders", q: "Mentcare 시스템에서 환자는 시스템을 직접 사용하지 않으므로 이해당사자가 아니다.", answer: false, explain: "== 정답: X\n정보가 기록되는 환자도 영향을 받으니 이해당사자다." },
  { kind: "mc", id: "se-q-sh-3", concept: "stakeholders", q: "Mentcare에서 '시스템이 환자 진료의 윤리 지침을 지키는지 확인'하는 이해당사자는?", options: ["IT 직원", "의료 윤리 관리자", "의료 접수원", "의무 기록 직원"], answer: 1, explain: "== 정답: 의료 윤리 관리자 (medical ethics manager)" },

  // agile-req
  { kind: "mc", id: "se-q-ag-1", concept: "agile-req", q: "애자일 방식의 요구사항 처리가 문제가 되는 경우는?", options: ["작은 비즈니스 시스템", "출시 전 분석이 필요한 안전 필수 시스템이나 여러 팀이 개발하는 시스템", "요구사항이 자주 바뀌는 웹 서비스", "사용자 스토리를 쓰는 프로젝트"], answer: 1, explain: "== 정답: 둘째\n비즈니스 시스템에는 실용적이다." },
  { kind: "ox", id: "se-q-ag-2", concept: "agile-req", q: "대부분의 애자일 방법은 요구사항을 빠짐없이 상세하게 문서화하는 것을 가장 중요하게 본다.", answer: false, explain: "== 정답: X\n요구사항이 빨리 바뀌니 상세 문서는 시간 낭비로 보고, 점증적 RE와 사용자 스토리를 쓴다." },

  // functional-req
  { kind: "mc", id: "se-q-fr-1", concept: "functional-req", q: "기능 요구사항에 대한 설명으로 틀린 것은?", options: ["시스템이 제공할 서비스를 서술한다", "특정 입력에 어떻게 반응할지 기술한다", "시스템이 하지 말아야 할 것을 적을 수도 있다", "주로 시스템 전체에 적용되는 성능·신뢰성 제약이다"], answer: 3, explain: "== 정답: 넷째\n시스템 전체의 제약은 비기능 요구사항." },
  { kind: "mc", id: "se-q-fr-2", concept: "functional-req", q: "Mentcare 'search' 예시가 보여 주는 문제는?", options: ["요구사항의 부정확성(imprecision)", "요구사항의 실현성", "요구사항 추적성", "요구사항 우선순위"], answer: 0, explain: "== 정답: 부정확성\n사용자는 모든 클리닉에서, 개발자는 클리닉 하나 안에서 검색으로 해석." },
  { kind: "mc", id: "se-q-fr-3", concept: "functional-req", q: "'시스템 기능의 서술 사이에 충돌이나 모순이 없어야 한다'는 성질은?", options: ["완전성(complete)", "일관성(consistent)", "실현성(realism)", "추적성(traceability)"], answer: 1, explain: "== 정답: 일관성\n완전성 = 필요한 기능을 모두 포함." },
  { kind: "ox", id: "se-q-fr-4", concept: "functional-req", q: "실제로는 시스템과 환경이 복잡해 완전하고 일관된 요구사항 문서를 만드는 것이 불가능하다.", answer: true, explain: "== 정답: O" },

  // nonfunctional-req
  { kind: "ox", id: "se-q-nf-1", concept: "nonfunctional-req", q: "Non-functional requirements may be more critical than functional requirements.", answer: true, explain: "== 정답: O\n지키지 못하면 시스템이 쓸모없어질 수 있다." },
  { kind: "mc", id: "se-q-nf-2", concept: "nonfunctional-req", q: "비기능 요구사항의 특징으로 옳은 것은?", options: ["개별 기능에만 적용된다", "개별 컴포넌트보다 시스템 전체 아키텍처에 영향을 줄 수 있다", "기능 요구사항을 만들어 내지 않는다", "개발 프로세스를 제약할 수 없다"], answer: 1, explain: "== 정답: 둘째\n예: 성능을 위해 컴포넌트 간 통신 최소화. 보안 요구 하나가 여러 기능 요구사항을 만들기도 한다." },
  { kind: "mc", id: "se-q-nf-3", concept: "nonfunctional-req", q: "운영 도메인에서 오는 시스템 제약을 무엇이라 하는가?", options: ["기능 요구사항", "도메인 요구사항", "사용자 요구사항", "프로세스 요구사항"], answer: 1, explain: "== 정답: 도메인 요구사항 (domain requirements)" },
  { kind: "ox", id: "se-q-nf-4", concept: "nonfunctional-req", q: "특정 IDE나 프로그래밍 언어의 사용을 강제하는 요구사항은 비기능 요구사항에 포함될 수 없다.", answer: false, explain: "== 정답: X\n그런 **프로세스 요구사항**도 비기능 요구사항으로 명시될 수 있다." },

  // nfr-classification
  { kind: "mc", id: "se-q-nc-1", concept: "nfr-classification", q: "'Mentcare 사용자는 보건 당국 신분증으로 인증해야 한다'는 어떤 비기능 요구사항인가?", options: ["제품 요구사항", "조직 요구사항", "외부 요구사항", "기능 요구사항"], answer: 1, explain: "== 정답: 조직 요구사항\n조직의 정책·절차에서 나온 것." },
  { kind: "mc", id: "se-q-nc-2", concept: "nfr-classification", q: "'HStan-03-2006-priv에 정해진 환자 개인정보 보호 규정을 구현해야 한다'는?", options: ["제품 요구사항", "조직 요구사항", "외부 요구사항", "도메인 요구사항"], answer: 2, explain: "== 정답: 외부 요구사항\n시스템·개발 과정 밖(법·규정)에서 온 것." },
  { kind: "mc", id: "se-q-nc-3", concept: "nfr-classification", q: "'근무 시간 중 하루 다운타임은 5초를 넘지 않아야 한다'는?", options: ["제품 요구사항", "조직 요구사항", "외부 요구사항", "사용자 스토리"], answer: 0, explain: "== 정답: 제품 요구사항\n납품된 제품이 특정 방식으로 동작해야 함(가용성)." },
  { kind: "mc", id: "se-q-nc-4", concept: "nfr-classification", q: "비기능 요구사항 분류 트리에서 효율성(efficiency) 요구사항 아래에 있는 두 가지는?", options: ["성능과 공간", "보안과 안전", "규제와 윤리", "환경과 운영"], answer: 0, explain: "== 정답: 성능(performance)과 공간(space)\n제품 요구사항 → 효율성 → 성능·공간." },
  { kind: "mc", id: "se-q-nc-5", concept: "nfr-classification", q: "외부 요구사항에 속하지 않는 것은?", options: ["규제 요구사항", "윤리 요구사항", "법률 요구사항", "개발 요구사항"], answer: 3, explain: "== 정답: 개발 요구사항\n개발(development)·환경·운영은 조직 요구사항 아래." },

  // nfr-metrics
  { kind: "mc", id: "se-q-nm-1", concept: "nfr-metrics", q: "'의료진은 4시간 교육 뒤 모든 기능을 쓸 수 있어야 한다'는?", options: ["목표(goal)", "검증 가능한 비기능 요구사항", "기능 요구사항", "도메인 요구사항"], answer: 1, explain: "== 정답: 검증 가능한 비기능 요구사항\n객관적으로 시험할 수 있는 측정치가 있다. '쓰기 쉬워야 한다'는 목표." },
  { kind: "mc", id: "se-q-nm-2", concept: "nfr-metrics", q: "'평균 고장 시간(mean time to failure)'은 어떤 속성의 측정치인가?", options: ["속도", "크기", "신뢰성", "이식성"], answer: 2, explain: "== 정답: 신뢰성 (Reliability)" },
  { kind: "mc", id: "se-q-nm-3", concept: "nfr-metrics", q: "'고장 후 재시작 시간'은 어떤 속성의 측정치인가?", options: ["신뢰성", "견고성(Robustness)", "사용 편의성", "속도"], answer: 1, explain: "== 정답: 견고성\n견고성: 재시작 시간, 고장을 일으키는 이벤트 비율, 고장 시 데이터 손상 확률." },
  { kind: "mc", id: "se-q-nm-4", concept: "nfr-metrics", q: "'도움말 화면 수(number of help frames)'로 측정하는 속성은?", options: ["사용 편의성", "크기", "이식성", "속도"], answer: 0, explain: "== 정답: 사용 편의성 (교육 시간과 함께)" },
  { kind: "ox", id: "se-q-nm-5", concept: "nfr-metrics", q: "목표(goal)는 검증할 수 없으므로 개발자에게 아무 도움이 되지 않는다.", answer: false, explain: "== 정답: X\n목표는 사용자의 의도를 전해 주므로 개발자에게 도움이 된다." },

  // re-process
  { kind: "mc", id: "se-q-rp-1", concept: "re-process", q: "모든 RE 프로세스에 공통된 일반 활동이 아닌 것은?", options: ["요구사항 도출", "요구사항 분석", "요구사항 검증", "요구사항 컴파일"], answer: 3, explain: "== 정답: 컴파일\n네 가지: 도출, 분석, 검증, 관리." },
  { kind: "ox", id: "se-q-rp-2", concept: "re-process", q: "실제로 RE는 각 활동이 섞여 반복되는(iterative) 활동이다.", answer: true, explain: "== 정답: O\n그래서 나선형 관점으로 그린다." },

  // elicitation
  { kind: "mc", id: "se-q-el-1", concept: "elicitation", q: "요구사항 도출 단계의 순서로 옳은 것은?", options: ["발견 → 분류·구성 → 우선순위·협상 → 명세", "명세 → 발견 → 협상 → 분류", "분류 → 발견 → 명세 → 협상", "협상 → 발견 → 분류 → 명세"], answer: 0, explain: "== 정답: 발견 → 분류·구성 → 우선순위·협상 → 명세" },
  { kind: "mc", id: "se-q-el-2", concept: "elicitation", q: "요구사항 충돌을 해결하는 도출 단계는?", options: ["Requirements discovery", "Classification and organization", "Prioritisation and negotiation", "Specification"], answer: 2, explain: "== 정답: 우선순위와 협상" },
  { kind: "mc", id: "se-q-el-3", concept: "elicitation", q: "게임 셧다운제는 요구사항 도출의 어떤 문제의 예인가?", options: ["이해당사자가 원하는 것을 모른다", "조직·정치적 요인이 요구사항에 영향을 준다", "이해당사자가 자기 용어로 말한다", "요구사항이 분석 중에 바뀐다"], answer: 1, explain: "== 정답: 조직·정치적 요인" },
  { kind: "ox", id: "se-q-el-4", concept: "elicitation", q: "도메인 요구사항은 요구사항 발견 단계가 아니라 명세 단계에서만 찾는다.", answer: false, explain: "== 정답: X\n도메인 요구사항도 **발견(discovery)** 단계에서 찾는다." },

  // interview
  { kind: "mc", id: "se-q-iv-1", concept: "interview", q: "인터뷰가 특히 약한 부분은?", options: ["이해당사자가 하는 일을 전체적으로 이해하기", "도메인 요구사항 이해하기", "시스템과의 상호작용 파악하기", "개방형 질문하기"], answer: 1, explain: "== 정답: 도메인 요구사항\n전문 용어가 어렵고, 너무 익숙한 도메인 지식은 말로 꺼내지 않는다." },
  { kind: "mc", id: "se-q-iv-2", concept: "interview", q: "미리 정한 질문 목록에 기반한 인터뷰는?", options: ["Open interview", "Closed interview", "Ethnography", "Brainstorming"], answer: 1, explain: "== 정답: Closed interview\n실제로는 폐쇄형과 개방형을 섞는다." },
  { kind: "ox", id: "se-q-iv-3", concept: "interview", q: "효과적인 인터뷰를 위해서는 '무엇을 원하세요?'라고만 묻기보다 요구사항을 제안하며 이야기하게 하는 것이 좋다.", answer: true, explain: "== 정답: O\nspringboard question, 요구사항 제안, 프로토타입 함께 다루기." },

  // ethnography
  { kind: "ox", id: "se-q-et-1", concept: "ethnography", q: "Ethnography is effective for identifying new features that should be added to a system.", answer: false, explain: "== 정답: X\n기존 프로세스를 이해하는 데는 효과적이지만 새 기능은 찾지 못한다." },
  { kind: "mc", id: "se-q-et-2", concept: "ethnography", q: "Focused ethnography는 민족지학에 무엇을 결합한 것인가?", options: ["인터뷰", "프로토타이핑", "브레인스토밍", "형식 명세"], answer: 1, explain: "== 정답: 프로토타이핑\n프로토타입 개발에서 생긴 답 없는 질문이 관찰의 초점이 된다." },
  { kind: "mc", id: "se-q-et-3", concept: "ethnography", q: "민족지학이 '혁신에 취약하다'(예: 노키아와 애플)는 이유는?", options: ["관찰 시간이 짧아서", "이제는 의미 없는 역사적 이유가 있을 수 있는 기존 관행을 연구해서", "사용자에게 설명을 요구해서", "프로토타입이 없어서"], answer: 1, explain: "== 정답: 둘째" },
  { kind: "mc", id: "se-q-et-4", concept: "ethnography", q: "민족지학으로 찾을 수 있는 요구사항은?", options: ["프로세스 정의가 말하는 '해야 하는 방식'에서 나온 요구사항", "사람들이 실제로 일하는 방식에서 나온 요구사항", "아직 없는 혁신적 기능", "수학적 명세"], answer: 1, explain: "== 정답: 실제 일하는 방식에서 나온 요구사항\n다른 사람 활동에 대한 협력·인식에서 나온 요구사항도." },

  // stories-scenarios
  { kind: "mc", id: "se-q-ss-1", concept: "stories-scenarios", q: "시나리오에 포함해야 할 것이 아닌 것은?", options: ["시작 상황", "정상적인 사건 흐름", "잘못될 수 있는 것", "구현 언어와 클래스 이름"], answer: 3, explain: "== 정답: 구현 언어와 클래스 이름\n다섯 가지: 시작 상황, 정상 흐름, 잘못될 수 있는 것, 동시 활동, 끝 상태." },
  { kind: "ox", id: "se-q-ss-2", concept: "stories-scenarios", q: "시나리오는 사용자 스토리의 구조화된 형태다.", answer: true, explain: "== 정답: O\nA structured form of user story." },
  { kind: "mc", id: "se-q-ss-3", concept: "stories-scenarios", q: "iLearn 사진 업로드 시나리오에서 '같은 이름의 사진이 이미 있음'은 시나리오의 어느 부분인가?", options: ["Initial assumption", "Normal", "What can go wrong", "System state on completion"], answer: 2, explain: "== 정답: What can go wrong\n다시 올리기·이름 바꾸기·취소 중 선택." },
  { kind: "mc", id: "se-q-ss-4", concept: "stories-scenarios", q: "스토리와 시나리오가 요구사항 도출에 유용한 이유는?", options: ["형식적이라 모호함이 없어서", "실제 상황에 기반해 이해당사자가 공감하고 의견을 낼 수 있어서", "코드를 자동 생성해서", "비용이 들지 않아서"], answer: 1, explain: "== 정답: 둘째" },

  // other-elicitation
  { kind: "mc", id: "se-q-oe-1", concept: "other-elicitation", q: "JAD(Joint Application Development)는 어떤 기법과 관련 있는가?", options: ["민족지학", "브레인스토밍", "형식 명세", "회귀 테스팅"], answer: 1, explain: "== 정답: 브레인스토밍\n구성원이 즉흥적으로 낸 아이디어 목록으로 결론을 찾는 집단 창의 기법." },
  { kind: "mc", id: "se-q-oe-2", concept: "other-elicitation", q: "'문서 조사(research documents)'에서 살펴볼 대상이 아닌 것은?", options: ["비슷한 프로젝트", "영수증·주문서 같은 도메인 양식", "표준과 정부 규정", "테스트 커버리지 보고서"], answer: 3, explain: "== 정답: 테스트 커버리지 보고서" },

  // req-specification
  { kind: "mc", id: "se-q-rs-1", concept: "req-specification", q: "모호함은 줄일 수 있지만 대부분의 고객이 이해하지 못해 계약으로 받아들이기를 꺼리는 명세 방식은?", options: ["자연어", "구조화된 자연어", "그래픽 표기", "수학적 명세"], answer: 3, explain: "== 정답: 수학적 명세 (유한 상태 기계, 집합 등)" },
  { kind: "mc", id: "se-q-rs-2", concept: "req-specification", q: "UML 유스케이스·시퀀스 다이어그램을 쓰는 명세 방식은?", options: ["자연어", "그래픽 표기", "설계 기술 언어", "수학적 명세"], answer: 1, explain: "== 정답: 그래픽 표기 (텍스트 주석으로 보완)" },
  { kind: "mc", id: "se-q-rs-3", concept: "req-specification", q: "프로그래밍 언어 같지만 더 추상적인 언어로 운영 모델을 정의하며 지금은 드물게 쓰이는 방식은?", options: ["설계 기술 언어(design description languages)", "구조화된 자연어", "자연어", "그래픽 표기"], answer: 0, explain: "== 정답: 설계 기술 언어\n인터페이스 명세엔 유용할 수 있다." },
  { kind: "ox", id: "se-q-rs-4", concept: "req-specification", q: "요구사항은 계약의 일부가 될 수 있으므로 가능한 한 완전해야 한다.", answer: true, explain: "== 정답: O" },

  // req-and-design
  { kind: "mc", id: "se-q-rdz-1", concept: "req-and-design", q: "원칙적으로 요구사항과 설계의 역할 구분은?", options: ["요구사항 = how, 설계 = what", "요구사항 = what, 설계 = how", "둘 다 what", "둘 다 how"], answer: 1, explain: "== 정답: 요구사항 = 무엇을, 설계 = 어떻게\n하지만 실제로는 떼어 놓을 수 없다." },
  { kind: "ox", id: "se-q-rdz-2", concept: "req-and-design", q: "실제로는 요구사항과 설계를 완전히 분리할 수 있다.", answer: false, explain: "== 정답: X\nIn practice, requirements and design are inseparable." },

  // natural-language-spec
  { kind: "mc", id: "se-q-nl-1", concept: "natural-language-spec", q: "자연어 요구사항 작성 지침에서 필수(mandatory) 요구사항에 쓰는 말은?", options: ["should", "shall", "may", "could"], answer: 1, explain: "== 정답: shall\nshould = 바람직한(desirable) 요구사항." },
  { kind: "mc", id: "se-q-nl-2", concept: "natural-language-spec", q: "여러 다른 요구사항이 한 문장에 함께 표현되는 자연어 명세의 문제는?", options: ["Lack of clarity", "Requirements confusion", "Requirements amalgamation", "Requirements traceability"], answer: 2, explain: "== 정답: Requirements amalgamation (합병)\nconfusion = 기능·비기능이 섞임, lack of clarity = 정확하게 쓰면 읽기 어려움." },
  { kind: "mc", id: "se-q-nl-3", concept: "natural-language-spec", q: "자연어 요구사항 작성 지침이 아닌 것은?", options: ["표준 형식을 정해 모든 요구사항에 쓴다", "핵심 부분은 강조 표시한다", "컴퓨터 전문 용어를 적극 사용한다", "요구사항이 왜 필요한지 근거를 적는다"], answer: 2, explain: "== 정답: 전문 용어 적극 사용\n지침은 '컴퓨터 전문 용어를 피하라'." },
  { kind: "short", id: "se-q-nl-4", concept: "natural-language-spec", q: "인슐린 펌프 요구사항 3.2에서 혈당을 측정하고 인슐린을 투여하는 주기는 몇 분마다인가?", answers: ["10", "10분"], hint: "숫자만", explain: "== 정답: 10분\n3.6 자가 진단은 1분마다." },

  // structured-spec
  { kind: "mc", id: "se-q-st-1", concept: "structured-spec", q: "구조화된 명세가 잘 맞는 요구사항은?", options: ["임베디드 제어 시스템 요구사항", "모든 비즈니스 시스템 요구사항", "사용자 스토리", "브레인스토밍 결과"], answer: 0, explain: "== 정답: 임베디드 제어 시스템\n비즈니스 시스템에는 너무 경직될 때가 있다." },
  { kind: "mc", id: "se-q-st-2", concept: "structured-spec", q: "양식 기반(form-based) 명세의 항목이 아닌 것은?", options: ["입력과 그 출처", "출력과 그 목적지", "사전·사후 조건", "담당 개발자의 연봉"], answer: 3, explain: "== 정답: 연봉\n항목: 정의, 입력·출처, 출력·목적지, 필요한 정보, 동작, 사전·사후 조건, 부작용." },
  { kind: "mc", id: "se-q-st-3", concept: "structured-spec", q: "인슐린 펌프 표 형식 명세에서 혈당이 떨어지고 있을 때(r2 < r1) CompDose는?", options: ["0", "round((r2 − r1)/4)", "MinimumDose", "최대 용량"], answer: 0, explain: "== 정답: 0\n하락·안정·상승률 감소 모두 0. 상승률이 같거나 커질 때만 round((r2−r1)/4)." },
  { kind: "mc", id: "se-q-st-4", concept: "structured-spec", q: "r0 = 5, r1 = 6, r2 = 6.5일 때 해당하는 조건은?", options: ["혈당 하락", "혈당 안정", "혈당 상승, 상승률 감소", "혈당 상승, 상승률 같거나 증가"], answer: 2, explain: "== 정답: 상승률 감소\nr2 − r1 = 0.5 < r1 − r0 = 1 → CompDose = 0" },
  { kind: "ox", id: "se-q-st-5", concept: "structured-spec", q: "표 형식 명세는 자연어를 대체하기 위한 것이라 대안 동작이 여러 개일 때는 쓰지 않는다.", answer: false, explain: "== 정답: X\n표 형식은 자연어를 **보완**하고, 여러 대안 동작을 정의할 때 **특히 유용**하다." },

  // use-cases-req
  { kind: "mc", id: "se-q-ur-1", concept: "use-cases-req", q: "유스케이스에 세부를 더해 시스템의 이벤트 처리 순서를 보여 주는 UML 다이어그램은?", options: ["클래스 다이어그램", "시퀀스 다이어그램", "상태 다이어그램", "배치 다이어그램"], answer: 1, explain: "== 정답: 시퀀스 다이어그램" },
  { kind: "ox", id: "se-q-ur-2", concept: "use-cases-req", q: "유스케이스 집합은 시스템과의 모든 가능한 상호작용을 기술해야 한다.", answer: true, explain: "== 정답: O" },

  // srs-document
  { kind: "ox", id: "se-q-srs-1", concept: "srs-document", q: "The software requirements document is a design document.", answer: false, explain: "== 정답: X\nIt is NOT a design document. HOW가 아니라 WHAT을 적는다." },
  { kind: "mc", id: "se-q-srs-2", concept: "srs-document", q: "요구사항 문서에서 '기본 가정과 하드웨어 발전·사용자 요구 변화로 예상되는 변경'을 적어 설계자가 미래 변경을 막는 결정을 피하게 돕는 장은?", options: ["Glossary", "System evolution", "Appendices", "Preface"], answer: 1, explain: "== 정답: System evolution (시스템 진화)" },
  { kind: "mc", id: "se-q-srs-3", concept: "srs-document", q: "요구사항 문서의 서문(Preface)에 들어갈 내용은?", options: ["기술 용어 정의", "예상 독자와 버전 이력", "하드웨어 최소 구성", "시스템 모델"], answer: 1, explain: "== 정답: 예상 독자와 버전 이력 (새 버전의 이유, 변경 요약)\n용어 정의 = Glossary, 하드웨어 = Appendices." },
  { kind: "ox", id: "se-q-srs-4", concept: "srs-document", q: "점증적으로 개발하는 시스템은 보통 요구사항 문서가 더 상세하다.", answer: false, explain: "== 정답: X\n덜 상세하다(less detail)." },
  { kind: "mc", id: "se-q-srs-5", concept: "srs-document", q: "IEEE 같은 요구사항 문서 표준이 주로 맞는 대상은?", options: ["작은 모바일 앱", "대규모 시스템 공학 프로젝트", "애자일 스타트업", "개인 프로젝트"], answer: 1, explain: "== 정답: 대규모 시스템 공학 프로젝트" },

  // req-validation
  { kind: "short", id: "se-q-rv-1", concept: "req-validation", q: "납품 후 요구사항 오류를 고치는 비용은 구현 오류를 고치는 비용의 최대 몇 배인가?", answers: ["100", "100배"], hint: "숫자만", explain: "== 정답: 100배\n그래서 요구사항 검증이 중요하다." },
  { kind: "mc", id: "se-q-rv-2", concept: "req-validation", q: "'주어진 예산과 기술로 요구사항을 구현할 수 있는가?'를 보는 점검은?", options: ["Validity", "Consistency", "Realism", "Verifiability"], answer: 2, explain: "== 정답: Realism (실현성)" },
  { kind: "mc", id: "se-q-rv-3", concept: "req-validation", q: "리뷰 점검 중 '요구사항의 출처가 분명히 적혀 있는가?'는?", options: ["Comprehensibility", "Traceability", "Adaptability", "Verifiability"], answer: 1, explain: "== 정답: Traceability (추적 가능성)" },
  { kind: "mc", id: "se-q-rv-4", concept: "req-validation", q: "요구사항 검증 기법이 아닌 것은?", options: ["요구사항 리뷰", "프로토타이핑", "테스트 케이스 생성", "회귀 테스팅"], answer: 3, explain: "== 정답: 회귀 테스팅\n세 기법: 리뷰, 프로토타이핑, 테스트 케이스 생성." },
  { kind: "mc", id: "se-q-rv-5", concept: "req-validation", q: "'다른 요구사항에 큰 영향 없이 이 요구사항을 바꿀 수 있는가?'를 보는 리뷰 점검은?", options: ["Adaptability", "Consistency", "Completeness", "Validity"], answer: 0, explain: "== 정답: Adaptability (적응성)" },
  { kind: "ox", id: "se-q-rv-6", concept: "req-validation", q: "요구사항 리뷰에는 공정성을 위해 계약자 직원만 참여하고 고객은 빠져야 한다.", answer: false, explain: "== 정답: X\n고객과 계약자 직원이 **모두** 참여해야 한다." },

  // req-change
  { kind: "mc", id: "se-q-rc-1", concept: "req-change", q: "요구사항이 바뀌는 이유로 강의에서 든 것이 아닌 것은?", options: ["새 하드웨어 도입", "새 법률과 규정", "비즈니스 우선순위 변화", "컴파일러 최적화 수준 변경"], answer: 3, explain: "== 정답: 컴파일러 최적화" },
  { kind: "ox", id: "se-q-rc-2", concept: "req-change", q: "시스템 비용을 내는 사람과 사용자는 대개 같은 사람이다.", answer: false, explain: "== 정답: X\n거의 같지 않다 — 그래서 고객 요구와 최종 사용자 요구가 충돌할 수 있다." },

  // req-management
  { kind: "mc", id: "se-q-rm-1", concept: "req-management", q: "요구사항 변경 관리 3단계의 순서는?", options: ["변경 구현 → 문제 분석 → 비용 산출", "문제 분석·변경 명세 → 변경 분석·비용 산출 → 변경 구현", "비용 산출 → 변경 구현 → 문제 분석", "변경 명세 → 변경 구현 → 비용 산출"], answer: 1, explain: "== 정답: 문제 분석·명세 → 분석·비용 → 구현" },
  { kind: "mc", id: "se-q-rm-2", concept: "req-management", q: "요구사항마다 고유한 식별자를 붙여 다른 요구사항과 상호 참조하게 하는 관리 결정은?", options: ["Requirements identification", "Traceability policies", "Tool support", "Change implementation"], answer: 0, explain: "== 정답: 요구사항 식별" },
  { kind: "mc", id: "se-q-rm-3", concept: "req-management", q: "요구사항 사이, 요구사항과 설계 사이에 기록할 관계를 정하는 것은?", options: ["변경 관리 프로세스", "추적 가능성 정책", "도구 지원", "요구사항 식별"], answer: 1, explain: "== 정답: 추적 가능성 정책" },
  { kind: "ox", id: "se-q-rm-4", concept: "req-management", q: "변경 분석·비용 산출 단계에서는 추적 정보를 써서 변경의 영향을 평가하고 진행 여부를 결정한다.", answer: true, explain: "== 정답: O" },

  // system-modeling
  { kind: "mc", id: "se-q-sm-1", concept: "system-modeling", q: "시스템의 동적 행동과 이벤트에 대한 반응을 모델링하는 관점은?", options: ["외부 관점", "상호작용 관점", "구조 관점", "행위 관점"], answer: 3, explain: "== 정답: 행위(behavioral) 관점" },
  { kind: "mc", id: "se-q-sm-2", concept: "system-modeling", q: "시스템의 컨텍스트나 환경을 모델링하는 관점은?", options: ["External perspective", "Interaction perspective", "Structural perspective", "Behavioral perspective"], answer: 0, explain: "== 정답: External perspective" },
  { kind: "mc", id: "se-q-sm-3", concept: "system-modeling", q: "RE 단계에서 '기존 시스템 모델'의 쓰임은?", options: ["코드를 생성한다", "기존 시스템이 하는 일을 분명히 하고 장단점을 논의해 새 시스템 요구사항으로 이어지게 한다", "테스트 케이스를 실행한다", "배포 환경을 구성한다"], answer: 1, explain: "== 정답: 둘째" },
  { kind: "ox", id: "se-q-sm-4", concept: "system-modeling", q: "오늘날 시스템 모델링은 거의 항상 UML 표기에 기반한다.", answer: true, explain: "== 정답: O" },

  // uml-diagrams
  { kind: "mc", id: "se-q-ud-1", concept: "uml-diagrams", q: "시스템이 내부·외부 이벤트에 어떻게 반응하는지 보여 주는 UML 다이어그램은?", options: ["활동 다이어그램", "유스케이스 다이어그램", "클래스 다이어그램", "상태 다이어그램"], answer: 3, explain: "== 정답: 상태(State) 다이어그램" },
  { kind: "mc", id: "se-q-ud-2", concept: "uml-diagrams", q: "시스템과 환경 사이의 상호작용을 보여 주는 UML 다이어그램은?", options: ["Use case diagram", "Class diagram", "State diagram", "Activity diagram"], answer: 0, explain: "== 정답: Use case diagram\n시퀀스는 액터와 시스템, 컴포넌트 사이 상호작용." },
  { kind: "mc", id: "se-q-ud-3", concept: "uml-diagrams", q: "모델이 '정확하고 완전'해야 하는 그래픽 모델의 쓰임은?", options: ["토론 촉진", "기존 시스템 문서화", "구현을 생성할 상세 기술", "모두"], answer: 2, explain: "== 정답: 구현 생성용\n토론용은 틀려도 OK, 문서화용은 정확하되 완전할 필요는 없다." },
  { kind: "ox", id: "se-q-ud-4", concept: "uml-diagrams", q: "토론을 촉진하기 위한 모델은 불완전하거나 틀려도 괜찮다.", answer: true, explain: "== 정답: O\n역할이 토론 지원이니까." },

  // context-models
  { kind: "ox", id: "se-q-cm-1", concept: "context-models", q: "Defining a system boundary is a political judgment.", answer: true, explain: "== 정답: O\n조직 일부의 영향력·업무량을 늘리거나 줄이려는 압력이 있을 수 있다." },
  { kind: "mc", id: "se-q-cm-2", concept: "context-models", q: "컨텍스트 모델의 한계와 그것을 보완하는 모델은?", options: ["시스템 사용 방식을 안 보여 줌 → UML 활동 다이어그램의 프로세스 모델", "클래스를 안 보여 줌 → 클래스 다이어그램", "상태를 안 보여 줌 → 상태 다이어그램", "한계가 없다"], answer: 0, explain: "== 정답: 첫째\n컨텍스트 모델은 환경의 다른 시스템만 보여 줄 뿐 어떻게 쓰이는지는 보여 주지 않는다." },
  { kind: "mc", id: "se-q-cm-3", concept: "context-models", q: "Mentcare 컨텍스트 모델에 나오는 외부 시스템이 아닌 것은?", options: ["환자 기록 시스템", "예약 시스템", "처방 시스템", "항공 예약 시스템"], answer: 3, explain: "== 정답: 항공 예약 시스템\n나머지: 관리 보고, 입원, HC 통계 시스템도 있다." },
  { kind: "ox", id: "se-q-cm-4", concept: "context-models", q: "시스템 경계를 어디에 두든 시스템 요구사항에는 영향이 없다.", answer: false, explain: "== 정답: X\n경계의 위치는 요구사항에 **큰 영향**을 준다." },

  // interaction-usecase
  { kind: "ox", id: "se-q-iu-1", concept: "interaction-usecase", q: "유스케이스의 액터는 사람만 될 수 있다.", answer: false, explain: "== 정답: X\n다른 시스템도 액터가 될 수 있다 (예: 환자 기록 시스템 PRS)." },
  { kind: "mc", id: "se-q-iu-2", concept: "interaction-usecase", q: "Mentcare 'Transfer data' 유스케이스의 액터는?", options: ["의사, 간호사", "의료 접수원, 환자 기록 시스템(PRS)", "환자, IT 직원", "관리자, 데이터베이스"], answer: 1, explain: "== 정답: 의료 접수원, PRS" },
  { kind: "mc", id: "se-q-iu-3", concept: "interaction-usecase", q: "컴포넌트 상호작용을 모델링하면 무엇을 이해하는 데 도움이 되는가?", options: ["사용자 요구사항", "제안된 구조가 필요한 성능과 신뢰성을 낼지", "시스템 경계의 정치적 의미", "UI 색상"], answer: 1, explain: "== 정답: 둘째\n사용자 상호작용 → 사용자 요구사항, 시스템 간 상호작용 → 통신 문제." },
  { kind: "mc", id: "se-q-iu-4", concept: "interaction-usecase", q: "Transfer data 유스케이스 표에서 'PRS가 갱신됐다는 확인'은 어느 항목인가?", options: ["Stimulus", "Response", "Data", "Comments"], answer: 1, explain: "== 정답: Response\nStimulus = 접수원의 명령." },

  // sequence-diagrams
  { kind: "mc", id: "se-q-sd-1", concept: "sequence-diagrams", q: "시퀀스 다이어그램에서 객체와 액터의 배치는?", options: ["아래쪽에 나열하고 가로 점선", "위쪽에 나열하고 세로 점선", "원형으로 배치", "왼쪽에 나열하고 가로 실선"], answer: 1, explain: "== 정답: 위쪽 + 세로 점선\n상호작용은 주석 달린 화살표." },
  { kind: "ox", id: "se-q-sd-2", concept: "sequence-diagrams", q: "시퀀스 다이어그램은 클래스 사이의 정적인 연관 관계를 보여 준다.", answer: false, explain: "== 정답: X\n그건 클래스 다이어그램. 시퀀스 다이어그램은 유스케이스 동안 일어나는 **상호작용의 순서**." },

  // class-diagrams
  { kind: "mc", id: "se-q-cd-1", concept: "class-diagrams", q: "클래스 사이에 어떤 관계가 있음을 나타내는 링크는?", options: ["Association", "Generalization", "Stimulus", "Transition"], answer: 0, explain: "== 정답: Association (연관)" },
  { kind: "mc", id: "se-q-cd-2", concept: "class-diagrams", q: "실행 중인 시스템의 조직을 보여 주는 구조 모델은?", options: ["정적 모델", "동적 모델", "컨텍스트 모델", "프로세스 모델"], answer: 1, explain: "== 정답: 동적(dynamic) 모델\n정적 모델 = 설계 구조." },
  { kind: "ox", id: "se-q-cd-3", concept: "class-diagrams", q: "소프트웨어 공학 초기 단계의 모델에서 객체는 환자·처방·의사 같은 실세계의 것을 나타낸다.", answer: true, explain: "== 정답: O" },

  // generalization-aggregation
  { kind: "mc", id: "se-q-ga-1", concept: "generalization-aggregation", q: "Java 같은 객체 지향 언어에서 일반화를 구현하는 방법은?", options: ["인터페이스 분리", "클래스 상속", "예외 처리", "패키지 import"], answer: 1, explain: "== 정답: 클래스 상속" },
  { kind: "mc", id: "se-q-ga-2", concept: "generalization-aggregation", q: "의미 데이터 모델의 part-of 관계와 비슷한 UML 개념은?", options: ["일반화", "집합(aggregation)", "연관", "상태 전이"], answer: 1, explain: "== 정답: 집합\n컬렉션 클래스가 다른 클래스들로 구성됨." },
  { kind: "ox", id: "se-q-ga-3", concept: "generalization-aggregation", q: "일반화에서 상위 클래스가 하위 클래스의 속성과 연산을 상속받는다.", answer: false, explain: "== 정답: X\n반대 — **하위** 클래스가 상위(슈퍼)클래스의 속성·연산을 상속받고 더 구체적인 것을 추가한다." },
  { kind: "mc", id: "se-q-ga-4", concept: "generalization-aggregation", q: "모델링에서 일반화할 여지를 찾아 두면 좋은 점은?", options: ["코드가 빨라진다", "변경이 생겼을 때 모든 클래스를 다 볼 필요가 없다", "UML이 필요 없어진다", "테스트가 필요 없어진다"], answer: 1, explain: "== 정답: 둘째" },

  // behavioral-models
  { kind: "mc", id: "se-q-bm-1", concept: "behavioral-models", q: "행위 모델에서 시스템에 들어오는 자극의 두 종류는?", options: ["클래스와 객체", "데이터와 이벤트", "입력과 출력 장치", "요구사항과 설계"], answer: 1, explain: "== 정답: 데이터와 이벤트" },
  { kind: "mc", id: "se-q-bm-2", concept: "behavioral-models", q: "주로 입력 데이터에 의해 제어되고 외부 이벤트 처리가 적은 시스템에 알맞은 모델링은?", options: ["데이터 구동 모델링", "이벤트 구동 모델링", "컨텍스트 모델링", "MDE"], answer: 0, explain: "== 정답: 데이터 구동\n많은 비즈니스 시스템이 이런 데이터 처리 시스템." },
  { kind: "ox", id: "se-q-bm-3", concept: "behavioral-models", q: "데이터 구동 모델은 시스템의 끝에서 끝까지(end-to-end) 처리를 보여 줄 수 있어 요구사항 분석에 유용하다.", answer: true, explain: "== 정답: O" },

  // state-machine
  { kind: "mc", id: "se-q-stm-1", concept: "state-machine", q: "State machine models show:", options: ["events as nodes and states as arcs", "system states as nodes and events as arcs", "classes as nodes and associations as arcs", "actors as nodes and use cases as arcs"], answer: 1, explain: "== 정답: 상태 = 노드, 이벤트 = 호(arc)" },
  { kind: "short", id: "se-q-stm-2", concept: "state-machine", q: "전자레인지 상태 기계에서 Half power 상태의 출력은 몇 와트인가?", answers: ["300", "300W", "300 watts"], hint: "숫자만", explain: "== 정답: 300W\nFull power는 600W." },
  { kind: "mc", id: "se-q-stm-3", concept: "state-machine", q: "전자레인지에서 '안전을 위해 동작 금지, 내부 조명 켜짐, Not ready 표시'인 상태는?", options: ["Waiting", "Enabled", "Disabled", "Operation"], answer: 2, explain: "== 정답: Disabled\nEnabled는 조명 꺼짐, 'Ready to cook'." },
  { kind: "mc", id: "se-q-stm-4", concept: "state-machine", q: "이벤트 구동 모델링이 주로 쓰이는 시스템은?", options: ["일괄 데이터 처리 시스템", "실시간 시스템", "정적 웹 페이지", "보고서 생성기"], answer: 1, explain: "== 정답: 실시간 시스템\n예: 수화기를 들면 발신음을 내는 전화 교환기." },
  { kind: "ox", id: "se-q-stm-5", concept: "state-machine", q: "상태 차트(statechart)는 UML에 포함되지 않아 상태 기계를 표현할 수 없다.", answer: false, explain: "== 정답: X\n상태 차트는 UML의 일부이며 상태 기계 모델을 표현한다." },

  // mde
  { kind: "mc", id: "se-q-md-1", concept: "mde", q: "Model-driven engineering에서 개발 과정의 주된 산출물은?", options: ["프로그램", "모델", "테스트 케이스", "요구사항 문서"], answer: 1, explain: "== 정답: 모델\n프로그램은 모델에서 자동 생성된다." },
  { kind: "mc", id: "se-q-md-2", concept: "mde", q: "MDE의 단점으로 강의에서 든 것은?", options: ["추상화 수준이 낮아진다", "새 플랫폼용 번역기를 만드는 비용이 코드 생성으로 아낀 비용보다 클 수 있다", "코드를 손으로 써야 한다", "UML을 쓸 수 없다"], answer: 1, explain: "== 정답: 둘째\n또 추상화용 모델이 구현에 꼭 맞지 않을 수 있다." },
  { kind: "ox", id: "se-q-md-3", concept: "mde", q: "MDE는 이미 소프트웨어 공학 실무를 완전히 바꾼 성숙한 기법이다.", answer: false, explain: "== 정답: X\n아직 초기 단계이고 큰 영향을 줄지 불분명하다." },
];
