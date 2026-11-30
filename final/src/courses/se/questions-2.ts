import type { Question } from "@/lib/types";

/* arch · test */
export const QUESTIONS_2: Question[] = [
  // arch-design
  { kind: "mc", id: "se-q-ad-1", concept: "arch-design", q: "아키텍처 설계가 '핵심 고리(critical link)'로 잇는 두 가지는?", options: ["테스트와 배포", "설계와 요구공학", "코딩과 디버깅", "유지보수와 폐기"], answer: 1, explain: "== 정답: 설계와 요구공학" },
  { kind: "mc", id: "se-q-ad-2", concept: "arch-design", q: "개별 프로그램이 컴포넌트로 어떻게 분해되는지를 다루는 것은?", options: ["Architecture in the small", "Architecture in the large", "Enterprise architecture", "Product line"], answer: 0, explain: "== 정답: Architecture in the small (이 장의 초점)\nin the large = 여러 회사 컴퓨터에 분산된 엔터프라이즈 시스템." },
  { kind: "mc", id: "se-q-ad-3", concept: "arch-design", q: "Java의 메서드·클래스·패키지처럼 프로그래밍 언어 문법 구조로 정의된 컴포넌트는?", options: ["Component", "Module", "Subsystem", "Repository"], answer: 1, explain: "== 정답: Module" },
  { kind: "ox", id: "se-q-ad-4", concept: "arch-design", q: "시스템 아키텍처를 리팩터링하는 것은 많은 컴포넌트에 영향을 주므로 보통 비싸다.", answer: true, explain: "== 정답: O\n그래서 애자일에서도 초기에 전체 아키텍처를 설계한다." },

  // explicit-arch
  { kind: "mc", id: "se-q-ea-1", concept: "explicit-arch", q: "명시적 아키텍처의 장점이 아닌 것은?", options: ["이해당사자 소통", "시스템 분석(비기능 요구사항 만족 여부)", "대규모 재사용", "테스트가 필요 없어짐"], answer: 3, explain: "== 정답: 테스트가 필요 없어짐" },
  { kind: "mc", id: "se-q-ea-2", concept: "explicit-arch", q: "박스-선 다이어그램이 비판받는 이유는?", options: ["너무 상세해서", "의미가 없고 관계의 종류나 외부에 보이는 속성을 보여 주지 않아서", "UML이 아니라서", "그리기 어려워서"], answer: 1, explain: "== 정답: 둘째\n그래도 이해당사자 소통과 프로젝트 계획에는 유용하다." },
  { kind: "ox", id: "se-q-ea-3", concept: "explicit-arch", q: "명시적 아키텍처가 있으면 시스템이 비기능 요구사항을 만족할 수 있는지 분석할 수 있다.", answer: true, explain: "== 정답: O (System analysis)" },

  // arch-decisions
  { kind: "mc", id: "se-q-ac-1", concept: "arch-decisions", q: "성능(performance)을 위한 아키텍처 방침은?", options: ["작고 교체 가능한 컴포넌트", "중요 연산을 모으고 통신을 줄이며 큰 컴포넌트 사용", "중요 자산을 안쪽 계층에", "중복 컴포넌트"], answer: 1, explain: "== 정답: 둘째\n작고 교체 가능 = 유지보수성, 안쪽 계층 = 보안, 중복 = 가용성." },
  { kind: "mc", id: "se-q-ac-2", concept: "arch-decisions", q: "보안(security)을 위한 아키텍처 방침은?", options: ["계층 구조로 하고 중요한 자산은 안쪽 계층에", "안전 기능을 소수 서브시스템에", "큰 컴포넌트 사용", "작은 컴포넌트 사용"], answer: 0, explain: "== 정답: 계층 + 안쪽 계층" },
  { kind: "mc", id: "se-q-ac-3", concept: "arch-decisions", q: "결함 허용을 위한 중복(redundant) 컴포넌트는 어떤 특성을 위한 것인가?", options: ["성능", "가용성(Availability)", "유지보수성", "안전"], answer: 1, explain: "== 정답: 가용성" },
  { kind: "mc", id: "se-q-ac-4", concept: "arch-decisions", q: "유지보수성(maintainability)을 위한 방침은?", options: ["fine-grain, 교체 가능한 컴포넌트", "large-grain 컴포넌트", "중복 컴포넌트", "중요 자산을 안쪽에"], answer: 0, explain: "== 정답: fine-grain, 교체 가능\n성능(large-grain)과 충돌한다." },
  { kind: "ox", id: "se-q-ac-5", concept: "arch-decisions", q: "아키텍처 설계 결정은 기능 요구사항에만 영향을 주고 비기능 특성과는 무관하다.", answer: false, explain: "== 정답: X\n공통 설계 결정은 시스템의 **비기능 특성**에 영향을 준다." },
  { kind: "mc", id: "se-q-ac-6", concept: "arch-decisions", q: "안전(safety)을 위한 방침은?", options: ["안전 중요 기능을 소수의 서브시스템에 모은다", "모든 서브시스템에 안전 기능을 흩어 둔다", "큰 컴포넌트", "작은 컴포넌트"], answer: 0, explain: "== 정답: 소수 서브시스템에 모으기" },

  // arch-views
  { kind: "mc", id: "se-q-av-1", concept: "arch-views", q: "4+1 뷰 모델에서 시스템 하드웨어와 소프트웨어 컴포넌트가 프로세서에 어떻게 분산되는지 보여 주는 뷰는?", options: ["논리 뷰", "프로세스 뷰", "개발 뷰", "물리 뷰"], answer: 3, explain: "== 정답: 물리(physical) 뷰" },
  { kind: "mc", id: "se-q-av-2", concept: "arch-views", q: "4+1 뷰 모델에서 '+1'은?", options: ["배치 뷰", "유스케이스 또는 시나리오", "데이터 뷰", "보안 뷰"], answer: 1, explain: "== 정답: 유스케이스/시나리오 — 네 뷰를 연결한다" },
  { kind: "mc", id: "se-q-av-3", concept: "arch-views", q: "런타임에 시스템이 상호작용하는 프로세스로 어떻게 구성되는지 보여 주는 뷰는?", options: ["Logical view", "Process view", "Development view", "Physical view"], answer: 1, explain: "== 정답: Process view" },
  { kind: "mc", id: "se-q-av-4", concept: "arch-views", q: "핵심 추상화를 객체·객체 클래스로 보여 주는 뷰는?", options: ["논리 뷰", "개발 뷰", "물리 뷰", "작업 할당 뷰"], answer: 0, explain: "== 정답: 논리(logical) 뷰" },
  { kind: "ox", id: "se-q-av-5", concept: "arch-views", q: "아키텍처 기술 언어(ADL)는 개발되었지만 널리 쓰이지는 않는다.", answer: true, explain: "== 정답: O" },

  // arch-patterns
  { kind: "mc", id: "se-q-ap-1", concept: "arch-patterns", q: "아키텍처 패턴에 대한 설명으로 옳은 것은?", options: ["한 번도 검증되지 않은 새로운 설계", "여러 환경에서 시험·검증된 좋은 설계 관행의 정형화된 기술", "특정 언어의 문법", "테스트 자동화 도구"], answer: 1, explain: "== 정답: 둘째" },
  { kind: "ox", id: "se-q-ap-2", concept: "arch-patterns", q: "패턴은 언제 유용한지뿐 아니라 언제 유용하지 않은지도 담아야 한다.", answer: true, explain: "== 정답: O" },

  // mvc
  { kind: "mc", id: "se-q-mv-1", concept: "mvc", q: "MVC에서 사용자 상호작용(키 입력, 마우스 클릭)을 관리해 View와 Model에 전달하는 것은?", options: ["Model", "View", "Controller", "Repository"], answer: 2, explain: "== 정답: Controller" },
  { kind: "mc", id: "se-q-mv-2", concept: "mvc", q: "MVC를 쓰기 알맞은 경우는?", options: ["데이터를 보고 상호작용하는 방법이 여러 가지일 때", "데이터 모델과 상호작용이 아주 단순할 때", "일괄 데이터 처리만 할 때", "단일 고장점이 필요할 때"], answer: 0, explain: "== 정답: 첫째\n단순할 때는 오히려 코드·복잡도만 늘어난다(단점)." },
  { kind: "mc", id: "se-q-mv-3", concept: "mvc", q: "MVC에서 Model이 View에 보내는 것은?", options: ["사용자 이벤트", "변경 알림(change notification)", "뷰 선택", "상태 변경"], answer: 1, explain: "== 정답: 변경 알림\nController→Model 상태 변경, Controller→View 뷰 선택, View→Controller 사용자 이벤트, View→Model 상태 질의." },
  { kind: "ox", id: "se-q-mv-4", concept: "mvc", q: "MVC는 데이터와 그 표현이 서로 독립적으로 변할 수 있게 한다.", answer: true, explain: "== 정답: O" },

  // layered
  { kind: "mc", id: "se-q-ly-1", concept: "layered", q: "계층 아키텍처에서 계층 인터페이스가 바뀌면 영향을 받는 것은?", options: ["모든 계층", "인접한 계층만", "가장 아래 계층만", "영향이 없다"], answer: 1, explain: "== 정답: 인접한 계층만" },
  { kind: "mc", id: "se-q-ly-2", concept: "layered", q: "계층 아키텍처를 쓰기 알맞은 경우가 아닌 것은?", options: ["기존 시스템 위에 새 기능을 얹을 때", "여러 팀이 계층 하나씩 맡을 때", "다단계 보안이 필요할 때", "대화형이 아닌 일괄 변환 파이프라인일 때"], answer: 3, explain: "== 정답: 일괄 변환 파이프라인 → 파이프 필터" },
  { kind: "mc", id: "se-q-ly-3", concept: "layered", q: "계층 아키텍처의 단점은?", options: ["계층 전체를 교체할 수 없다", "요청이 각 계층에서 해석되어 성능 문제가 생길 수 있다", "인증을 여러 계층에 둘 수 없다", "점증적 개발이 불가능하다"], answer: 1, explain: "== 정답: 성능 문제\n또 계층을 깔끔히 나누기 어렵고, 상위 계층이 더 아래 계층과 직접 상호작용해야 할 때가 있다." },
  { kind: "mc", id: "se-q-ly-4", concept: "layered", q: "일반적 계층 구조에서 가장 아래 계층은?", options: ["사용자 인터페이스", "UI 관리·인증", "핵심 비즈니스 로직", "시스템 지원(OS, DB 등)"], answer: 3, explain: "== 정답: 시스템 지원\n가장 아래 계층이 시스템 전체가 쓰는 핵심 서비스." },
  { kind: "ox", id: "se-q-ly-5", concept: "layered", q: "계층 아키텍처에서는 인터페이스를 유지해도 계층 하나를 교체하면 모든 계층을 다시 작성해야 한다.", answer: false, explain: "== 정답: X\n인터페이스만 유지되면 **계층 전체를 교체**할 수 있다(장점)." },

  // repository
  { kind: "mc", id: "se-q-rp2-1", concept: "repository", q: "저장소 아키텍처의 대표적인 예는?", options: ["IDE", "UNIX 셸 파이프", "영화 대여 서버", "ATM"], answer: 0, explain: "== 정답: IDE\n각 도구가 만든 설계 정보를 저장소에 두고 다른 도구가 쓴다." },
  { kind: "mc", id: "se-q-rp2-2", concept: "repository", q: "저장소 아키텍처의 단점이 아닌 것은?", options: ["저장소가 단일 고장점", "모든 통신을 저장소로 하는 비효율", "저장소를 여러 컴퓨터에 분산하기 어려움", "컴포넌트들이 서로의 존재를 알아야 함"], answer: 3, explain: "== 정답: 넷째\n오히려 장점이 '컴포넌트가 서로를 몰라도 된다'." },
  { kind: "ox", id: "se-q-rp2-3", concept: "repository", q: "저장소 아키텍처에서 컴포넌트는 서로 직접 상호작용하지 않고 저장소를 통해서만 상호작용한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "se-q-rp2-4", concept: "repository", q: "저장소 패턴을 쓰기 알맞은 경우는?", options: ["많은 양의 정보가 생성되어 오래 저장돼야 할 때", "부하가 변하는 웹 서비스", "사용자와 대화하는 GUI", "순차 데이터 변환"], answer: 0, explain: "== 정답: 첫째\n데이터가 들어오면 도구가 촉발되는 데이터 구동 시스템에도." },

  // client-server
  { kind: "mc", id: "se-q-cs-1", concept: "client-server", q: "클라이언트-서버 아키텍처의 주된 장점은?", options: ["서버를 네트워크에 분산할 수 있다", "단일 고장점이 없다", "성능이 항상 예측 가능하다", "네트워크가 필요 없다"], answer: 0, explain: "== 정답: 서버 분산" },
  { kind: "mc", id: "se-q-cs-2", concept: "client-server", q: "클라이언트-서버의 단점이 아닌 것은?", options: ["서비스마다 단일 고장점이라 DoS 공격에 취약", "성능이 네트워크에 따라 달라 예측 어려움", "서버를 다른 조직이 소유하면 관리 문제", "공통 기능(인쇄)을 모든 서비스가 각자 구현해야 함"], answer: 3, explain: "== 정답: 넷째\n오히려 공통 기능을 모든 클라이언트가 쓸 수 있어 각자 구현할 필요가 없다(장점)." },
  { kind: "ox", id: "se-q-cs-3", concept: "client-server", q: "서버를 복제할 수 있으므로 클라이언트-서버는 시스템 부하가 변할 때도 쓸 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "se-q-cs-4", concept: "client-server", q: "클라이언트-서버 아키텍처는 한 컴퓨터에서는 구현할 수 없다.", answer: false, explain: "== 정답: X\nCan be implemented on a single computer." },

  // pipe-filter
  { kind: "mc", id: "se-q-pf-1", concept: "pipe-filter", q: "파이프 필터 아키텍처가 잘 맞지 않는 시스템은?", options: ["일괄 데이터 처리", "청구서 처리", "대화형(interactive) 시스템", "트랜잭션 기반 데이터 처리"], answer: 2, explain: "== 정답: 대화형 시스템" },
  { kind: "mc", id: "se-q-pf-2", concept: "pipe-filter", q: "파이프 필터의 단점은?", options: ["이해하기 어렵다", "변환을 추가하기 어렵다", "변환 사이 데이터 형식을 합의해야 하고 각 변환이 파싱·언파싱해야 한다", "병행 구현이 불가능하다"], answer: 2, explain: "== 정답: 셋째\n나머지는 모두 반대(장점)." },
  { kind: "short", id: "se-q-pf-3", concept: "pipe-filter", q: "파이프 필터에서 변환이 순차적이면 무슨 모델이라 하는가? (영어 두 단어)", answers: ["batch sequential", "batch sequential model", "일괄 순차"], explain: "== 정답: batch sequential\n데이터 처리 시스템에서 널리 쓰인다." },
  { kind: "ox", id: "se-q-pf-4", concept: "pipe-filter", q: "파이프 필터 아키텍처는 순차 시스템으로만 구현할 수 있다.", answer: false, explain: "== 정답: X\n순차·병행(concurrent) 모두 구현 가능하다." },

  // application-arch
  { kind: "mc", id: "se-q-aa-1", concept: "application-arch", q: "사용자 개입 없이 데이터를 일괄(batch)로 처리하는 응용 유형은?", options: ["데이터 처리 응용", "트랜잭션 처리 응용", "이벤트 처리 시스템", "언어 처리 시스템"], answer: 0, explain: "== 정답: 데이터 처리 응용" },
  { kind: "mc", id: "se-q-aa-2", concept: "application-arch", q: "예약 시스템과 전자상거래 시스템은 어떤 일반 응용 아키텍처의 예인가?", options: ["언어 처리 시스템", "트랜잭션 처리 시스템", "이벤트 처리 시스템", "데이터 처리 응용"], answer: 1, explain: "== 정답: 트랜잭션 처리 시스템\n컴파일러·명령 해석기는 언어 처리." },
  { kind: "mc", id: "se-q-aa-3", concept: "application-arch", q: "응용 아키텍처의 쓰임이 아닌 것은?", options: ["아키텍처 설계의 출발점", "설계 체크리스트", "재사용할 컴포넌트 평가", "단위 테스트 자동 실행"], answer: 3, explain: "== 정답: 단위 테스트 자동 실행\n그 밖에 팀 작업 조직, 응용 유형을 이야기하는 어휘." },

  // transaction-info-systems
  { kind: "mc", id: "se-q-ti-1", concept: "transaction-info-systems", q: "정보 시스템의 일반 계층 아키텍처에서 계층 순서(위→아래)로 옳은 것은?", options: ["사용자 인터페이스 → 사용자 통신 → 정보 검색 → 시스템 DB", "시스템 DB → 정보 검색 → 사용자 통신 → 사용자 인터페이스", "사용자 통신 → 사용자 인터페이스 → 시스템 DB → 정보 검색", "정보 검색 → 사용자 인터페이스 → 시스템 DB → 사용자 통신"], answer: 0, explain: "== 정답: UI → 사용자 통신 → 정보 검색 → 시스템 DB" },
  { kind: "mc", id: "se-q-ti-2", concept: "transaction-info-systems", q: "다층 클라이언트-서버 웹 정보 시스템에서 트랜잭션 관리를 맡는 것은?", options: ["웹 서버", "응용 서버", "데이터베이스 서버", "웹 브라우저"], answer: 2, explain: "== 정답: DB 서버\n웹 서버 = 사용자 통신, 응용 서버 = 응용 로직과 정보 저장·검색 요청." },
  { kind: "mc", id: "se-q-ti-3", concept: "transaction-info-systems", q: "트랜잭션 처리 시스템에서 사용자의 비동기 요청을 처리하는 것은?", options: ["트랜잭션 관리자", "컴파일러", "필터", "컨트롤러"], answer: 0, explain: "== 정답: 트랜잭션 관리자 (transaction manager)" },
  { kind: "ox", id: "se-q-ti-4", concept: "transaction-info-systems", q: "전자상거래 시스템의 장바구니는 여러 트랜잭션으로 담은 물건을 한 트랜잭션으로 한꺼번에 결제하게 한다.", answer: true, explain: "== 정답: O" },

  // language-processing
  { kind: "mc", id: "se-q-lp-1", concept: "language-processing", q: "번역하는 언어의 문법을 검사하는 컴파일러 컴포넌트는?", options: ["어휘 분석기", "구문 분석기", "의미 분석기", "코드 생성기"], answer: 1, explain: "== 정답: 구문 분석기(syntax analyzer)\n의미 정확성 = 의미 분석기." },
  { kind: "mc", id: "se-q-lp-2", concept: "language-processing", q: "변수·클래스·객체 이름 같은 엔티티 이름의 정보를 담는 것은?", options: ["Symbol table", "Syntax tree", "Lexical analyzer", "Code generator"], answer: 0, explain: "== 정답: Symbol table (기호 표)" },
  { kind: "mc", id: "se-q-lp-3", concept: "language-processing", q: "구문 트리와 기호 표를 써서 입력의 의미적 정확성을 검사하는 것은?", options: ["어휘 분석기", "구문 분석기", "의미 분석기", "인터프리터"], answer: 2, explain: "== 정답: 의미 분석기(semantic analyzer)" },
  { kind: "ox", id: "se-q-lp-4", concept: "language-processing", q: "언어 처리 시스템은 저장소 아키텍처로도, 파이프 필터 아키텍처로도 구성할 수 있다.", answer: true, explain: "== 정답: O\n강의에 두 그림이 모두 있다." },
  { kind: "mc", id: "se-q-lp-5", concept: "language-processing", q: "입력 언어 토큰을 받아 내부 형식으로 바꾸는 것은?", options: ["어휘 분석기", "코드 생성기", "기호 표", "의미 분석기"], answer: 0, explain: "== 정답: 어휘 분석기(lexical analyzer)" },

  // testing-terms
  { kind: "mc", id: "se-q-tt-1", concept: "testing-terms", q: "'소프트웨어가 지정된 성능 요구 안에서 필요한 기능을 수행하지 못하는 상황'은?", options: ["Bug", "Error", "Defect", "Failure"], answer: 3, explain: "== 정답: Failure (고장)" },
  { kind: "mc", id: "se-q-tt-2", concept: "testing-terms", q: "'개발자가 잘못해서 설계나 코딩에 실수한 것'은?", options: ["오류(Error)", "결함(Defect)", "고장(Failure)", "버그(Bug)"], answer: 0, explain: "== 정답: 오류" },
  { kind: "mc", id: "se-q-tt-3", concept: "testing-terms", q: "'기대값과 실제값의 차이, 시스템이 고장을 일으키게 하는 오류의 결과'는?", options: ["Error", "Defect", "Failure", "Bug"], answer: 1, explain: "== 정답: Defect (결함)" },

  // program-testing
  { kind: "ox", id: "se-q-pt-1", concept: "program-testing", q: "Testing can reveal the presence of errors, not their absence.", answer: true, explain: "== 정답: O\n테스트로 오류가 '없음'은 증명할 수 없다." },
  { kind: "mc", id: "se-q-pt-2", concept: "program-testing", q: "결함 테스팅(defect testing)에서 '성공한 테스트'는?", options: ["시스템이 의도대로 동작한 테스트", "시스템이 잘못 동작하게 해 결함을 드러낸 테스트", "실행 시간이 짧은 테스트", "자동화된 테스트"], answer: 1, explain: "== 정답: 결함을 드러낸 테스트\n검증 테스팅에서는 의도대로 동작하면 성공." },
  { kind: "mc", id: "se-q-pt-3", concept: "program-testing", q: "맞춤형(custom) 소프트웨어의 검증 테스팅 목표로 옳은 것은?", options: ["요구사항 문서의 요구사항마다 최소 하나의 테스트", "모든 기능 조합의 테스트", "테스트 없음", "무작위 테스트만"], answer: 0, explain: "== 정답: 요구사항마다 최소 하나\n범용 제품은 모든 기능과 그 조합." },
  { kind: "ox", id: "se-q-pt-4", concept: "program-testing", q: "결함 테스팅의 테스트 케이스는 시스템의 평소 사용 방식을 반영해야 한다.", answer: false, explain: "== 정답: X\n일부러 모호해도 되고 평소 사용을 반영할 필요가 없다." },

  // v-and-v
  { kind: "mc", id: "se-q-vv-1", concept: "v-and-v", q: "\"Are we building the right product?\"는?", options: ["Verification", "Validation", "Inspection", "Regression"], answer: 1, explain: "== 정답: Validation (확인)\n사용자가 정말 원하는 일을 하는가." },
  { kind: "mc", id: "se-q-vv-2", concept: "v-and-v", q: "\"Are we building the product right?\"는?", options: ["Verification", "Validation", "Acceptance", "Release testing"], answer: 0, explain: "== 정답: Verification (검증)\n명세에 맞는가." },
  { kind: "mc", id: "se-q-vv-3", concept: "v-and-v", q: "V&V에 필요한 신뢰 수준을 좌우하는 요인이 아닌 것은?", options: ["소프트웨어 목적", "사용자 기대", "마케팅 환경", "프로그래밍 언어의 이름"], answer: 3, explain: "== 정답: 언어 이름" },
  { kind: "ox", id: "se-q-vv-4", concept: "v-and-v", q: "마케팅 환경에 따라서는 결함을 찾는 것보다 제품을 빨리 출시하는 것이 더 중요할 수 있다.", answer: true, explain: "== 정답: O" },

  // inspections
  { kind: "mc", id: "se-q-in-1", concept: "inspections", q: "소프트웨어 인스펙션의 성격은?", options: ["동적 검증", "정적 검증", "성능 테스트", "인수 테스트"], answer: 1, explain: "== 정답: 정적 검증\n테스팅이 동적 검증." },
  { kind: "mc", id: "se-q-in-2", concept: "inspections", q: "인스펙션으로 확인할 수 없는 것은?", options: ["명세와의 일치", "코딩 표준 준수", "성능·사용성 같은 비기능 특성", "유지보수성"], answer: 2, explain: "== 정답: 비기능 특성\n고객의 실제 요구와의 일치도 확인하지 못한다." },
  { kind: "mc", id: "se-q-in-3", concept: "inspections", q: "인스펙션의 장점 '오류 간 상호작용을 신경 쓸 필요가 없다'의 이유는?", options: ["테스트 중에는 오류가 다른 오류를 가릴 수 있지만 인스펙션은 정적 과정이라서", "인스펙션은 자동화되어서", "오류가 하나뿐이라서", "컴파일러가 대신 해서"], answer: 0, explain: "== 정답: 첫째" },
  { kind: "ox", id: "se-q-in-4", concept: "inspections", q: "인스펙션과 테스팅은 대립적인 기법이므로 둘 중 하나만 쓰면 된다.", answer: false, explain: "== 정답: X\n서로 보완적이라 V&V에서 둘 다 써야 한다." },
  { kind: "ox", id: "se-q-in-5", concept: "inspections", q: "인스펙션은 시스템 실행이 필요 없으므로 구현 전에도 할 수 있다.", answer: true, explain: "== 정답: O\n요구사항·설계·설정 데이터 등 어떤 표현에도 적용 가능." },

  // testing-stages
  { kind: "mc", id: "se-q-ts-1", concept: "testing-stages", q: "컴포넌트 테스팅이 초점을 두는 것은?", options: ["객체·메서드의 기능", "컴포넌트 인터페이스", "컴포넌트 상호작용", "사용자 환경"], answer: 1, explain: "== 정답: 컴포넌트 인터페이스\n단위 = 기능, 시스템 = 상호작용." },
  { kind: "mc", id: "se-q-ts-2", concept: "testing-stages", q: "별도 테스트 팀이 사용자에게 내놓기 전 완성 버전을 테스트하는 단계는?", options: ["개발 테스팅", "릴리스 테스팅", "사용자 테스팅", "단위 테스팅"], answer: 1, explain: "== 정답: 릴리스 테스팅" },
  { kind: "mc", id: "se-q-ts-3", concept: "testing-stages", q: "시스템 테스팅이 초점을 두는 것은?", options: ["컴포넌트 상호작용", "개별 메서드", "요구사항 문서의 문법", "UI 색상"], answer: 0, explain: "== 정답: 컴포넌트 상호작용" },

  // unit-testing
  { kind: "mc", id: "se-q-ut-1", concept: "unit-testing", q: "자동화된 테스트의 세 부분 순서로 옳은 것은?", options: ["call → setup → assertion", "setup → call → assertion", "assertion → setup → call", "setup → assertion → call"], answer: 1, explain: "== 정답: setup → call → assertion" },
  { kind: "mc", id: "se-q-ut-2", concept: "unit-testing", q: "자동화 테스트에서 호출 결과를 기대값과 비교하는 부분은?", options: ["Setup part", "Call part", "Assertion part", "Teardown part"], answer: 2, explain: "== 정답: Assertion part\n참이면 성공, 거짓이면 실패." },
  { kind: "mc", id: "se-q-ut-3", concept: "unit-testing", q: "객체 클래스 테스트 설계를 어렵게 만드는 것은?", options: ["캡슐화", "상속", "주석", "상수"], answer: 1, explain: "== 정답: 상속\n테스트할 정보가 한곳에 있지 않다." },
  { kind: "mc", id: "se-q-ut-4", concept: "unit-testing", q: "객체 클래스의 완전한 테스트 커버리지에 포함되지 않는 것은?", options: ["객체의 모든 연산 테스트", "모든 속성 설정·조회", "가능한 모든 상태로 실행", "다른 시스템과의 네트워크 부하 테스트"], answer: 3, explain: "== 정답: 네트워크 부하 테스트" },
  { kind: "ox", id: "se-q-ut-5", concept: "unit-testing", q: "단위 테스팅은 결함 테스팅(defect testing) 과정이다.", answer: true, explain: "== 정답: O" },
  { kind: "short", id: "se-q-ut-6", concept: "unit-testing", q: "강의에서 예로 든 Java 단위 테스트 자동화 프레임워크의 이름은?", answers: ["JUnit", "junit", "제이유닛"], explain: "== 정답: JUnit" },

  // test-case-choice
  { kind: "mc", id: "se-q-tc-1", concept: "test-case-choice", q: "공통 특성이 있어 같은 방식으로 처리될 입력 그룹을 찾아 각 그룹에서 테스트를 고르는 전략은?", options: ["Partition testing", "Guideline-based testing", "Regression testing", "Stress testing"], answer: 0, explain: "== 정답: Partition testing (분할 테스팅)" },
  { kind: "mc", id: "se-q-tc-2", concept: "test-case-choice", q: "입력값 분할이 '10000 미만 / 10000~99999 / 99999 초과'일 때 강의에서 고른 테스트값이 아닌 것은?", options: ["9999", "10000", "50000", "20000"], answer: 3, explain: "== 정답: 20000\n테스트값: 9999, 10000, 50000, 99999, 100000 (경계와 가운데)." },
  { kind: "mc", id: "se-q-tc-3", concept: "test-case-choice", q: "시퀀스 테스팅 지침이 아닌 것은?", options: ["값이 하나뿐인 시퀀스로 테스트", "길이 0 시퀀스로 테스트", "첫·중간·마지막 원소 접근", "항상 같은 크기의 시퀀스만 사용"], answer: 3, explain: "== 정답: 같은 크기만 사용\n지침은 '크기가 다른 시퀀스를 다른 테스트에서 쓰라'." },
  { kind: "mc", id: "se-q-tc-4", concept: "test-case-choice", q: "일반 테스팅 지침이 아닌 것은?", options: ["모든 오류 메시지를 내게 하는 입력", "입력 버퍼 오버플로를 일으키는 입력", "계산 결과가 너무 크거나 작게", "정상 입력만 한 번씩"], answer: 3, explain: "== 정답: 정상 입력만 한 번씩\n같은 입력을 여러 번 반복하라는 지침도 있다." },
  { kind: "ox", id: "se-q-tc-5", concept: "test-case-choice", q: "동등 분할의 각 클래스 안에서는 프로그램이 모든 멤버에 같은 방식으로 동작한다.", answer: true, explain: "== 정답: O" },

  // cause-effect-graph
  { kind: "mc", id: "se-q-ce-1", concept: "cause-effect-graph", q: "원인-결과 그래프에서 원인(cause)이 나타내는 것은?", options: ["출력 조건", "입력 조건", "테스트 결과", "코드 줄"], answer: 1, explain: "== 정답: 입력 조건\n결과(effect) = 출력 조건." },
  { kind: "mc", id: "se-q-ce-2", concept: "cause-effect-graph", q: "결정 테이블에서 X의 뜻은?", options: ["참", "거짓", "상관없음(don't care)", "오류"], answer: 2, explain: "== 정답: don't care\n1 = 참, 0 = 거짓." },
  { kind: "ox", id: "se-q-ce-3", concept: "cause-effect-graph", q: "원인-결과 그래프는 입력 조건의 조합을 체계적으로 고르는 테스트 기법이다.", answer: true, explain: "== 정답: O" },

  // coverage
  { kind: "short", id: "se-q-cv-1", concept: "coverage", q: "예제(C = A + B, if C > 100, if A > 45)에서 문장 커버리지를 만족하는 최소 테스트 케이스 수는?", answers: ["1", "1개"], hint: "숫자만", explain: "== 정답: 1\nA=50, B=60이면 두 if가 모두 참이라 모든 줄이 실행된다." },
  { kind: "short", id: "se-q-cv-2", concept: "coverage", q: "같은 예제에서 분기 커버리지의 최소 테스트 케이스 수는?", answers: ["2", "2개"], hint: "숫자만", explain: "== 정답: 2\n(A=50, B=60)으로 둘 다 참, (A=30, B=30)으로 둘 다 거짓." },
  { kind: "short", id: "se-q-cv-3", concept: "coverage", q: "같은 예제에서 경로 커버리지의 테스트 케이스 수는?", answers: ["4", "4개"], hint: "숫자만", explain: "== 정답: 4\n참·거짓 조합 2 × 2." },
  { kind: "mc", id: "se-q-cv-4", concept: "coverage", q: "A=55, B=40일 때 두 조건(C > 100, A > 45)의 결과는?", options: ["참, 참", "거짓, 참", "참, 거짓", "거짓, 거짓"], answer: 1, explain: "== 정답: 거짓, 참\nC = 95 ≤ 100, A = 55 > 45" },
  { kind: "mc", id: "se-q-cv-5", concept: "coverage", q: "'가능한 모든 경로를 확인'하는 커버리지는?", options: ["Statement coverage", "Branch coverage", "Path coverage", "Function coverage"], answer: 2, explain: "== 정답: Path coverage" },

  // component-testing
  { kind: "mc", id: "se-q-ct-1", concept: "component-testing", q: "호출하는 컴포넌트가 매개변수를 잘못된 순서로 넘기는 인터페이스 오류는?", options: ["Interface misuse", "Interface misunderstanding", "Timing error", "Stress error"], answer: 0, explain: "== 정답: Interface misuse (오용)" },
  { kind: "mc", id: "se-q-ct-2", concept: "component-testing", q: "호출하는 쪽과 호출되는 쪽의 속도가 달라 낡은 정보에 접근하는 오류는?", options: ["오용", "오해", "타이밍 오류", "분할 오류"], answer: 2, explain: "== 정답: 타이밍 오류" },
  { kind: "mc", id: "se-q-ct-3", concept: "component-testing", q: "인터페이스 테스팅 지침이 아닌 것은?", options: ["매개변수를 범위의 양 극단으로", "포인터 매개변수를 null로", "메시지 전달 시스템에서 스트레스 테스트", "매개변수는 항상 평균값으로만"], answer: 3, explain: "== 정답: 평균값으로만\n공유 메모리 시스템에서는 활성화 순서를 바꿔 본다." },
  { kind: "mc", id: "se-q-ct-4", concept: "component-testing", q: "서브시스템이 다른 서브시스템에 서비스를 요청하는 인터페이스 종류는?", options: ["Parameter interfaces", "Shared memory interfaces", "Procedural interfaces", "Message passing interfaces"], answer: 3, explain: "== 정답: Message passing interfaces" },
  { kind: "ox", id: "se-q-ct-5", concept: "component-testing", q: "컴포넌트 테스팅에서는 컴포넌트 안의 개별 객체 단위 테스트가 이미 끝났다고 가정한다.", answer: true, explain: "== 정답: O" },

  // system-testing
  { kind: "ox", id: "se-q-sy-1", concept: "system-testing", q: "Exhaustive system testing is possible, so testing policies are unnecessary.", answer: false, explain: "== 정답: X\n완전한 시스템 테스트는 불가능 → 필요한 커버리지를 정한 테스트 정책." },
  { kind: "mc", id: "se-q-sy-2", concept: "system-testing", q: "시스템 테스팅이 시험하는 시스템 속성은?", options: ["창발적(emergent) 행동", "단일 메서드의 정확성", "코딩 스타일", "요구사항 문서의 형식"], answer: 0, explain: "== 정답: 창발적 행동" },
  { kind: "mc", id: "se-q-sy-3", concept: "system-testing", q: "유스케이스를 시스템 테스팅의 기초로 쓰면 좋은 이유는?", options: ["유스케이스 하나가 여러 컴포넌트를 부르므로 상호작용이 강제로 일어나서", "코드를 볼 필요가 없어서", "자동으로 통과해서", "단위 테스트를 대신해서"], answer: 0, explain: "== 정답: 첫째\n연결된 시퀀스 다이어그램이 테스트할 상호작용을 문서화한다." },
  { kind: "ox", id: "se-q-sy-4", concept: "system-testing", q: "시스템 테스팅은 한 명의 개발자가 혼자 수행하는 개인 과정이다.", answer: false, explain: "== 정답: X\n여러 팀의 컴포넌트를 통합하므로 **집단(collective)** 과정이다." },
  { kind: "mc", id: "se-q-sy-5", concept: "system-testing", q: "테스트 정책의 예가 아닌 것은?", options: ["메뉴로 접근하는 모든 기능을 테스트", "같은 메뉴의 기능 조합 테스트", "사용자 입력은 올바른 입력과 잘못된 입력 모두로 테스트", "가능한 모든 입력값을 전부 테스트"], answer: 3, explain: "== 정답: 모든 입력 전부\n그건 불가능해서 정책을 만든다." },

  // tdd
  { kind: "mc", id: "se-q-td-1", concept: "tdd", q: "TDD에서 새 기능의 테스트를 처음 실행하면?", options: ["통과한다", "기능을 아직 구현하지 않았으므로 실패한다", "건너뛴다", "컴파일되지 않는다"], answer: 1, explain: "== 정답: 실패한다\n그다음 기능을 구현하고 다시 실행." },
  { kind: "mc", id: "se-q-td-2", concept: "tdd", q: "TDD의 이점이 아닌 것은?", options: ["코드 커버리지", "회귀 테스트 묶음", "디버깅 단순화", "요구사항 도출 불필요"], answer: 3, explain: "== 정답: 요구사항 도출 불필요\n네 이점: 코드 커버리지, 회귀 테스팅, 디버깅 단순화, 시스템 문서화." },
  { kind: "ox", id: "se-q-td-3", concept: "tdd", q: "TDD는 애자일 방법의 일부로 도입되었지만 계획 기반 개발 프로세스에서도 쓸 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "se-q-td-4", concept: "tdd", q: "회귀 테스팅(regression testing)의 정의는?", options: ["새 기능만 테스트", "변경이 이전에 동작하던 코드를 망가뜨리지 않았는지 확인", "사용자 환경에서 테스트", "과부하를 걸어 고장 행동 확인"], answer: 1, explain: "== 정답: 둘째\n변경할 때마다 모든 테스트를 다시 실행하고, 커밋 전에 통과해야 한다." },
  { kind: "ox", id: "se-q-td-5", concept: "tdd", q: "회귀 테스팅은 자동화하든 수동으로 하든 똑같이 비싸다.", answer: false, explain: "== 정답: X\n수동이면 비싸지만 **자동화하면 간단**하다." },
  { kind: "ox", id: "se-q-td-6", concept: "tdd", q: "TDD에서는 현재 코드가 테스트를 통과하지 않아도 다음 증분으로 넘어갈 수 있다.", answer: false, explain: "== 정답: X\n통과하기 전에는 다음 증분으로 넘어가지 않는다." },

  // release-testing
  { kind: "mc", id: "se-q-rt-1", concept: "release-testing", q: "릴리스 테스팅은 보통 어떤 테스트인가?", options: ["화이트박스 — 코드 구조에서 테스트 도출", "블랙박스 — 시스템 명세에서만 테스트 도출", "인스펙션", "단위 테스트"], answer: 1, explain: "== 정답: 블랙박스" },
  { kind: "mc", id: "se-q-rt-2", concept: "release-testing", q: "릴리스 테스팅과 개발 팀의 시스템 테스팅의 차이로 옳은 것은?", options: ["릴리스 테스팅은 개발 팀이 직접 한다", "릴리스 테스팅은 별도 팀이 하고 검증 테스팅(요구사항 만족 확인)이 목적이다", "릴리스 테스팅은 결함 찾기가 목적이다", "차이가 없다"], answer: 1, explain: "== 정답: 둘째\n개발 팀의 시스템 테스팅은 결함 테스팅(버그 찾기)." },
  { kind: "mc", id: "se-q-rt-3", concept: "release-testing", q: "시스템에 일부러 과부하를 걸어 고장 시 행동을 시험하는 것은?", options: ["Stress testing", "Scenario testing", "Regression testing", "Alpha testing"], answer: 0, explain: "== 정답: Stress testing (성능 테스팅의 한 형태)" },
  { kind: "mc", id: "se-q-rt-4", concept: "release-testing", q: "Mentcare 알레르기 요구사항 테스트에서 '경고를 무시하고 처방'하면 확인할 것은?", options: ["경고가 사라지는지", "사용자에게 무시한 이유를 입력하도록 요구하는지", "시스템이 종료되는지", "처방이 자동 취소되는지"], answer: 1, explain: "== 정답: 이유 입력 요구" },
  { kind: "mc", id: "se-q-rt-5", concept: "release-testing", q: "간호사 George의 가정 방문 시나리오로 테스트되는 기능이 아닌 것은?", options: ["로그인 인증", "모바일 기기의 환자 기록 암호화·복호화", "부작용 약 DB와의 연결", "급여 계산"], answer: 3, explain: "== 정답: 급여 계산" },
  { kind: "ox", id: "se-q-rt-6", concept: "release-testing", q: "성능 테스트는 보통 성능이 받아들일 수 없게 될 때까지 부하를 꾸준히 늘려 간다.", answer: true, explain: "== 정답: O" },

  // user-testing
  { kind: "mc", id: "se-q-us2-1", concept: "user-testing", q: "사용자가 개발자의 사이트에서 개발 팀과 함께 테스트하는 것은?", options: ["Alpha testing", "Beta testing", "Acceptance testing", "Release testing"], answer: 0, explain: "== 정답: Alpha testing" },
  { kind: "mc", id: "se-q-us2-2", concept: "user-testing", q: "고객이 시스템을 받아 고객 환경에 배치할 준비가 됐는지 결정하는 테스트는?", options: ["알파 테스팅", "베타 테스팅", "인수 테스팅", "회귀 테스팅"], answer: 2, explain: "== 정답: 인수 테스팅\n주로 맞춤형 시스템." },
  { kind: "mc", id: "se-q-us2-3", concept: "user-testing", q: "인수 테스팅 과정에서 '인수 테스트 실행' 다음 단계는?", options: ["인수 기준 정의", "테스트 결과 협상", "인수 테스팅 계획", "인수 테스트 도출"], answer: 1, explain: "== 정답: 결과 협상 → 수락/거부" },
  { kind: "ox", id: "se-q-us2-4", concept: "user-testing", q: "애자일 방법에서는 별도의 인수 테스팅 과정이 없다.", answer: true, explain: "== 정답: O\n고객이 정의한 테스트가 다른 테스트와 함께 자동 실행된다." },
  { kind: "mc", id: "se-q-us2-5", concept: "user-testing", q: "충분한 시스템·릴리스 테스트 후에도 사용자 테스팅이 꼭 필요한 이유는?", options: ["법으로 정해져 있어서", "사용자 작업 환경의 영향(신뢰성·성능·사용성·견고성)을 테스트 환경에서 재현할 수 없어서", "개발자가 테스트를 싫어해서", "비용이 적게 들어서"], answer: 1, explain: "== 정답: 둘째" },
  { kind: "mc", id: "se-q-us2-6", concept: "user-testing", q: "애자일에서 개발 팀에 들어온 사용자와 관련된 주된 문제는?", options: ["너무 많은 테스트를 쓴다", "그 사용자가 '전형적'이어서 모든 이해당사자를 대표할 수 있는가", "코드를 이해하지 못한다", "자동화를 거부한다"], answer: 1, explain: "== 정답: 둘째" },

  // integration
  { kind: "mc", id: "se-q-ig-1", concept: "integration", q: "테스트하는 모듈을 '호출하는' 간단한 소프트웨어는?", options: ["Stub", "Driver", "Thread", "Filter"], answer: 1, explain: "== 정답: Driver (드라이버)\nStub = 테스트하는 모듈이 호출하는 다른 모듈(대역)." },
  { kind: "mc", id: "se-q-ig-2", concept: "integration", q: "하향식(top-down) 통합에 필요한 것은?", options: ["드라이버", "스텁", "필터", "저장소"], answer: 1, explain: "== 정답: 스텁\n위에서부터 통합하니 아직 없는 아래 모듈을 대역(스텁)으로." },
  { kind: "mc", id: "se-q-ig-3", concept: "integration", q: "오류의 위치와 원인을 찾기 가장 어려운 통합 방식은?", options: ["빅뱅", "하향식", "상향식", "스레드"], answer: 0, explain: "== 정답: 빅뱅 — 모든 모듈을 한 번에 통합" },
  { kind: "mc", id: "se-q-ig-4", concept: "integration", q: "상향식(bottom-up) 통합의 단점은?", options: ["오류 찾기가 어렵다", "초기에 시스템 윤곽이 잡히지 않고 상위 계층의 중요한 인터페이스가 마지막에야 보인다", "스텁이 많이 필요하다", "하위 모듈을 덜 테스트한다"], answer: 1, explain: "== 정답: 둘째" },
  { kind: "mc", id: "se-q-ig-5", concept: "integration", q: "특정 기능을 하는 가장 작은 단위부터 중요한 모듈 순으로 통합해 초기에 윤곽을 만들고 사용자 의견을 빨리 확인하는 방식은?", options: ["빅뱅", "하향식", "상향식", "스레드"], answer: 3, explain: "== 정답: 스레드(thread)" },
  { kind: "mc", id: "se-q-ig-6", concept: "integration", q: "하향식 통합의 장점은?", options: ["중요한 모듈 인터페이스를 일찍 테스트하고 스텁으로 시스템 윤곽을 일찍 구현", "드라이버가 필요 없고 오류 찾기가 쉬움", "모든 모듈을 한 번에 통합", "하위 모듈을 가장 많이 테스트"], answer: 0, explain: "== 정답: 첫째" },
];
