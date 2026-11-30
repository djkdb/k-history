import type { Question } from "@/lib/types";

/* ds1 · ds2 · algo */
export const QUESTIONS_3: Question[] = [
  // data-structure
  { kind: "mc", id: "cs-q-ds-1", concept: "data-structure", q: "자료구조에 따라 달라지는 것이 아닌 것은?", options: ["데이터 접근 방법", "검색·삽입·삭제의 효율", "메모리 사용량", "CPU의 클럭 속도"], answer: 3, explain: "== 정답: CPU 클럭 속도" },
  { kind: "ox", id: "cs-q-ds-2", concept: "data-structure", q: "트리는 데이터를 계층적인 관계로 구성하는 자료구조다.", answer: true, explain: "== 정답: O" },

  // array
  { kind: "short", id: "cs-q-ar-1", concept: "array", q: "int(4바이트) 배열의 시작 주소가 1000일 때 arr[2]의 주소는?", answers: ["1008"], hint: "숫자만", explain: "== 정답: 1008\n1000 + 2 × 4" },
  { kind: "short", id: "cs-q-ar-2", concept: "array", q: "int arr[2][3], 시작 주소 2000, int 4바이트일 때 arr[1][2]의 주소는?", answers: ["2020"], hint: "숫자만", explain: "== 정답: 2020\n2000 + (1 × 3 + 2) × 4 = 2000 + 20" },
  { kind: "mc", id: "cs-q-ar-3", concept: "array", q: "C 언어의 2차원 배열이 메모리에 저장되는 순서는?", options: ["열 우선", "행 우선(row-major)", "무작위", "포인터로 연결"], answer: 1, explain: "== 정답: 행 우선 — 한 행을 모두 저장한 뒤 다음 행" },
  { kind: "mc", id: "cs-q-ar-4", concept: "array", q: "배열에서 중간에 요소를 삽입할 때 일어나는 일은?", options: ["포인터만 바꾼다", "뒤쪽 요소들을 오른쪽으로 한 칸씩 이동한다", "배열 크기가 자동으로 늘어난다", "아무 일도 없다"], answer: 1, explain: "== 정답: 뒤쪽 요소를 오른쪽으로 이동\n크기는 선언 시 고정이라 빈칸이 없으면 삽입 불가." },
  { kind: "ox", id: "cs-q-ar-5", concept: "array", q: "배열은 인덱스와 관계없이 한 번의 계산으로 요소에 접근하므로 접근 속도가 일정하다.", answer: true, explain: "== 정답: O (직접 접근)" },
  { kind: "mc", id: "cs-q-ar-6", concept: "array", q: "int arr[2][3] = {{10,20,30},{40,50,60}}에서 arr[1][2]는 시작 위치에서 몇 개 요소만큼 떨어져 있는가?", options: ["3", "4", "5", "6"], answer: 2, explain: "== 정답: 5\n1 × 3 + 2 = 5, 값은 60." },

  // struct-pointer
  { kind: "mc", id: "cs-q-sp2-1", concept: "struct-pointer", q: "구조체 전체 크기가 멤버 크기의 단순한 합과 다를 수 있는 이유는?", options: ["컴파일러 오류", "메모리 정렬을 위한 패딩", "포인터 때문", "멤버 순서가 무작위라서"], answer: 1, explain: "== 정답: 패딩\nCPU가 빠르게 읽도록 주소를 맞춘다. sizeof로 확인." },
  { kind: "mc", id: "cs-q-sp2-2", concept: "struct-pointer", q: "포인터에 대한 설명으로 옳은 것은?", options: ["메모리 주소를 저장하는 변수", "배열의 크기", "구조체의 멤버 개수", "함수의 반환값"], answer: 0, explain: "== 정답: 메모리 주소를 저장하는 변수" },
  { kind: "mc", id: "cs-q-sp2-3", concept: "struct-pointer", q: "주소 1000의 A(next=3000), 3000의 B(next=1800), 1800의 C(next=NULL)의 논리적 순서는?", options: ["A, C, B", "A, B, C", "C, B, A", "B, A, C"], answer: 1, explain: "== 정답: A → B → C\n실제 주소 순서와 논리 순서는 다를 수 있다." },
  { kind: "ox", id: "cs-q-sp2-4", concept: "struct-pointer", q: "구조체의 멤버는 선언된 순서대로 메모리에 배치된다.", answer: true, explain: "== 정답: O (사이에 패딩이 생길 수 있음)" },

  // list
  { kind: "mc", id: "cs-q-ls-1", concept: "list", q: "연결 리스트에서 A 다음에 X를 삽입할 때 올바른 순서는?", options: ["A.next = X → X.next = B", "X.next = B → A.next = X", "B.next = X → X.next = A", "A.next = NULL → X.next = B"], answer: 1, explain: "== 정답: X.next = B 먼저, 그다음 A.next = X\n먼저 A를 바꾸면 B의 주소를 잃는다." },
  { kind: "mc", id: "cs-q-ls-2", concept: "list", q: "연결 리스트의 단점은?", options: ["삽입 시 모든 데이터를 이동", "원하는 노드를 찾으려면 순차 탐색이 필요하고 포인터 공간이 추가로 든다", "인덱스로 직접 접근", "크기가 고정"], answer: 1, explain: "== 정답: 원하는 노드를 찾으려면 순차 탐색이 필요하고 포인터 공간이 추가로 든다" },
  { kind: "mc", id: "cs-q-ls-3", concept: "list", q: "연속형 리스트가 연결 리스트보다 유리한 점은?", options: ["중간 삽입이 빠르다", "인덱스 직접 접근과 공간적 지역성 활용", "메모리를 흩어 쓸 수 있다", "포인터만 바꾸면 된다"], answer: 1, explain: "== 정답: 인덱스 직접 접근과 공간적 지역성 활용" },
  { kind: "ox", id: "cs-q-ls-4", concept: "list", q: "연결 리스트는 삽입·삭제할 위치를 찾는 탐색까지 항상 빠르다.", answer: false, explain: "== 정답: X\n포인터 변경은 빠르지만 위치를 찾는 탐색은 순차라 느릴 수 있다." },
  { kind: "short", id: "cs-q-ls-5", concept: "list", q: "C에서 동적 할당한 노드를 다 쓴 뒤 해제하는 함수는?", answers: ["free", "free()"], explain: "== 정답: free()" },

  // stack
  { kind: "mc", id: "cs-q-sk-1", concept: "stack", q: "빈 스택에 Push(10), Push(20), Push(30), Pop(), Push(40), Pop() 후 Top의 값은?", options: ["10", "20", "30", "40"], answer: 1, explain: "== 정답: 20\nPop → 30 제거, Push 40, Pop → 40 제거 → [10, 20]" },
  { kind: "mc", id: "cs-q-sk-2", concept: "stack", q: "스택이 활용되는 곳이 아닌 것은?", options: ["함수 호출과 복귀", "실행 취소(Undo)", "괄호 검사", "프린터 출력 대기열"], answer: 3, explain: "== 정답: 프린터 대기열 → 큐" },
  { kind: "short", id: "cs-q-sk-3", concept: "stack", q: "스택의 입출력 규칙을 영어 약자로?", answers: ["LIFO", "lifo"], explain: "== 정답: LIFO (Last-In, First-Out)" },
  { kind: "ox", id: "cs-q-sk-4", concept: "stack", q: "main → f → g 순서로 호출하면 g가 끝난 뒤 main으로 바로 돌아간다.", answer: false, explain: "== 정답: X\ng가 끝나면 f로, f가 끝나면 main으로 — 스택이 복귀 위치를 관리한다." },

  // queue
  { kind: "short", id: "cs-q-qu-1", concept: "queue", q: "크기 N = 5인 순환형 큐에서 Rear = 4일 때 Enqueue하면 새 Rear 인덱스는?", answers: ["0"], hint: "숫자만", explain: "== 정답: 0\n(4 + 1) % 5 = 0" },
  { kind: "mc", id: "cs-q-qu-2", concept: "queue", q: "단순 배열 큐의 문제점은?", options: ["FIFO를 지키지 못한다", "앞쪽에 빈칸이 있어도 Rear가 배열 끝에 닿으면 더 삽입할 수 없다", "삭제가 불가능하다", "Front가 움직이지 않는다"], answer: 1, explain: "== 정답: 앞쪽에 빈칸이 있어도 Rear가 배열 끝에 닿으면 더 삽입할 수 없다 → 순환형 큐로 해결" },
  { kind: "mc", id: "cs-q-qu-3", concept: "queue", q: "A, B, C를 차례로 Enqueue하고 Dequeue를 한 번 하면 나오는 값은?", options: ["A", "B", "C", "없음"], answer: 0, explain: "== 정답: A (FIFO)" },
  { kind: "mc", id: "cs-q-qu-4", concept: "queue", q: "순환형 큐에서 Dequeue 후 Front를 갱신하는 식은?", options: ["Front = Front − 1", "Front = (Front + 1) % N", "Front = Rear", "Front = 0"], answer: 1, explain: "== 정답: (Front + 1) % N" },
  { kind: "mc", id: "cs-q-qu-5", concept: "queue", q: "큐가 활용되는 곳은?", options: ["실행 취소", "괄호 검사", "OS의 작업 대기열과 네트워크 패킷 대기열", "함수 호출 복귀"], answer: 2, explain: "== 정답: 대기열" },

  // tree
  { kind: "mc", id: "cs-q-tr-1", concept: "tree", q: "트리의 특징이 아닌 것은?", options: ["하나의 루트에서 시작", "루트 외의 각 노드는 부모가 하나", "노드 사이에 순환이 없다", "모든 노드는 반드시 두 개의 자식을 가진다"], answer: 3, explain: "== 정답: 모든 노드는 반드시 두 개의 자식을 가진다" },
  { kind: "mc", id: "cs-q-tr-2", concept: "tree", q: "노드의 깊이(depth)의 정의는?", options: ["자식 노드의 수", "루트에서 그 노드까지의 간선 수", "트리 전체 노드 수", "단말 노드의 수"], answer: 1, explain: "== 정답: 루트에서의 간선 수 (루트 = 0)" },
  { kind: "mc", id: "cs-q-tr-3", concept: "tree", q: "A의 자식이 B·C, B의 자식이 D·E, E의 자식이 F인 트리의 높이는?", options: ["2", "3", "4", "6"], answer: 1, explain: "== 정답: 3\nA(0) → B(1) → E(2) → F(3), 가장 깊은 단말 F의 깊이 = 3" },
  { kind: "mc", id: "cs-q-tr-4", concept: "tree", q: "위 트리에서 단말(leaf) 노드는?", options: ["A, B", "C, D, F", "B, E", "D, E"], answer: 1, explain: "== 정답: C, D, F (자식이 없는 노드)" },
  { kind: "mc", id: "cs-q-tr-5", concept: "tree", q: "같은 부모를 갖는 노드 사이의 관계는?", options: ["조상", "후손", "형제", "서브트리"], answer: 2, explain: "== 정답: 형제(sibling)" },

  // binary-tree
  { kind: "short", id: "cs-q-bt-1", concept: "binary-tree", q: "배열(인덱스 0부터)로 저장한 이진트리에서 인덱스 3인 노드의 오른쪽 자식 인덱스는?", answers: ["8"], hint: "숫자만", explain: "== 정답: 8\n2 × 3 + 2" },
  { kind: "short", id: "cs-q-bt-2", concept: "binary-tree", q: "같은 방식에서 인덱스 6인 노드의 부모 인덱스는?", answers: ["2"], hint: "숫자만", explain: "== 정답: 2\n(6 − 1) / 2 = 2 (정수 나눗셈)" },
  { kind: "short", id: "cs-q-bt-3", concept: "binary-tree", q: "높이가 3인 이진트리를 배열에 저장할 때 최대 필요한 칸 수는?", answers: ["15"], hint: "숫자만", explain: "== 정답: 15\n2^(3+1) − 1" },
  { kind: "mc", id: "cs-q-bt-4", concept: "binary-tree", q: "배열 저장이 메모리를 많이 낭비하는 트리는?", options: ["빈 공간 없이 꽉 찬 트리", "노드가 적고 한쪽으로 길게 이어진 트리", "노드가 하나인 트리", "높이가 0인 트리"], answer: 1, explain: "== 정답: 한쪽으로 쏠린 트리\n예: 노드 4개인데 15칸 필요." },
  { kind: "ox", id: "cs-q-bt-5", concept: "binary-tree", q: "이진트리는 왼쪽 자식과 오른쪽 자식의 위치를 구분한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-bt-6", concept: "binary-tree", q: "이진트리 노드(포인터 방식)에 들어가는 포인터 개수는?", options: ["0", "1 (next)", "2 (left, right)", "3"], answer: 2, explain: "== 정답: 2\n연결 리스트는 1개(next)." },

  // udt
  { kind: "mc", id: "cs-q-ud-1", concept: "udt", q: "사용자 정의 자료형에서 '자료형 정의'와 '변수 선언'의 차이로 옳은 것은?", options: ["둘 다 저장 공간을 만든다", "자료형 정의는 설계도, 변수 선언이 실제 저장 공간을 만든다", "변수 선언은 설계도다", "차이가 없다"], answer: 1, explain: "== 정답: 자료형 정의는 설계도, 변수 선언이 실제 저장 공간을 만든다" },
  { kind: "mc", id: "cs-q-ud-2", concept: "udt", q: "자료형에 새 이름을 붙이는 C 키워드는?", options: ["struct", "typedef", "class", "define"], answer: 1, explain: "== 정답: typedef\nstruct는 멤버 구성 정의." },
  { kind: "mc", id: "cs-q-ud-3", concept: "udt", q: "Stack 구조체에서 빈 스택을 나타내는 top 값은?", options: ["0", "1", "−1", "5"], answer: 2, explain: "== 정답: −1" },
  { kind: "short", id: "cs-q-ud-4", concept: "udt", q: "구조체 변수 student1의 멤버 score에 접근하는 표현은?", answers: ["student1.score"], explain: "== 정답: student1.score (변수이름.멤버이름)" },

  // stack-functions
  { kind: "mc", id: "cs-q-sf2-1", concept: "stack-functions", q: "배열 스택의 Push에서 빈 공간을 먼저 확인하는 이유는?", options: ["속도를 높이려고", "가득 찬 상태에서 저장하면 배열 범위를 벗어나기 때문", "top을 −1로 만들려고", "Pop을 호출하려고"], answer: 1, explain: "== 정답: 가득 찬 상태에서 저장하면 배열 범위를 벗어나기 때문" },
  { kind: "mc", id: "cs-q-sf2-2", concept: "stack-functions", q: "10, 20이 든 스택(top = 1)에서 int ok = Pop(&s, &value); 를 실행한 뒤 ok와 value는?", options: ["ok = 20, value = 1", "ok = 1, value = 20", "ok = 0, value = 10", "ok = 1, value = 10"], answer: 1, explain: "== 정답: ok = 1(성공), value = 20(꺼낸 값)" },
  { kind: "ox", id: "cs-q-sf2-3", concept: "stack-functions", q: "C에서 연산을 함수로 분리하면 구조체 멤버를 직접 수정하는 것을 막을 수 있다.", answer: false, explain: "== 정답: X\ns.top = 100; 처럼 직접 수정할 수 있다 — 클래스의 접근 제어가 필요." },
  { kind: "mc", id: "cs-q-sf2-4", concept: "stack-functions", q: "Push의 처리 순서로 옳은 것은?", options: ["원소 저장 → top 증가 → 공간 확인", "공간 확인 → top 증가 → 원소 저장", "top 증가 → 공간 확인 → 원소 저장", "공간 확인 → 원소 저장 → top 감소"], answer: 1, explain: "== 정답: 공간 확인 → top 증가 → 저장" },

  // list-abstraction
  { kind: "mc", id: "cs-q-la-1", concept: "list-abstraction", q: "PrintList 함수가 반복을 끝내는 조건은?", options: ["current가 head일 때", "current가 NULL일 때", "name이 비었을 때", "next가 head일 때"], answer: 1, explain: "== 정답: current가 NULL" },

  // adt
  { kind: "mc", id: "cs-q-ad-1", concept: "adt", q: "추상 자료형(ADT)에 포함되지 않는 것은?", options: ["표현할 값", "허용할 연산", "연산의 동작 규칙", "배열인지 연결 리스트인지 같은 저장 방법"], answer: 3, explain: "== 정답: 저장 방법 — 구현 단계에서 선택" },
  { kind: "mc", id: "cs-q-ad-2", concept: "adt", q: "스택을 연결 리스트로 구현할 때 top이 가리키는 것은?", options: ["인덱스", "맨 위 노드의 주소", "배열 크기", "NULL만"], answer: 1, explain: "== 정답: 맨 위 노드의 주소\n배열 구현에서는 인덱스." },
  { kind: "ox", id: "cs-q-ad-3", concept: "adt", q: "같은 스택 ADT를 배열로 구현하든 연결 리스트로 구현하든 LIFO 규칙은 유지되어야 한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-ad-4", concept: "adt", q: "UDT와 ADT의 관계로 옳은 것은?", options: ["둘은 같은 말이다", "ADT는 동작 규칙을 정의하고, UDT와 연산 함수로 ADT를 구현할 수 있다", "UDT가 ADT의 명세다", "ADT는 C의 struct다"], answer: 1, explain: "== 정답: ADT는 동작 규칙을 정의하고, UDT와 연산 함수로 ADT를 구현할…" },

  // class-object
  { kind: "mc", id: "cs-q-co-1", concept: "class-object", q: "객체가 만들어질 때 자동으로 실행되어 Stack의 top을 −1로 초기화하는 것은?", options: ["소멸자", "생성자", "Push", "private"], answer: 1, explain: "== 정답: 생성자 — C의 Init 호출이 필요 없어진다" },
  { kind: "mc", id: "cs-q-co-2", concept: "class-object", q: "외부 코드가 직접 수정할 수 없도록 데이터 멤버에 붙이는 접근 지정자는?", options: ["public", "private", "static", "typedef"], answer: 1, explain: "== 정답: private" },
  { kind: "mc", id: "cs-q-co-3", concept: "class-object", q: "s1.Push(10); s1.Push(20); s2.Push(30); s1.Pop(&value); 후 s2의 상태는?", options: ["비어 있다", "30이 들어 있고 top = 0 (변화 없음)", "20이 들어 있다", "10, 30이 들어 있다"], answer: 1, explain: "== 정답: 30이 들어 있고 top = 0 (변화 없음) — 객체마다 상태가 독립적" },
  { kind: "ox", id: "cs-q-co-4", concept: "class-object", q: "클래스는 공통 구조와 연산을 정의한 설계도이고, 객체는 그 클래스로 만든 실제 대상이다.", answer: true, explain: "== 정답: O" },

  // algorithm-concept
  { kind: "mc", id: "cs-q-ac-1", concept: "algorithm-concept", q: "알고리즘의 기본 조건이 아닌 것은?", options: ["명확성", "실행 가능성", "유한한 단계 후 종료", "반드시 재귀를 사용"], answer: 3, explain: "== 정답: 재귀 사용\n조건: 수행 순서, 명확성, 실행 가능성, 종료, 입력과 출력." },
  { kind: "mc", id: "cs-q-ac-2", concept: "algorithm-concept", q: "자료구조와 알고리즘의 관계로 옳은 것은?", options: ["둘은 같다", "자료구조는 데이터를 담는 구조, 알고리즘은 데이터를 처리하는 절차", "알고리즘이 자료구조를 저장한다", "관계가 없다"], answer: 1, explain: "== 정답: 자료구조는 데이터를 담는 구조, 알고리즘은 데이터를 처리하는 절차" },
  { kind: "ox", id: "cs-q-ac-3", concept: "algorithm-concept", q: "종료 조건이 없는 반복은 무한 반복이 될 수 있다.", answer: true, explain: "== 정답: O" },

  // algorithm-representation
  { kind: "mc", id: "cs-q-ap2-1", concept: "algorithm-representation", q: "순서도에서 조건 판단을 나타내는 기호는?", options: ["둥근 사각형", "사각형", "마름모", "화살표"], answer: 2, explain: "== 정답: 마름모\n둥근 사각형 = 시작·끝, 사각형 = 처리, 화살표 = 흐름." },
  { kind: "mc", id: "cs-q-ap2-2", concept: "algorithm-representation", q: "의사코드에서 '←'의 의미는?", options: ["같은지 비교", "배정(대입)", "포인터", "반복"], answer: 1, explain: "== 정답: 배정\n의사코드의 =는 값의 같음(C의 ==)." },
  { kind: "mc", id: "cs-q-ap2-3", concept: "algorithm-representation", q: "특정 언어의 문법보다 알고리즘의 논리에 집중하며 실제 프로그램으로 옮기기 쉬운 표현은?", options: ["자연어", "순서도", "의사코드", "기계어"], answer: 2, explain: "== 정답: 의사코드" },
  { kind: "ox", id: "cs-q-ap2-4", concept: "algorithm-representation", q: "같은 절차를 자연어·순서도·의사코드로 다르게 표현하면 서로 다른 알고리즘이 된다.", answer: false, explain: "== 정답: X\n표현이 달라도 같은 절차면 하나의 알고리즘이다." },

  // max-value
  { kind: "mc", id: "cs-q-mx-1", concept: "max-value", q: "최댓값 찾기에서 largest를 0으로 초기화하면 문제가 되는 경우는?", options: ["모든 값이 양수", "모든 값이 음수", "값이 하나", "값이 정렬됨"], answer: 1, explain: "== 정답: 모든 값이 음수 — 0이 반환되는 잘못된 결과" },
  { kind: "ox", id: "cs-q-mx-2", concept: "max-value", q: "MaxValue는 첫 원소 L[0]을 읽어야 하므로 n ≥ 1이어야 한다.", answer: true, explain: "== 정답: O" },

  // loop-structure
  { kind: "mc", id: "cs-q-lo-1", concept: "loop-structure", q: "반복 구조에서 상태 변경(i ← i + 1)을 빠뜨리면?", options: ["반복이 한 번만 실행", "무한 반복", "컴파일 오류만", "결과가 자동으로 맞음"], answer: 1, explain: "== 정답: 무한 반복" },
  { kind: "ox", id: "cs-q-lo-2", concept: "loop-structure", q: "while문은 조건을 먼저 검사하므로 처음부터 조건이 거짓이면 본문을 한 번도 실행하지 않는다.", answer: true, explain: "== 정답: O" },

  // sequential-search
  { kind: "mc", id: "cs-q-sq-1", concept: "sequential-search", q: "L = [1, 3, 6, 8, 9]에서 기본 순차 검색으로 x = 8을 찾을 때 비교 횟수와 반환값은?", options: ["2회, 3", "4회, 3", "4회, 8", "5회, −1"], answer: 1, explain: "== 정답: 4회, 인덱스 3" },
  { kind: "mc", id: "cs-q-sq-2", concept: "sequential-search", q: "같은 배열에서 정렬을 활용한 순차 검색으로 x = 2를 찾으면?", options: ["5번 비교 후 −1", "2번 비교 후(3 > 2) −1", "1번 비교 후 0", "찾음"], answer: 1, explain: "== 정답: 2번 비교 후 −1\n기본 순차 검색은 5번." },
  { kind: "mc", id: "cs-q-sq-3", concept: "sequential-search", q: "순차 검색에서 목표 값을 찾지 못했을 때 반환하는 값은?", options: ["0", "n", "−1", "NULL"], answer: 2, explain: "== 정답: −1 (인덱스는 0 이상이므로 '없음')" },
  { kind: "ox", id: "cs-q-sq-4", concept: "sequential-search", q: "기본 순차 검색은 정렬되지 않은 배열에도 적용할 수 있다.", answer: true, explain: "== 정답: O" },

  // insertion-sort
  { kind: "mc", id: "cs-q-is2-1", concept: "insertion-sort", q: "L = [5, 2, 4]를 삽입 정렬할 때 i = 1 단계가 끝난 뒤 배열은?", options: ["[5, 2, 4]", "[2, 5, 4]", "[2, 4, 5]", "[4, 2, 5]"], answer: 1, explain: "== 정답: [2, 5, 4]\ni = 2 단계 후 [2, 4, 5]." },
  { kind: "mc", id: "cs-q-is2-2", concept: "insertion-sort", q: "삽입 정렬에서 기준 항목을 key에 따로 보관하는 이유는?", options: ["속도를 위해", "큰 항목을 덮어써서 옮겨도 기준 항목이 사라지지 않게", "정렬 순서를 뒤집으려고", "메모리를 늘리려고"], answer: 1, explain: "== 정답: 큰 항목을 덮어써서 옮겨도 기준 항목이 사라지지 않게" },
  { kind: "mc", id: "cs-q-is2-3", concept: "insertion-sort", q: "삽입 정렬의 바깥 반복 변수 i가 1부터 시작하는 이유는?", options: ["0번 원소는 이미 정렬된 부분으로 보기 때문", "배열이 1부터 시작해서", "마지막 원소는 정렬이 필요 없어서", "오류 방지"], answer: 0, explain: "== 정답: 0번 원소는 이미 정렬된 부분" },
  { kind: "ox", id: "cs-q-is2-4", concept: "insertion-sort", q: "while (j ≥ 0 and L[j] > key)에서 왼쪽 조건부터 검사하므로 j < 0이면 L[j]에 접근하지 않는다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-is2-5", concept: "insertion-sort", q: "while 반복이 끝난 뒤 key를 넣는 위치는?", options: ["L[j]", "L[j + 1]", "L[i]", "L[0]"], answer: 1, explain: "== 정답: L[j + 1]" },

  // recursion
  { kind: "mc", id: "cs-q-rc2-1", concept: "recursion", q: "재귀 함수를 이루는 두 부분은?", options: ["초기화와 증감식", "종료 조건과 재귀 단계", "입력과 출력", "배정과 반환"], answer: 1, explain: "== 정답: 종료 조건과 재귀 단계" },
  { kind: "mc", id: "cs-q-rc2-2", concept: "recursion", q: "factorial(3)의 반환 순서는?", options: ["3 → 2 → 1", "1 → 2 → 3 (호출의 역순)", "동시에", "2 → 3 → 1"], answer: 1, explain: "== 정답: 1 → 2 → 3\n호출은 3 → 2 → 1." },
  { kind: "short", id: "cs-q-rc2-3", concept: "recursion", q: "factorial(4)의 값은?", answers: ["24"], hint: "숫자만", explain: "== 정답: 24\n4 × 3 × 2 × 1" },
  { kind: "ox", id: "cs-q-rc2-4", concept: "recursion", q: "재귀에서 앞의 호출은 다음 호출의 결과를 기다리는 동안 자신의 n과 남은 계산을 유지한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-rc2-5", concept: "recursion", q: "Sum(n)을 '1부터 n까지의 합'이라 할 때 Sum(3)의 재귀 단계 식은?", options: ["Sum(3) = 3 × Sum(2)", "Sum(3) = 3 + Sum(2)", "Sum(3) = Sum(4) − 4", "Sum(3) = 3"], answer: 1, explain: "== 정답: 3 + Sum(2) → 6" },

  // binary-search
  { kind: "mc", id: "cs-q-bs-1", concept: "binary-search", q: "이진 검색의 전제 조건은?", options: ["배열이 비어 있어야 함", "배열이 (오름차순으로) 정렬되어 있어야 함", "원소가 모두 양수", "연결 리스트여야 함"], answer: 1, explain: "== 정답: 정렬" },
  { kind: "short", id: "cs-q-bs-2", concept: "binary-search", q: "low = 0, high = 4일 때 mid는?", answers: ["2"], hint: "숫자만", explain: "== 정답: 2\n⌊(0 + 4) / 2⌋" },
  { kind: "mc", id: "cs-q-bs-3", concept: "binary-search", q: "L = [1, 3, 6, 8, 9]에서 x = 8을 이진 검색할 때 비교하는 원소의 순서는?", options: ["1 → 3 → 6 → 8", "6 → 8", "9 → 8", "8"], answer: 1, explain: "== 정답: 6 → 8 (2회)\n순차 검색은 4회." },
  { kind: "mc", id: "cs-q-bs-4", concept: "binary-search", q: "이진 검색이 실패로 끝나는 조건은?", options: ["원소가 하나 남았을 때", "low > high (구간이 빔)", "mid = 0", "x가 짝수일 때"], answer: 1, explain: "== 정답: low > high\n원소 하나가 남아도 그것과 비교한 뒤 구간이 비어야 실패." },
  { kind: "mc", id: "cs-q-bs-5", concept: "binary-search", q: "x < L[mid]일 때 다음 검색 구간은?", options: ["low ~ mid", "low ~ mid − 1", "mid + 1 ~ high", "mid ~ high"], answer: 1, explain: "== 정답: low ~ mid − 1 (중앙 원소는 제외)" },
  { kind: "ox", id: "cs-q-bs-6", concept: "binary-search", q: "이진 검색은 재귀로만 구현할 수 있다.", answer: false, explain: "== 정답: X\n반복문으로도 구현 가능하다." },
];
