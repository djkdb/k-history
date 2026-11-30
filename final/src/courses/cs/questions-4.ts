import type { Question } from "@/lib/types";

/* pl · swe */
export const QUESTIONS_4: Question[] = [
  // language-levels
  { kind: "mc", id: "cs-q4-ll-1", concept: "language-levels", q: "0과 1의 비트로 CPU 명령을 표현하며 CPU가 직접 실행하는 언어는?", options: ["기계어", "어셈블리어", "고급언어", "SQL"], answer: 0, explain: "== 정답: 기계어" },
  { kind: "mc", id: "cs-q4-ll-2", concept: "language-levels", q: "어셈블리어를 기계어로 번역하는 프로그램은?", options: ["어셈블러", "링커", "로더", "JVM"], answer: 0, explain: "== 정답: 어셈블러" },
  { kind: "mc", id: "cs-q4-ll-3", concept: "language-levels", q: "LOAD price / ADD shipping / STORE total 과 같은 표현을 쓰는 언어는?", options: ["어셈블리어", "기계어", "고급언어", "선언형 언어"], answer: 0, explain: "== 정답: 어셈블리어\n기계어를 사람이 읽기 쉬운 기호로 표현한다." },
  { kind: "ox", id: "cs-q4-ll-4", concept: "language-levels", q: "추상화 수준이 높을수록 하드웨어의 세부 사항이 더 많이 드러난다.", answer: false, explain: "== 정답: X\n추상화 수준이 높을수록 하드웨어 세부가 숨겨지고 사람이 이해하기 쉬워진다." },
  { kind: "ox", id: "cs-q4-ll-5", concept: "language-levels", q: "고급언어로 작성했다면 컴파일러·실행 환경·라이브러리와 관계없이 어디서든 그대로 실행된다.", answer: false, explain: "== 정답: X\n고급언어는 일반적으로 이식성이 높지만 실제로는 컴파일러·실행 환경·라이브러리 지원에 달려 있다." },
  { kind: "short", id: "cs-q4-ll-6", concept: "language-levels", q: "프로그램을 다른 환경으로 옮겨 실행하기 쉬운 정도를 무엇이라 하는가?", answers: ["이식성", "portability"], explain: "== 정답: 이식성" },
  { kind: "ox", id: "cs-q4-ll-7", concept: "language-levels", q: "새로운 언어가 등장하면 기존 언어는 더 이상 쓰이지 않는다.", answer: false, explain: "== 정답: X\n기존 언어도 각자의 목적과 장점으로 계속 쓰인다." },

  // major-languages
  { kind: "mc", id: "cs-q4-ml-1", concept: "major-languages", q: "하드웨어와 메모리를 가깝게 제어하여 운영체제·임베디드에 주로 쓰이는 언어는?", options: ["C", "Python", "JavaScript", "SQL"], answer: 0, explain: "== 정답: C" },
  { kind: "mc", id: "cs-q4-ml-2", concept: "major-languages", q: "클래스 기반이며 JVM에서 실행되고 서버·기업용 응용에 많이 쓰이는 언어는?", options: ["Java", "C", "SQL", "어셈블리어"], answer: 0, explain: "== 정답: Java" },
  { kind: "mc", id: "cs-q4-ml-3", concept: "major-languages", q: "원하는 데이터의 조건과 결과를 기술하여 데이터베이스를 조회·관리하는 언어는?", options: ["SQL", "C++", "Java", "JavaScript"], answer: 0, explain: "== 정답: SQL" },
  { kind: "mc", id: "cs-q4-ml-4", concept: "major-languages", q: "간결한 문법과 풍부한 라이브러리로 데이터 분석·AI·자동화에 많이 쓰이는 언어는?", options: ["Python", "C", "어셈블리어", "SQL"], answer: 0, explain: "== 정답: Python" },
  { kind: "ox", id: "cs-q4-ml-5", concept: "major-languages", q: "C++는 C를 기반으로 확장한 언어로, 성능과 객체지향을 함께 제공한다.", answer: true, explain: "== 정답: O (게임, 성능이 중요한 SW)" },
  { kind: "mc", id: "cs-q4-ml-6", concept: "major-languages", q: "웹 브라우저와 서버에서 사용되어 웹 페이지 동작을 만드는 언어는?", options: ["JavaScript", "SQL", "C", "어셈블리어"], answer: 0, explain: "== 정답: JavaScript" },

  // language-classification
  { kind: "mc", id: "cs-q4-lc-1", concept: "language-classification", q: "'절차와 결과 중 무엇을 기술하는가'에 따른 분류는?", options: ["명령형·선언형", "절차지향·객체지향", "기계어·고급언어", "컴파일러·인터프리터"], answer: 0, explain: "== 정답: 명령형·선언형 (동작 기술 방식)" },
  { kind: "mc", id: "cs-q4-lc-2", concept: "language-classification", q: "'프로그램을 무엇을 중심으로 구성하는가'에 따른 분류는?", options: ["절차지향·객체지향", "명령형·선언형", "기계어·어셈블리어", "컴파일러·인터프리터"], answer: 0, explain: "== 정답: 절차지향·객체지향 (프로그램 구성 방식)" },
  { kind: "ox", id: "cs-q4-lc-3", concept: "language-classification", q: "하나의 언어는 여러 분류 기준 가운데 오직 하나의 분류에만 속한다.", answer: false, explain: "== 정답: X\n예: C++·Python은 절차지향과 객체지향을 모두 지원한다." },
  { kind: "ox", id: "cs-q4-lc-4", concept: "language-classification", q: "절차지향과 객체지향은 모두 명령형으로 구현할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q4-lc-5", concept: "language-classification", q: "컴파일러를 쓰는지 인터프리터를 쓰는지는 무엇에 따라 달라지는가?", options: ["언어의 구현 환경", "CPU 클럭", "변수 이름", "주석의 양"], answer: 0, explain: "== 정답: 언어의 구현 환경" },

  // paradigms
  { kind: "mc", id: "cs-q4-pd-1", concept: "paradigms", q: "SELECT name FROM students WHERE score >= 80; 은 어떤 방식의 대표 예인가?", options: ["선언형", "명령형", "절차지향", "기계어"], answer: 0, explain: "== 정답: 선언형\n필요한 결과만 기술하고 처리 방법은 DBMS에 맡긴다." },
  { kind: "mc", id: "cs-q4-pd-2", concept: "paradigms", q: "명령형 방식이 기술하는 것은?", options: ["어떤 명령을 어떤 순서로 수행할지(어떻게)", "필요한 결과만(무엇을)", "객체의 상속 관계만", "하드웨어 회로도"], answer: 0, explain: "== 정답: 어떻게 — 명령과 순서" },
  { kind: "mc", id: "cs-q4-pd-3", concept: "paradigms", q: "Stack s; init(&s); push(&s, 10); 처럼 함수가 전달받은 구조체의 데이터를 처리하는 방식은?", options: ["절차지향", "객체지향", "선언형", "함수형"], answer: 0, explain: "== 정답: 절차지향" },
  { kind: "mc", id: "cs-q4-pd-4", concept: "paradigms", q: "s.push(10); 처럼 메서드가 호출한 객체의 데이터를 처리하는 방식은?", options: ["객체지향", "절차지향", "선언형", "어셈블리"], answer: 0, explain: "== 정답: 객체지향" },
  { kind: "ox", id: "cs-q4-pd-5", concept: "paradigms", q: "한 프로그램에서 객체지향 코드와 SQL을 함께 사용할 수 없다.", answer: false, explain: "== 정답: X\n방식들은 서로 배타적이지 않고 함께 쓸 수 있다." },
  { kind: "ox", id: "cs-q4-pd-6", concept: "paradigms", q: "절차지향은 명령형의 대표적인 방식이다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q4-pd-7", concept: "paradigms", q: "여러 장치의 상태와 기능을 함께 관리하는 프로그램에 특히 어울리는 방식은?", options: ["객체지향", "선언형", "기계어", "어셈블리어"], answer: 0, explain: "== 정답: 객체지향\n센서 값 읽기 → 계산 → 출력 같은 순서 처리는 절차지향, 조건 조회는 선언형(SQL)." },

  // c-build
  { kind: "mc", id: "cs-q4-cb-1", concept: "c-build", q: "C 프로그램 생성 과정의 올바른 순서는?", options: ["전처리 → 컴파일 → 어셈블 → 링킹 → 로딩", "컴파일 → 전처리 → 링킹 → 어셈블 → 로딩", "전처리 → 링킹 → 컴파일 → 어셈블 → 로딩", "로딩 → 전처리 → 컴파일 → 어셈블 → 링킹"], answer: 0, explain: "== 정답: 전처리 → 컴파일 → 어셈블 → 링킹 → 로딩" },
  { kind: "mc", id: "cs-q4-cb-2", concept: "c-build", q: "#include로 헤더 파일 내용을 삽입하고 #define을 치환하는 단계는?", options: ["전처리", "컴파일", "링킹", "로딩"], answer: 0, explain: "== 정답: 전처리" },
  { kind: "mc", id: "cs-q4-cb-3", concept: "c-build", q: "main.c에서 호출한 printf()의 구현을 라이브러리에서 연결해 실행 파일을 만드는 것은?", options: ["링커", "전처리기", "컴파일러", "로더"], answer: 0, explain: "== 정답: 링커 — 외부 함수 참조 해결" },
  { kind: "mc", id: "cs-q4-cb-4", concept: "c-build", q: "실행 파일의 코드와 데이터를 메모리에 적재하는 것은?", options: ["운영체제의 로더", "링커", "어셈블러", "전처리기"], answer: 0, explain: "== 정답: 로더 (로딩)" },
  { kind: "ox", id: "cs-q4-cb-5", concept: "c-build", q: "목적 파일은 그 자체로 완성된 실행 파일이다.", answer: false, explain: "== 정답: X\n목적 파일은 기계어 + 다른 함수·변수에 연결하기 위한 정보이며, 링킹을 거쳐야 실행 파일이 된다." },
  { kind: "mc", id: "cs-q4-cb-6", concept: "c-build", q: "문법과 자료형을 검사하고 대상 CPU용 어셈블리 코드를 생성하는 단계는?", options: ["컴파일", "전처리", "링킹", "로딩"], answer: 0, explain: "== 정답: 컴파일" },
  { kind: "short", id: "cs-q4-cb-7", concept: "c-build", q: "어셈블 단계에서 만들어지는, 기계어와 연결 정보를 담은 파일은?", answers: ["목적 파일", "목적파일", "오브젝트 파일", "object file"], explain: "== 정답: 목적 파일" },
  { kind: "ox", id: "cs-q4-cb-8", concept: "c-build", q: "링킹은 실행 파일을 만드는 과정이고, 로딩은 실행을 위해 메모리에 적재하는 과정이다.", answer: true, explain: "== 정답: O" },

  // python-java-exec
  { kind: "mc", id: "cs-q4-pj-1", concept: "python-java-exec", q: "Java 소스코드를 바이트코드(.class)로 컴파일하는 것은?", options: ["javac", "JVM", "PVM", "GCC"], answer: 0, explain: "== 정답: javac" },
  { kind: "mc", id: "cs-q4-pj-2", concept: "python-java-exec", q: "CPython에서 바이트코드를 해석하여 실행하는 것은?", options: ["PVM", "javac", "링커", "GCC"], answer: 0, explain: "== 정답: PVM (Python Virtual Machine)" },
  { kind: "mc", id: "cs-q4-pj-3", concept: "python-java-exec", q: "JVM이 실행 중 바이트코드의 일부를 기계어로 바꾸는 데 쓰는 것은?", options: ["JIT 컴파일러", "전처리기", "어셈블러", "로더"], answer: 0, explain: "== 정답: JIT(Just-In-Time) 컴파일러" },
  { kind: "ox", id: "cs-q4-pj-4", concept: "python-java-exec", q: "바이트코드는 CPU가 직접 실행하는 기계어이다.", answer: false, explain: "== 정답: X\n바이트코드는 가상 머신을 위한 중간 코드다." },
  { kind: "ox", id: "cs-q4-pj-5", concept: "python-java-exec", q: "Java가 플랫폼에 독립적인 이유는 JVM 자체가 모든 OS·CPU에서 동일한 하나의 프로그램이기 때문이다.", answer: false, explain: "== 정답: X\n표준 바이트코드를 각 플랫폼의 호환 JVM이 실행하기 때문이다. JVM 자체는 OS·CPU에 종속된다." },
  { kind: "mc", id: "cs-q4-pj-6", concept: "python-java-exec", q: "Python의 플랫폼 독립성에 대한 설명으로 옳은 것은?", options: ["같은 소스코드를 각 플랫폼에 설치된 인터프리터로 실행한다", "Python 인터프리터는 플랫폼에 종속되지 않는다", "Python은 항상 기계어로 컴파일되어 배포된다", "Python은 JVM 위에서만 실행된다"], answer: 0, explain: "== 정답: 같은 소스코드 + 플랫폼별 인터프리터\n인터프리터 자체는 OS·CPU에 종속." },
  { kind: "mc", id: "cs-q4-pj-7", concept: "python-java-exec", q: "Java와 CPython의 실행 구조 차이로 옳은 것은?", options: ["Java는 컴파일러(javac)와 JVM이 구분되고, CPython은 인터프리터 내부에 바이트코드 컴파일 기능이 포함된다", "Java는 바이트코드를 쓰지 않는다", "CPython은 바이트코드를 쓰지 않는다", "둘 다 링커로 실행 파일을 만든다"], answer: 0, explain: "== 정답: Java는 javac와 JVM이 분리, CPython은 컴파일·실행 기능을 함께 포함" },
  { kind: "short", id: "cs-q4-pj-8", concept: "python-java-exec", q: "CPython이 바이트코드를 저장할 수 있는 파일의 확장자는?", answers: [".pyc", "pyc"], explain: "== 정답: .pyc" },

  // compiler-interpreter
  { kind: "mc", id: "cs-q4-ci-1", concept: "compiler-interpreter", q: "명령어를 하나씩 해석하여 실행하는 것은?", options: ["인터프리터", "컴파일러", "링커", "어셈블러"], answer: 0, explain: "== 정답: 인터프리터" },
  { kind: "ox", id: "cs-q4-ci-2", concept: "compiler-interpreter", q: "컴파일러는 항상 기계어만 생성한다.", answer: false, explain: "== 정답: X\njavac는 바이트코드를 생성한다." },
  { kind: "mc", id: "cs-q4-ci-3", concept: "compiler-interpreter", q: "인터프리터의 사례로 옳은 것은?", options: ["JVM 내부 인터프리터", "GCC", "javac", "링커"], answer: 0, explain: "== 정답: JVM 내부 인터프리터 (CPython의 PVM도 해당)" },
  { kind: "ox", id: "cs-q4-ci-4", concept: "compiler-interpreter", q: "하나의 실행 환경에서 컴파일러와 인터프리터 방식을 함께 쓸 수 있다.", answer: true, explain: "== 정답: O\n예: JVM은 인터프리터 + JIT 컴파일러." },

  // oop-basics
  { kind: "mc", id: "cs-q4-ob-1", concept: "oop-basics", q: "객체가 가질 데이터와 기능을 정의한 사용자 정의 자료형은?", options: ["클래스", "객체", "메서드", "포인터"], answer: 0, explain: "== 정답: 클래스" },
  { kind: "mc", id: "cs-q4-ob-2", concept: "oop-basics", q: "Stack s1, s2; s1.push(10); s2.push(20); s2.push(30); 후 s1의 top 값은? (초기 top = −1)", options: ["0", "1", "2", "−1"], answer: 0, explain: "== 정답: 0\ns1에는 10 하나만 들어 있다. s2: [20, 30], top 1." },
  { kind: "ox", id: "cs-q4-ob-3", concept: "oop-basics", q: "같은 클래스로 만든 두 객체는 데이터를 공유하므로 한쪽을 바꾸면 다른 쪽도 바뀐다.", answer: false, explain: "== 정답: X\n같은 클래스의 객체라도 각자 독립적인 상태를 가진다." },
  { kind: "mc", id: "cs-q4-ob-4", concept: "oop-basics", q: "Python에서 객체의 초기 상태를 설정하는 메서드는?", options: ["__init__()", "main()", "printf()", "new()"], answer: 0, explain: "== 정답: __init__()\nC++·Java는 생성자." },
  { kind: "mc", id: "cs-q4-ob-5", concept: "oop-basics", q: "스택 클래스에서 data[], top 처럼 객체의 상태를 저장하는 변수는?", options: ["데이터 멤버", "메서드", "생성자", "인터페이스"], answer: 0, explain: "== 정답: 데이터 멤버\npush(), pop()은 메서드." },
  { kind: "short", id: "cs-q4-ob-6", concept: "oop-basics", q: "C++·Java에서 객체를 생성할 때 초기 상태를 설정하는 특별한 메서드는?", answers: ["생성자", "constructor"], explain: "== 정답: 생성자" },

  // oop-pillars
  { kind: "mc", id: "cs-q4-op-1", concept: "oop-pillars", q: "데이터와 관련 메서드를 하나의 클래스로 묶는 것은?", options: ["캡슐화", "상속", "다형성", "링킹"], answer: 0, explain: "== 정답: 캡슐화" },
  { kind: "mc", id: "cs-q4-op-2", concept: "oop-pillars", q: "LaserPrinter가 Printer의 connect()를 물려받고 check_toner()를 추가하는 것은?", options: ["상속", "캡슐화", "선언형", "전처리"], answer: 0, explain: "== 정답: 상속" },
  { kind: "mc", id: "cs-q4-op-3", concept: "oop-pillars", q: "Printer* p가 LaserPrinter 객체를 가리킬 때 p->print_page()가 'laser print'를 출력하는 성질은?", options: ["다형성", "캡슐화", "모듈화", "이식성"], answer: 0, explain: "== 정답: 다형성\n같은 호출이 실제 객체에 따라 다르게 동작한다." },
  { kind: "mc", id: "cs-q4-op-4", concept: "oop-pillars", q: "private인 top에 대해 외부에서 s.top = 100; 을 실행하면?", options: ["접근 오류가 발생한다", "top이 100이 된다", "스택이 비워진다", "자동으로 push가 호출된다"], answer: 0, explain: "== 정답: 접근 오류\n접근 제어로 외부의 직접 접근을 제한한다." },
  { kind: "short", id: "cs-q4-op-5", concept: "oop-pillars", q: "자식 클래스가 부모 클래스의 메서드를 새로운 동작으로 다시 구현하는 것은?", answers: ["오버라이딩", "메서드 재정의", "재정의", "overriding"], explain: "== 정답: 오버라이딩(메서드 재정의)" },
  { kind: "ox", id: "cs-q4-op-6", concept: "oop-pillars", q: "상속은 '기존 종류의 한 종류(is-a)' 관계에 적합하다.", answer: true, explain: "== 정답: O\n레이저 프린터는 프린터의 한 종류." },
  { kind: "ox", id: "cs-q4-op-7", concept: "oop-pillars", q: "Stack::push가 if (top == 2) return false; 로 가득 찬 상태를 검사하는 것은 상속의 예이다.", answer: false, explain: "== 정답: X\n내부 데이터를 메서드로만 다루게 하는 캡슐화·접근 제어의 예다." },
  { kind: "short", id: "cs-q4-op-8", concept: "oop-pillars", q: "C++에서 다형성을 위해 부모 클래스의 메서드 앞에 붙이는 키워드는?", answers: ["virtual"], explain: "== 정답: virtual" },

  // oop-languages
  { kind: "mc", id: "cs-q4-ol-1", concept: "oop-languages", q: "Java에서 Student 객체를 생성하는 표현은?", options: ["new Student()", "Student s;", "Student()", "struct Student"], answer: 0, explain: "== 정답: new Student()\nC++: Student s; / Python: Student()" },
  { kind: "ox", id: "cs-q4-ol-2", concept: "oop-languages", q: "Python에서 이름 앞에 __를 붙이면 외부 접근이 완전히 차단된다.", answer: false, explain: "== 정답: X\n이름을 변환해 의도치 않은 접근을 어렵게 하지만 완전히 차단하지는 않는다." },
  { kind: "mc", id: "cs-q4-ol-3", concept: "oop-languages", q: "Python에서 이름 앞의 _ 하나가 나타내는 것은?", options: ["내부용이라는 관례", "완전한 private", "상수", "정적 메서드"], answer: 0, explain: "== 정답: 내부용이라는 관례" },
  { kind: "ox", id: "cs-q4-ol-4", concept: "oop-languages", q: "C++·Java는 private 등으로 클래스 외부의 직접 접근을 제한할 수 있다.", answer: true, explain: "== 정답: O" },

  // python-ai
  { kind: "mc", id: "cs-q4-pa-1", concept: "python-ai", q: "배열과 수치 계산 기능을 제공하는 Python 라이브러리는?", options: ["NumPy", "PyTorch", "scikit-learn", "GCC"], answer: 0, explain: "== 정답: NumPy" },
  { kind: "mc", id: "cs-q4-pa-2", concept: "python-ai", q: "신경망 모델의 학습·예측에 쓰이는 Python 라이브러리는?", options: ["PyTorch", "NumPy", "javac", "SQL"], answer: 0, explain: "== 정답: PyTorch\nscikit-learn은 머신러닝 모델 학습·예측." },
  { kind: "mc", id: "cs-q4-pa-3", concept: "python-ai", q: "AI가 작성한 코드의 검증 과정 순서로 옳은 것은?", options: ["요구사항 확인 → 코드 검토 → 실행·테스트 → 오류 수정", "실행·테스트 → 요구사항 확인 → 오류 수정 → 코드 검토", "오류 수정 → 코드 검토 → 요구사항 확인 → 실행·테스트", "코드 검토 → 오류 수정 → 요구사항 확인 → 실행·테스트"], answer: 0, explain: "== 정답: 요구사항 확인 → 코드 검토 → 실행·테스트 → 오류 수정" },
  { kind: "ox", id: "cs-q4-pa-4", concept: "python-ai", q: "AI가 생성한 코드는 오류가 없으므로 개발자가 검증할 필요가 없다.", answer: false, explain: "== 정답: X\n오류가 있을 수 있어 개발자의 검증이 필요하다." },
  { kind: "ox", id: "cs-q4-pa-5", concept: "python-ai", q: "Python은 변수의 자료형을 미리 선언하지 않아도 사용할 수 있다.", answer: true, explain: "== 정답: O (values = [10, 20, 30])" },
  { kind: "mc", id: "cs-q4-pa-6", concept: "python-ai", q: "스택 코드 검증에서 '가득 찬 스택에 삽입, 빈 스택에서 삭제'를 확인하는 것은?", options: ["경계 조건 확인", "정상 동작 확인", "문법 검사", "배포 확인"], answer: 0, explain: "== 정답: 경계 조건" },

  // program-vs-software-cs
  { kind: "mc", id: "cs-q4-ps-1", concept: "program-vs-software-cs", q: "소프트웨어에 대한 설명으로 옳은 것은?", options: ["프로그램과 사용에 필요한 데이터·설정·문서 등을 포함한다", "실행 코드만을 뜻한다", "하드웨어의 일부다", "문서는 포함하지 않는다"], answer: 0, explain: "== 정답: 프로그램 + 데이터·설정·문서" },
  { kind: "mc", id: "cs-q4-ps-2", concept: "program-vs-software-cs", q: "소프트웨어가 복잡해지면서 개발 지연·비용 초과·품질 문제가 나타난 현상은?", options: ["소프트웨어 위기", "소프트웨어 재사용", "지속적 통합", "회귀"], answer: 0, explain: "== 정답: 소프트웨어 위기" },
  { kind: "short", id: "cs-q4-ps-3", concept: "program-vs-software-cs", q: "소프트웨어 위기가 주목받기 시작한 시기는? (예: 1980년대 초반)", answers: ["1960년대 후반", "1960년대후반", "60년대 후반"], explain: "== 정답: 1960년대 후반" },
  { kind: "ox", id: "cs-q4-ps-4", concept: "program-vs-software-cs", q: "프로그램이 정상적으로 실행되기만 하면 사용자의 문제는 항상 해결된다.", answer: false, explain: "== 정답: X\n요구를 잘못 이해하면 정상 실행돼도 문제를 해결하지 못한다." },
  { kind: "mc", id: "cs-q4-ps-5", concept: "program-vs-software-cs", q: "소프트웨어공학의 목표가 아닌 것은?", options: ["개발자 개인의 경험에만 의존한다", "기능·품질 기준을 충족한다", "일정·비용·인력 안에서 개발한다", "오류와 새 요구에 대응한다"], answer: 0, explain: "== 정답: 개인 경험에만 의존 ✗\n공학적 접근은 정해진 절차와 기준으로 일한다." },

  // sw-lifecycle
  { kind: "mc", id: "cs-q4-lf-1", concept: "sw-lifecycle", q: "소프트웨어 수명주기의 순서로 옳은 것은?", options: ["요구사항 분석 → 설계 → 구현 → 테스트 → 배포 → 운영·유지보수", "설계 → 요구사항 분석 → 구현 → 배포 → 테스트 → 운영", "구현 → 테스트 → 설계 → 요구사항 분석 → 배포 → 운영", "요구사항 분석 → 구현 → 설계 → 배포 → 테스트 → 운영"], answer: 0, explain: "== 정답: 요구사항 분석 → 설계 → 구현 → 테스트 → 배포 → 운영·유지보수" },
  { kind: "mc", id: "cs-q4-lf-2", concept: "sw-lifecycle", q: "요구사항 분석 단계의 결과물은?", options: ["요구사항 명세서", "설계 문서", "운영 기록", "배포된 소프트웨어"], answer: 0, explain: "== 정답: 요구사항 명세서" },
  { kind: "mc", id: "cs-q4-lf-3", concept: "sw-lifecycle", q: "'어떻게 만들까?'에 답하며 데이터 구조·모듈·인터페이스를 정하는 단계는?", options: ["설계", "요구사항 분석", "배포", "운영"], answer: 0, explain: "== 정답: 설계" },
  { kind: "ox", id: "cs-q4-lf-4", concept: "sw-lifecycle", q: "수명주기의 각 단계는 한 번씩만 수행되며 이전 단계로 돌아갈 수 없다.", answer: false, explain: "== 정답: X\n결과를 확인하고 필요하면 이전 단계로 돌아가 수정하며, 검토·수정을 반복할 수 있다." },
  { kind: "mc", id: "cs-q4-lf-5", concept: "sw-lifecycle", q: "사용 중 오류·성능을 확인하고 장애에 대응하며 데이터를 백업하는 단계는?", options: ["운영", "설계", "구현", "요구사항 분석"], answer: 0, explain: "== 정답: 운영 (결과물: 운영 기록)" },

  // requirements-cs
  { kind: "mc", id: "cs-q4-rq-1", concept: "requirements-cs", q: "'도서 1,000건에서 검색 결과를 1초 이내에 보여준다'는 어떤 요구사항인가?", options: ["비기능 요구사항(성능)", "기능 요구사항", "설계 문서", "인터페이스"], answer: 0, explain: "== 정답: 비기능 요구사항 — 성능" },
  { kind: "mc", id: "cs-q4-rq-2", concept: "requirements-cs", q: "'도서 번호로 도서를 검색한다'는 어떤 요구사항인가?", options: ["기능 요구사항", "비기능 요구사항", "환경 제약", "신뢰성 요구"], answer: 0, explain: "== 정답: 기능 요구사항 — 무엇을 해야 하는가" },
  { kind: "ox", id: "cs-q4-rq-3", concept: "requirements-cs", q: "'대출을 잘 처리한다'는 성공 기준이 명확하여 그대로 테스트 기준으로 쓰기 좋다.", answer: false, explain: "== 정답: X\n모호한 요구라 검증 가능한 문장으로 바꿔야 한다." },
  { kind: "mc", id: "cs-q4-rq-4", concept: "requirements-cs", q: "'이미 대출 중인 도서'의 대출 요청에 대한 검증 가능한 요구사항은?", options: ["거절 안내를 표시하고 도서 상태를 유지한다", "빠르게 처리한다", "잘 처리한다", "적절히 처리한다"], answer: 0, explain: "== 정답: 거절 안내 + 상태 유지" },
  { kind: "ox", id: "cs-q4-rq-5", concept: "requirements-cs", q: "요구사항 명세서는 이후 설계와 테스트의 기준이 된다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q4-rq-6", concept: "requirements-cs", q: "'저장된 대출 기록은 프로그램을 다시 실행해도 유지된다'는 비기능 요구사항 중 무엇인가?", options: ["신뢰성", "성능", "환경 제약", "기능"], answer: 0, explain: "== 정답: 신뢰성" },

  // design-modularity
  { kind: "mc", id: "cs-q4-dm-1", concept: "design-modularity", q: "프로그램을 역할별로 나누어 이해·수정·테스트하기 쉽게 하는 것은?", options: ["모듈화", "배포", "회귀 테스트", "링킹"], answer: 0, explain: "== 정답: 모듈화" },
  { kind: "mc", id: "cs-q4-dm-2", concept: "design-modularity", q: "C에서 int borrowBook(int id); (성공 1, 실패 0) 같은 함수 원형과 동작 약속에 해당하는 것은?", options: ["인터페이스", "목적 파일", "프로토타입", "스프린트"], answer: 0, explain: "== 정답: 인터페이스" },
  { kind: "ox", id: "cs-q4-dm-3", concept: "design-modularity", q: "인터페이스 약속을 유지하면 모듈의 내부 코드를 바꿔도 다른 모듈의 수정이 줄어든다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q4-dm-4", concept: "design-modularity", q: "컴파일에 성공했다면 요구사항을 충족한 것이다.", answer: false, explain: "== 정답: X\n컴파일 성공만으로는 요구사항 충족 여부를 알 수 없어 테스트가 필요하다." },
  { kind: "mc", id: "cs-q4-dm-5", concept: "design-modularity", q: "구현 단계의 좋은 습관이 아닌 것은?", options: ["변수 이름을 a, b처럼 짧게만 짓는다", "의미 있는 이름(bookId)을 쓴다", "반복 처리는 함수로 만든다", "이해하기 어려운 이유는 주석으로 남긴다"], answer: 0, explain: "== 정답: a, b 같은 이름 ✗" },

  // test-deploy-maintain
  { kind: "mc", id: "cs-q4-td-1", concept: "test-deploy-maintain", q: "테스트의 예상 결과를 정하는 기준은?", options: ["요구사항", "이미 작성한 코드", "컴파일러 경고", "개발자의 기분"], answer: 0, explain: "== 정답: 요구사항" },
  { kind: "mc", id: "cs-q4-td-2", concept: "test-deploy-maintain", q: "새 OS나 파일 형식에 맞게 프로그램을 수정하는 유지보수 유형은?", options: ["환경 변화 대응", "오류 수정", "기능·성능 개선", "문제 예방"], answer: 0, explain: "== 정답: 환경 변화 대응" },
  { kind: "mc", id: "cs-q4-td-3", concept: "test-deploy-maintain", q: "복잡한 코드를 정리하고 누락된 테스트를 보완하는 유지보수 유형은?", options: ["문제 예방", "오류 수정", "환경 변화 대응", "기능·성능 개선"], answer: 0, explain: "== 정답: 문제 예방" },
  { kind: "mc", id: "cs-q4-td-4", concept: "test-deploy-maintain", q: "예약 기능 추가, 검색 시간 단축은 어떤 유지보수 유형인가?", options: ["기능·성능 개선", "오류 수정", "문제 예방", "환경 변화 대응"], answer: 0, explain: "== 정답: 기능·성능 개선" },
  { kind: "ox", id: "cs-q4-td-5", concept: "test-deploy-maintain", q: "배포할 때는 문제가 생기면 이전 버전으로 되돌릴 방법을 준비해야 한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q4-td-6", concept: "test-deploy-maintain", q: "개발자 PC에서 잘 동작했다면 실제 사용 컴퓨터에서는 다시 확인할 필요가 없다.", answer: false, explain: "== 정답: X\n실행 환경·설정·데이터가 달라 실제 환경에서 다시 확인해야 한다." },
  { kind: "mc", id: "cs-q4-td-7", concept: "test-deploy-maintain", q: "'학생 1명당 최대 3권' 요구가 추가될 때 함께 검토할 대상이 아닌 것은?", options: ["CPU의 명령어 집합", "학생별 대출 기록(데이터)", "3권째 허용·4권째 거절 테스트", "거절 안내 메시지·문서"], answer: 0, explain: "== 정답: CPU 명령어 집합 ✗\n데이터·처리 규칙·테스트·문서를 함께 수정한다." },

  // process-models
  { kind: "mc", id: "cs-q4-pm-1", concept: "process-models", q: "'검색 → 검색+대출 → 검색+대출+반납'처럼 기능을 단계별로 추가하는 모델은?", options: ["점진적 모델", "반복적 모델", "폭포수 모델", "프로토타입"], answer: 0, explain: "== 정답: 점진적(incremental)" },
  { kind: "mc", id: "cs-q4-pm-2", concept: "process-models", q: "'기본 검색 → 검색 방식 개선 → 성능 개선'처럼 기존 기능을 여러 번 개선하는 모델은?", options: ["반복적 모델", "점진적 모델", "폭포수 모델", "DevOps"], answer: 0, explain: "== 정답: 반복적(iterative)" },
  { kind: "mc", id: "cs-q4-pm-3", concept: "process-models", q: "폭포수 모델의 한계는?", options: ["요구 오류·변경을 늦게 발견하면 이전 작업을 다시 해야 한다", "계획을 세울 수 없다", "단계 구분이 없다", "결과 파악이 어렵다"], answer: 0, explain: "== 정답: 늦은 발견 시 재작업\n장점은 계획·결과 파악이 쉽다는 것." },
  { kind: "mc", id: "cs-q4-pm-4", concept: "process-models", q: "요구사항이 불명확할 때 일부 화면·기능을 먼저 만들어 사용자 의견을 확인하는 방법은?", options: ["프로토타입", "폭포수", "회귀 테스트", "병합"], answer: 0, explain: "== 정답: 프로토타입(시제품)" },
  { kind: "ox", id: "cs-q4-pm-5", concept: "process-models", q: "임시로 만든 프로토타입은 검토 없이 그대로 최종 제품으로 쓰는 것이 바람직하다.", answer: false, explain: "== 정답: X\n품질·유지보수 문제가 생길 수 있다." },
  { kind: "ox", id: "cs-q4-pm-6", concept: "process-models", q: "반복적 방식과 점진적 방식은 함께 사용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q4-pm-7", concept: "process-models", q: "요구가 크게 바뀌지 않고 단계별 검토가 중요한 프로젝트에 적합한 모델은?", options: ["폭포수 모델", "프로토타입", "점진적 모델", "반복적 모델"], answer: 0, explain: "== 정답: 폭포수 모델" },

  // agile-scrum-devops
  { kind: "mc", id: "cs-q4-ag-1", concept: "agile-scrum-devops", q: "스크럼에서 '한 달 이하의 고정된 개발 주기'를 뜻하는 용어는?", options: ["스프린트", "리뷰", "회고", "작업 목록"], answer: 0, explain: "== 정답: 스프린트 (예: 2주)" },
  { kind: "mc", id: "cs-q4-ag-2", concept: "agile-scrum-devops", q: "팀의 작업 방식을 돌아보고 개선점을 정하는 스크럼 활동은?", options: ["회고", "리뷰", "스프린트 계획", "배포"], answer: 0, explain: "== 정답: 회고\n리뷰는 결과를 사용자와 확인." },
  { kind: "mc", id: "cs-q4-ag-3", concept: "agile-scrum-devops", q: "코드 변경을 자주 합치고 자동으로 빌드·테스트하는 것은?", options: ["CI(지속적 통합)", "CD(지속적 배포)", "폭포수", "회고"], answer: 0, explain: "== 정답: CI" },
  { kind: "mc", id: "cs-q4-ag-4", concept: "agile-scrum-devops", q: "검증 기준을 통과하면 운영 환경까지 자동으로 배포하는 것은?", options: ["지속적 배포(CD)", "지속적 제공(CD)", "지속적 통합(CI)", "프로토타입"], answer: 0, explain: "== 정답: 지속적 배포\n지속적 제공은 언제든 배포할 수 있게 준비까지." },
  { kind: "ox", id: "cs-q4-ag-5", concept: "agile-scrum-devops", q: "애자일에서는 변화에 대응하므로 계획·문서·테스트가 전혀 필요 없다.", answer: false, explain: "== 정답: X\n계획·문서·테스트도 필요하며 변경에 맞춰 수정한다." },
  { kind: "mc", id: "cs-q4-ag-6", concept: "agile-scrum-devops", q: "애자일 원칙으로 옳은 것은?", options: ["상세 문서보다 작동하는 기능", "소통보다 도구와 절차", "지속적 협력보다 계약 협상", "변화 대응보다 계획 고수"], answer: 0, explain: "== 정답: 상세 문서보다 작동하는 기능" },
  { kind: "short", id: "cs-q4-ag-7", concept: "agile-scrum-devops", q: "개발(Development)과 운영(Operations)이 협력하여 배포·개선하는 방식은?", answers: ["DevOps", "devops", "데브옵스"], explain: "== 정답: DevOps" },
  { kind: "ox", id: "cs-q4-ag-8", concept: "agile-scrum-devops", q: "스크럼의 리뷰는 팀원끼리 일하는 방식을 반성하는 시간이다.", answer: false, explain: "== 정답: X\n그것은 회고. 리뷰는 결과를 사용자와 확인하고 다음 작업을 논의한다." },

  // sw-quality-testing
  { kind: "mc", id: "cs-q4-qt-1", concept: "sw-quality-testing", q: "허용 범위가 1~100일 때 경계값 테스트에서 거절되어야 하는 값은?", options: ["0과 101", "1과 100", "2와 99", "50과 51"], answer: 0, explain: "== 정답: 0, 101\n허용: 1, 2, 99, 100" },
  { kind: "mc", id: "cs-q4-qt-2", concept: "sw-quality-testing", q: "테스트 수준의 순서로 옳은 것은?", options: ["단위 → 통합 → 시스템 → 인수", "통합 → 단위 → 인수 → 시스템", "시스템 → 단위 → 통합 → 인수", "인수 → 시스템 → 통합 → 단위"], answer: 0, explain: "== 정답: 단위 → 통합 → 시스템 → 인수" },
  { kind: "mc", id: "cs-q4-qt-3", concept: "sw-quality-testing", q: "내부 코드 대신 요구사항을 기준으로 입력과 출력을 확인하는 테스트 관점은?", options: ["블랙박스", "화이트박스", "단위 테스트", "회귀 테스트"], answer: 0, explain: "== 정답: 블랙박스" },
  { kind: "mc", id: "cs-q4-qt-4", concept: "sw-quality-testing", q: "대출 한도를 바꾼 뒤 검색·반납·저장 기능도 다시 테스트하는 것은?", options: ["회귀 테스트", "인수 테스트", "경계값 테스트", "프로토타입"], answer: 0, explain: "== 정답: 회귀 테스트" },
  { kind: "mc", id: "cs-q4-qt-5", concept: "sw-quality-testing", q: "사용자의 실제 업무 요구를 충족하는지 확인하는 테스트 수준은?", options: ["인수 테스트", "단위 테스트", "통합 테스트", "화이트박스"], answer: 0, explain: "== 정답: 인수 테스트" },
  { kind: "mc", id: "cs-q4-qt-6", concept: "sw-quality-testing", q: "'대출 한도 규칙을 한 함수에서 수정할 수 있다'는 어떤 품질 기준인가?", options: ["유지보수성", "보안", "사용성", "기능 적합성"], answer: 0, explain: "== 정답: 유지보수성" },
  { kind: "ox", id: "cs-q4-qt-7", concept: "sw-quality-testing", q: "함수별 단위 테스트를 모두 통과했다면 모듈 연결과 전체 동작은 따로 확인할 필요가 없다.", answer: false, explain: "== 정답: X\n통합·시스템 테스트로 연결과 전체를 따로 확인한다." },
  { kind: "ox", id: "cs-q4-qt-8", concept: "sw-quality-testing", q: "같은 함수에 블랙박스와 화이트박스 테스트를 모두 적용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q4-qt-9", concept: "sw-quality-testing", q: "품질은 최종 테스트 단계에서만 고려하면 된다.", answer: false, explain: "== 정답: X\n요구사항과 설계 단계부터 고려한다." },
  { kind: "mc", id: "cs-q4-qt-10", concept: "sw-quality-testing", q: "내부 코드의 조건·반복·실행 경로를 확인하는 테스트 관점은?", options: ["화이트박스", "블랙박스", "인수 테스트", "회귀 테스트"], answer: 0, explain: "== 정답: 화이트박스" },
  { kind: "short", id: "cs-q4-qt-11", concept: "sw-quality-testing", q: "대출 한도가 3권일 때 '허용'되어야 하는 마지막 권수는? (숫자만)", answers: ["3"], explain: "== 정답: 3\n3권째 허용, 4권째 거절." },

  // collaboration
  { kind: "mc", id: "cs-q4-co-1", concept: "collaboration", q: "Git과 GitHub의 관계로 옳은 것은?", options: ["Git은 버전관리 도구, GitHub는 Git 코드를 온라인에 저장·공유하는 협업 서비스", "Git과 GitHub는 같은 프로그램", "GitHub는 컴파일러", "Git은 웹 브라우저"], answer: 0, explain: "== 정답: Git = 도구, GitHub = 협업 서비스" },
  { kind: "mc", id: "cs-q4-co-2", concept: "collaboration", q: "서로 다른 브랜치의 변경 내용을 합치는 것은?", options: ["병합(merge)", "회고", "로딩", "배포"], answer: 0, explain: "== 정답: 병합 (충돌 시 해결)" },
  { kind: "mc", id: "cs-q4-co-3", concept: "collaboration", q: "GPL 프로그램을 수정해 배포할 때의 조건으로 옳은 것은?", options: ["소스코드를 제공해야 한다", "아무 조건이 없다", "사용 자체가 금지된다", "저작권 고지만 지우면 된다"], answer: 0, explain: "== 정답: 배포 시 소스코드 제공" },
  { kind: "ox", id: "cs-q4-co-4", concept: "collaboration", q: "인터넷에 공개된 코드는 출처와 라이선스를 확인하지 않고 자유롭게 써도 된다.", answer: false, explain: "== 정답: X\n공개돼 있어도 라이선스 조건을 확인·준수해야 한다." },
  { kind: "mc", id: "cs-q4-co-5", concept: "collaboration", q: "MIT 라이선스 코드를 사용할 때 지켜야 할 것은?", options: ["저작권·라이선스 고지를 유지한다", "소스코드를 반드시 공개한다", "상업적 사용을 하지 않는다", "수정할 수 없다"], answer: 0, explain: "== 정답: 고지 유지" },
  { kind: "mc", id: "cs-q4-co-6", concept: "collaboration", q: "프로그램 소개·파일 구성·컴파일·실행 방법을 담는 문서는?", options: ["README", "목적 파일", "작업 목록", "실행 파일"], answer: 0, explain: "== 정답: README" },
  { kind: "mc", id: "cs-q4-co-7", concept: "collaboration", q: "운영 담당자를 위한 문서에 주로 담는 내용은?", options: ["설치·실행, 백업·복구 방법", "Book 구조체의 멤버 설명", "메뉴 사용 방법", "테스트 코드"], answer: 0, explain: "== 정답: 설치·실행, 백업·복구\n개발자용: 데이터·함수·규칙 / 사용자용: 사용 방법" },
  { kind: "ox", id: "cs-q4-co-8", concept: "collaboration", q: "버전관리를 하면 누가, 언제, 무엇을 수정했는지 확인하고 이전 버전을 복원할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q4-co-9", concept: "collaboration", q: "코드가 바뀌어도 문서는 처음 작성한 그대로 두는 것이 원칙이다.", answer: false, explain: "== 정답: X\n코드가 바뀌면 문서도 수정한다." },
];
