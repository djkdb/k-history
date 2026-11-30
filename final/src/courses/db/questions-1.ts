import type { Question } from "@/lib/types";

/* norm · disk */
export const QUESTIONS_1: Question[] = [
  // design-guidelines
  { kind: "mc", id: "q-dg-1", concept: "design-guidelines", q: "Which is NOT one of the four informal design guidelines for relation schemas?", options: ["Clear semantics to attributes", "Minimizing redundancy", "Maximizing the number of attributes per relation", "Disallowing spurious tuples"], answer: 2, explain: "== 정답: Maximizing the number of attributes per relation\n### 왜 정답인가요\n네 지침은 **의미 명확 · 중복 최소화 · NULL 최소화 · 가짜 투플 금지**예요. 속성을 많이 모은 'fat' 릴레이션은 오히려 지침 3(NULL 최소화)을 어겨요." },
  { kind: "mc", id: "q-dg-2", concept: "design-guidelines", q: "한 릴레이션에 여러 엔티티 타입과 관계 타입의 속성을 섞어 넣으면 가장 직접적으로 어기는 지침은?", options: ["지침 1 Clear semantics", "지침 3 Minimizing NULL values", "지침 4 Disallowing spurious tuples", "어느 지침도 어기지 않는다"], answer: 0, explain: "== 정답: 지침 1\n### 왜 정답인가요\n지침 1은 '한 릴레이션의 속성들은 하나의 실세계 의미를 가져야 한다 — 여러 엔티티·관계 타입의 속성을 섞지 말라'예요. 설명하기 쉬울수록 좋은 스키마." },
  { kind: "ox", id: "q-dg-3", concept: "design-guidelines", q: "Storing natural joins of base relations leads to the problem of update anomalies.", answer: true, explain: "== 정답: O\n지침 2 슬라이드의 문장 그대로예요. 기본 릴레이션들을 조인한 결과를 그대로 저장하면 중복이 생기고 갱신 이상이 따라와요." },
  { kind: "short", id: "q-dg-4", concept: "design-guidelines", q: "지침 4: 관련 없는 속성으로 조인할 때 생기는, 원래 데이터에 없던 투플을 영어로 무엇이라 하는가? (두 단어)", answers: ["spurious tuple", "spurious tuples", "가짜 투플"], explain: "== 정답: spurious tuple\n(PK, FK) 쌍의 동등 조건으로만 조인되게 설계하면 가짜 투플이 생기지 않아요." },

  // update-anomalies
  { kind: "mc", id: "q-ua-1", concept: "update-anomalies", q: "EMP_DEPT(Ename, Ssn, …, Dnumber, Dname, Dmgr_ssn)에서 어떤 부서의 마지막 사원 투플을 지웠더니 그 부서의 정보까지 사라졌다. 어떤 이상인가?", options: ["삽입 이상", "삭제 이상", "수정 이상", "가짜 투플"], answer: 1, explain: "== 정답: 삭제 이상 (deletion anomaly)\n### 왜 정답인가요\n사원 정보를 지우려 했을 뿐인데 부서 정보가 함께 사라졌어요.\n### 다른 보기\n- 수정 이상: 값 하나를 바꾸려면 관련 투플을 **모두** 고쳐야 하는 문제" },
  { kind: "mc", id: "q-ua-2", concept: "update-anomalies", q: "5번 부서의 관리자가 바뀌어 그 부서 사원 투플을 모두 고쳐야 하는 문제는?", options: ["Insertion anomaly", "Deletion anomaly", "Modification anomaly", "Spurious tuple"], answer: 2, explain: "== 정답: Modification anomaly\n부서 정보가 사원 수만큼 중복 저장돼 있어서, 하나라도 빠뜨리면 불일치가 생겨요." },
  { kind: "ox", id: "q-ua-3", concept: "update-anomalies", q: "갱신 이상은 데이터 일관성 유지를 어렵게 하고 불필요한 갱신을 요구한다.", answer: true, explain: "== 정답: O\n그래서 기본 릴레이션 스키마를 갱신 이상이 없게 설계해야 해요 → 정규화." },
  { kind: "mc", id: "q-ua-4", concept: "update-anomalies", q: "EMP_DEPT 표에 아직 사원이 없는 새 부서를 넣으려 할 때 생기는 어려움은?", options: ["삽입 이상", "삭제 이상", "수정 이상", "아무 문제 없다"], answer: 0, explain: "== 정답: 삽입 이상\n사원 속성(키인 Ssn 포함)을 NULL로 넣어야 하는 등, 새 투플을 넣으려면 모든 속성 값을 일관되게 정확히 채워야 하는 문제예요." },

  // null-spurious
  { kind: "mc", id: "q-ns-1", concept: "null-spurious", q: "강의에서 든 NULL의 세 가지 해석이 아닌 것은?", options: ["Not applicable", "Unknown", "Unavailable", "Zero"], answer: 3, explain: "== 정답: Zero\nNULL은 0이 아니에요. 세 해석은 **해당 없음 · 모름 · 있지만 아직 없음(unavailable)**." },
  { kind: "mc", id: "q-ns-2", concept: "null-spurious", q: "NULL이 많은 릴레이션의 문제로 강의에서 언급하지 않은 것은?", options: ["저장 공간 낭비", "속성 의미의 모호함", "집계 함수 적용의 어려움", "기본키를 만들 수 없음"], answer: 3, explain: "== 정답: 기본키를 만들 수 없음\n강의의 세 문제는 공간 낭비, 의미 모호, 집계 함수 적용 어려움이에요." },
  { kind: "ox", id: "q-ns-3", concept: "null-spurious", q: "기본키와 외래키가 아닌 속성으로 두 릴레이션을 조인해도 가짜 투플은 생기지 않는다.", answer: false, explain: "== 정답: X\n바로 그 경우가 가짜 투플이 생기는 원인이에요. 지침 4: (PK, FK) 쌍의 동등 조건으로만 조인." },

  // functional-dependency
  { kind: "ox", id: "q-fd-1", concept: "functional-dependency", q: "A functional dependency is a property of a particular relation state r(R), not of the relation schema R.", answer: false, explain: "== 정답: X\n반대예요. FD는 **스키마 R의 성질**이고 **모든** 인스턴스 r(R)에서 성립해야 해요." },
  { kind: "ox", id: "q-fd-2", concept: "functional-dependency", q: "FDs can be inferred automatically from a given relation state.", answer: false, explain: "== 정답: X\nFD는 데이터에서 자동으로 추론할 수 없고, DB를 만들기 전에 의미를 보고 **명시적으로** 정해야 해요." },
  { kind: "mc", id: "q-fd-3", concept: "functional-dependency", q: "X가 R의 후보키일 때 항상 참인 것은?", options: ["R의 모든 속성 부분집합 Y에 대해 X → Y", "모든 Y에 대해 Y → X", "X → Y이면 Y → X", "X는 다른 어떤 속성도 결정하지 않는다"], answer: 0, explain: "== 정답: 모든 Y에 대해 X → Y\n후보키는 투플을 유일하게 정하니 어떤 속성 집합도 결정해요. 하지만 X → Y가 성립해도 Y → X는 알 수 없어요." },
  {
    kind: "mc", id: "q-fd-4", concept: "functional-dependency", q: "아래 상태에서 **성립하지 않는** 것이 확실한 FD는?", code: "A  B  C\n1  x  p\n1  x  q\n2  y  p",
    options: ["A → B", "A → C", "B → A", "A → A"], answer: 1,
    explain: "== 정답: A → C\n### 왜 정답인가요\nA = 1인 두 투플의 C가 p, q로 달라요 → **반례**가 있으니 A → C는 성립하지 않아요.\n### 주의\nA → B, B → A는 이 상태에서 반례가 없을 뿐, 성립한다고 **단정할 수는 없어요**(FD는 스키마의 의미로 정함). A → A는 자명한 FD라 언제나 성립.",
  },

  // armstrong
  { kind: "mc", id: "q-ar-1", concept: "armstrong", q: "Augmentation rule (IR2) states:", options: ["If X ⊇ Y, then X → Y", "If X → Y, then XZ → YZ", "If X → Y and Y → Z, then X → Z", "If X → YZ, then X → Y"], answer: 1, explain: "== 정답: If X → Y, then XZ → YZ\n- 'If X ⊇ Y, then X → Y': 반사(IR1)\n- 'If X → Y and Y → Z, then X → Z': 이행(IR3)\n- 'If X → YZ, then X → Y': 분해(IR4)" },
  { kind: "mc", id: "q-ar-2", concept: "armstrong", q: "R = (A, B, C, G, H, I), F = {A→B, A→C, CG→H, CG→I, B→H}. **AG → I**를 얻는 과정으로 옳은 것은?", options: ["A→B, B→H에 이행", "A→C에 G로 증가해 AG→CG, 그리고 CG→I와 이행", "CG→H, CG→I에 합집합", "A→C에 분해"], answer: 1, explain: "== 정답: 증가 후 이행\nA → C에 G를 붙여 AG → CG, CG → I와 이행 → AG → I. (A → H는 이행, CG → HI는 합집합)" },
  { kind: "mc", id: "q-ar-3", concept: "armstrong", q: "'Sound and complete'에서 complete의 뜻은?", options: ["성립하는 FD만 만든다", "성립하는 FD를 모두 만들 수 있다", "FD를 최소 개수로 만든다", "자명한 FD를 만들지 않는다"], answer: 1, explain: "== 정답: 성립하는 FD를 모두 만들 수 있다\n- sound(건전): 실제로 성립하는 FD만 만든다\n- complete(완전): 성립하는 FD를 **전부** 만들 수 있다" },
  { kind: "short", id: "q-ar-4", concept: "armstrong", q: "X → Y와 WY → Z에서 WX → Z를 얻는 규칙의 이름은? (영어 또는 한국어)", answers: ["pseudo-transitivity", "pseudotransitivity", "pseudo transitivity", "의사이행", "의사 이행", "의사이행규칙"], explain: "== 정답: 의사이행(Pseudo-transitivity, IR6)\n증명: X → Y에 W로 증가 → WX → WY, WY → Z와 이행 → WX → Z" },
  { kind: "mc", id: "q-ar-5", concept: "armstrong", q: "합집합 규칙(X → Y, X → Z ⊢ X → YZ)의 증명에 쓰이는 규칙 조합은?", options: ["반사, 분해", "증가, 이행", "분해, 이행", "반사만"], answer: 1, explain: "== 정답: 증가, 이행\nX → Y에 X로 증가 → X → XY, X → Z에 Y로 증가 → XY → YZ, 이행 → X → YZ" },
  { kind: "ox", id: "q-ar-6", concept: "armstrong", q: "AB → C가 성립하면 A → C도 반드시 성립한다.", answer: false, explain: "== 정답: X\n분해 규칙은 **오른쪽**을 쪼갤 때만 쓸 수 있어요(X → YZ ⊢ X → Y). 왼쪽을 줄이는 규칙은 없어요." },

  // trivial-fd
  { kind: "mc", id: "q-tf-1", concept: "trivial-fd", q: "다음 중 자명한(trivial) FD는?", options: ["Student_ID → Name", "{Student_ID, Name} → Student_ID", "Student_ID → {Student_ID, Name}", "Name → Student_ID"], answer: 1, explain: "== 정답: {Student_ID, Name} → Student_ID\nX ⊇ Y(오른쪽이 왼쪽의 부분집합)일 때 자명해요." },
  { kind: "ox", id: "q-tf-2", concept: "trivial-fd", q: "A functional dependency X → Y is trivial if X ⊇ Y.", answer: true, explain: "== 정답: O\n반사 규칙으로 늘 성립하니 의미 없는 종속이에요." },

  // normalization-overview
  { kind: "mc", id: "q-no-1", concept: "normalization-overview", q: "정규화의 목적 두 가지로 강의에서 든 것은?", options: ["질의 속도와 저장 공간", "중복과 갱신 이상의 최소화", "NULL과 인덱스의 최소화", "조인 수와 속성 수의 최소화"], answer: 1, explain: "== 정답: 중복과 갱신 이상의 최소화\n정규형 기준으로 평가하고 필요하면 분해하는 'relational design by analysis'예요." },
  { kind: "short", id: "q-no-2", concept: "normalization-overview", q: "어떤 후보키의 구성원인 속성을 무엇이라 하는가? (영어 한 단어 + attribute 또는 한국어)", answers: ["prime attribute", "prime", "주요 속성", "프라임 속성"], explain: "== 정답: prime attribute\n어느 후보키에도 속하지 않으면 nonprime attribute." },
  { kind: "mc", id: "q-no-3", concept: "normalization-overview", q: "정규화는 DB 설계 과정 중 어디에서 하는가?", options: ["요구 분석 전", "ER 모델링 전", "ER → 관계 매핑 다음", "물리 설계가 끝난 뒤에만"], answer: 2, explain: "== 정답: ER → 관계 매핑 다음\n요구 분석 → 개념 모델링(ER) → ER-관계 매핑 → 정규화(스키마 정화)." },

  // first-nf
  { kind: "mc", id: "q-1nf-1", concept: "first-nf", q: "1NF가 허용하지 않는 것이 아닌 것은?", options: ["다치 속성", "복합 속성", "중첩 릴레이션", "외래키"], answer: 3, explain: "== 정답: 외래키\n1NF는 모든 속성 값이 원자값이어야 해서 다치·복합 속성과 중첩 릴레이션을 금지해요." },
  { kind: "mc", id: "q-1nf-2", concept: "first-nf", q: "DEPARTMENT(Dname, Dnumber, Dmgr_ssn, Dlocations)를 1NF로 만들 때 새 릴레이션 DEPT_LOCATIONS의 기본키는?", options: ["Dlocation", "Dnumber", "{Dnumber, Dlocation}", "{Dname, Dlocation}"], answer: 2, explain: "== 정답: {Dnumber, Dlocation}\n① 위반 속성을 떼고 ② 원래 기본키 Dnumber를 함께 넣고 ③ **둘의 조합**을 새 기본키로." },
  { kind: "ox", id: "q-1nf-3", concept: "first-nf", q: "여러 단계로 중첩된 릴레이션은 1NF 정규화 절차를 재귀적으로 적용해 푼다.", answer: true, explain: "== 정답: O\nRecursive normalization for 1NF (p.26)." },

  // second-nf
  { kind: "mc", id: "q-2nf-1", concept: "second-nf", q: "EMP_PROJ(**Ssn, Pnumber**, Hours, Ename, Pname, Plocation)에서 완전 함수 종속인 것은?", options: ["{Ssn, Pnumber} → Hours", "{Ssn, Pnumber} → Ename", "{Ssn, Pnumber} → Pname", "{Ssn, Pnumber} → Plocation"], answer: 0, explain: "== 정답: {Ssn, Pnumber} → Hours\nHours는 사원과 프로젝트 둘 다 있어야 정해져요. Ename은 Ssn만으로, Pname·Plocation은 Pnumber만으로 정해지니 **부분** 종속." },
  { kind: "mc", id: "q-2nf-2", concept: "second-nf", q: "EMP_PROJ를 2NF로 분해한 결과로 옳은 것은?", options: ["EP1(Ssn, Pnumber, Hours), EP2(Ssn, Ename), EP3(Pnumber, Pname, Plocation)", "EP1(Ssn, Ename, Hours), EP2(Pnumber, Pname, Plocation)", "EP1(Ssn, Pnumber), EP2(Hours, Ename, Pname, Plocation)", "분해할 필요 없다"], answer: 0, explain: "== 정답: EP1(Ssn, Pnumber, Hours), EP2(Ssn, Ena…\n부분 키(Ssn, Pnumber)마다 새 릴레이션을 만들고 그 부분 키에 종속된 속성을 함께 넣어요. 완전 종속인 Hours는 원래 키와 남아요." },
  { kind: "ox", id: "q-2nf-3", concept: "second-nf", q: "기본키가 속성 하나뿐인 릴레이션이 1NF이면 자동으로 2NF이다.", answer: true, explain: "== 정답: O\n부분 종속은 키의 '일부'에 종속하는 것이라 단일 속성 키에는 생길 수 없어요(후보키가 모두 단일 속성일 때)." },
  { kind: "short", id: "q-2nf-4", concept: "second-nf", q: "X에서 어떤 속성 A를 빼도 여전히 X → Y가 성립하면 이 종속을 무엇이라 하는가? (영어 두 단어 또는 한국어)", answers: ["partial functional dependency", "partial dependency", "partial FD", "부분 함수 종속", "부분 종속", "부분함수종속"], explain: "== 정답: partial (functional) dependency\n2NF는 nonprime 속성의 부분 종속을 없앤 것." },

  // third-nf
  { kind: "mc", id: "q-3nf-1", concept: "third-nf", q: "EMP_DEPT에서 Ssn → Dnumber, Dnumber → Dmgr_ssn이 성립하고 Dnumber는 키가 아니다. Ssn → Dmgr_ssn은?", options: ["완전 종속", "부분 종속", "이행 종속", "자명한 종속"], answer: 2, explain: "== 정답: 이행 종속\nZ(Dnumber)가 후보키도 키의 부분집합도 아니고 X → Z, Z → Y가 성립하니 transitive dependency." },
  { kind: "mc", id: "q-3nf-2", concept: "third-nf", q: "General definition of 3NF: for every nontrivial FD X → A in R, either ___.", options: ["X is a superkey, or A is a prime attribute", "X is a superkey", "A is a prime attribute, and X is a key", "X is prime, or A is a superkey"], answer: 0, explain: "== 정답: X is a superkey, or A is a prime attribute\nBCNF는 여기서 'A is prime'을 뺀 것(X가 슈퍼키여야만)." },
  { kind: "mc", id: "q-3nf-3", concept: "third-nf", q: "EMP_DEPT를 3NF로 분해할 때 새 릴레이션의 기본키가 되는 것은?", options: ["Ssn", "Dnumber", "Dmgr_ssn", "{Ssn, Dnumber}"], answer: 1, explain: "== 정답: Dnumber\n이행 종속을 일으킨 FD(Dnumber → Dname, Dmgr_ssn)의 **왼쪽 nonprime 속성**을 새 릴레이션에 넣고 기본키로 → ED2(Dnumber, Dname, Dmgr_ssn)." },
  { kind: "ox", id: "q-3nf-4", concept: "third-nf", q: "It is always possible to obtain a dependency-preserving decomposition in 3NF.", answer: true, explain: "== 정답: O\n3NF 조건 (B) 'A가 prime 속성' 덕분이에요 — 3NF가 BCNF보다 나은 점." },

  // bcnf
  { kind: "ox", id: "q-bc-1", concept: "bcnf", q: "A relation in 3NF is always in BCNF.", answer: false, explain: "== 정답: X\n반대예요. **BCNF면 반드시 3NF**지만 3NF라고 BCNF는 아니에요." },
  { kind: "mc", id: "q-bc-2", concept: "bcnf", q: "3NF이지만 BCNF가 아닌 경우는?", options: ["nonprime 속성이 키의 일부에 종속", "nonprime 속성이 다른 nonprime 속성에 종속", "슈퍼키가 아닌 X가 prime 속성 A를 결정", "속성 값이 원자값이 아님"], answer: 2, explain: "== 정답: 슈퍼키가 아닌 X가 prime 속성 A를 결정\n3NF는 'A가 prime'이면 봐주지만 BCNF는 봐주지 않아요.\n- 'nonprime 속성이 키의 일부에 종속': 2NF 위반, 'nonprime 속성이 다른 nonprime 속성에 종속': 3NF 위반, '속성 값이 원자값이 아님': 1NF 위반" },
  { kind: "mc", id: "q-bc-3", concept: "bcnf", q: "3NF와 비교한 BCNF의 특징으로 옳은 것은?", options: ["언제나 종속성 보존 분해가 가능하다", "더 약한 조건이다", "FD 기반 중복을 모두 없애지만 종속성 보존이 안 될 수 있다", "MVD 중복까지 없앤다"], answer: 2, explain: "== 정답: FD 기반 중복을 모두 없애지만 종속성 보존이 안 될 수 있다\n- 종속성 보존이 언제나 가능한 쪽은 3NF\n- MVD 중복은 4NF가 없앤다" },
  { kind: "mc", id: "q-bc-4", concept: "bcnf", q: "R(A, B, C), 후보키 {A, B}, F = {AB → C, C → B}. R의 정규형으로 가장 정확한 것은?", options: ["2NF까지만", "3NF이지만 BCNF는 아님", "BCNF", "1NF도 아님"], answer: 1, explain: "== 정답: 3NF이지만 BCNF는 아님\n### 풀이\n- C → B: C는 슈퍼키가 아니에요 → **BCNF 위반**\n- 그런데 B는 후보키 {A, B}의 구성원(prime) → 3NF 조건 (B) 만족\n- AB → C는 키라 문제없음\n(사실 {A, C}도 후보키라 C도 prime이에요.)" },

  // decomposition-properties
  { kind: "mc", id: "q-dp-1", concept: "decomposition-properties", q: "R(A, B, C), F = {B → C}. 무손실 조인 분해는?", options: ["R1(A, B), R2(B, C)", "R1(A, B), R2(A, C)", "R1(A, C), R2(B, C)", "셋 다 무손실"], answer: 0, explain: "== 정답: R1(A, B), R2(B, C)\n### 풀이\nR1 ∩ R2 = {B}, R2 − R1 = {C}이고 B → C ∈ F⁺ → 무손실.\n- (A,B),(A,C): 공통 A, A → B도 A → C도 없음 → 손실\n- (A,C),(B,C): 공통 C, C → A도 C → B도 없음 → 손실" },
  { kind: "mc", id: "q-dp-2", concept: "decomposition-properties", q: "Binary decomposition D = {R1, R2} is lossless if and only if ___ is in F⁺.", options: ["(R1 ∪ R2) → (R1 ∩ R2)", "(R1 ∩ R2) → (R1 − R2) or (R1 ∩ R2) → (R2 − R1)", "(R1 − R2) → (R2 − R1)", "R1 → R2"], answer: 1, explain: "== 정답: (R1 ∩ R2) → (R1 − R2) or (R1 ∩ R2) → (…\n공통 속성이 한쪽 릴레이션의 (슈퍼)키가 되면 무손실이에요." },
  { kind: "ox", id: "q-dp-3", concept: "decomposition-properties", q: "Lossless (nonadditive) join property means that no spurious tuples are generated when the decomposed relations are joined.", answer: true, explain: "== 정답: O\n'nonadditive' = 조인했을 때 투플이 **더해지지 않는다**." },
  { kind: "mc", id: "q-dp-4", concept: "decomposition-properties", q: "종속성 보존을 식으로 나타낸 것은?", options: ["F1 ∩ F2 ∩ … ∩ Fm = F", "(F1 ∪ F2 ∪ … ∪ Fm)⁺ = F⁺", "r = *(π_R1(r), …, π_Rm(r))", "R1 ∪ … ∪ Rm = R"], answer: 1, explain: "== 정답: (F1 ∪ … ∪ Fm)⁺ = F⁺\n- 'r = *(π_R1(r), …, π_Rm(r))': 무손실 조인의 정의\n- 'R1 ∪ … ∪ Rm = R': 속성 보존" },
  { kind: "ox", id: "q-dp-5", concept: "decomposition-properties", q: "Normal forms alone guarantee a good database design.", answer: false, explain: "== 정답: X\n정규형만으로는 부족해서 종속성 보존과 무손실 조인 성질이 더 필요해요(Insufficiency of Normal Forms)." },

  // mvd-4nf
  { kind: "mc", id: "q-mv-1", concept: "mvd-4nf", q: "An MVD X ↠ Y in R is trivial if ___.", options: ["X is a superkey", "Y ⊆ X or X ∪ Y = R", "X ∩ Y = ∅", "Y → X"], answer: 1, explain: "== 정답: Y ⊆ X or X ∪ Y = R\n둘 다 아니면 nontrivial MVD." },
  { kind: "mc", id: "q-mv-2", concept: "mvd-4nf", q: "EMP(Ename, Pname, Dname)에서 Ename ↠ Pname | Dname일 때 4NF 분해는?", options: ["(Ename, Pname), (Ename, Dname)", "(Ename, Pname, Dname)를 그대로 둔다", "(Pname, Dname), (Ename)", "(Ename), (Pname), (Dname)"], answer: 0, explain: "== 정답: (Ename, Pname), (Ename, Dname)\nR(X ∪ Y ∪ Z)의 nontrivial MVD X ↠ Y → R(X, Y), R(X, Z)." },
  { kind: "ox", id: "q-mv-3", concept: "mvd-4nf", q: "BCNF는 FD 기반 중복만 해결하므로 BCNF인 릴레이션에도 MVD로 인한 중복이 있을 수 있다.", answer: true, explain: "== 정답: O\nEMP(Ename, Pname, Dname)은 키가 세 속성 전체라 BCNF지만 독립적인 다치 사실 때문에 중복이 있어요." },
  { kind: "short", id: "q-mv-4", concept: "mvd-4nf", q: "4NF: 모든 nontrivial MVD X ↠ Y에 대해 X는 반드시 무엇이어야 하는가? (영어 한 단어)", answers: ["superkey", "super key", "슈퍼키"], explain: "== 정답: superkey\n독립적인 다치 사실은 슈퍼키가 결정해야 해요." },

  // nf-summary
  { kind: "mc", id: "q-nf-1", concept: "nf-summary", q: "정규형과 '없애는 것'의 짝이 틀린 것은?", options: ["1NF — 반복 그룹", "2NF — 부분 종속", "3NF — 이행 종속", "BCNF — MVD 기반 중복"], answer: 3, explain: "== 정답: BCNF — MVD 기반 중복\nBCNF는 **모든 FD 기반 중복**, MVD 기반 중복은 **4NF**." },
  { kind: "mc", id: "q-nf-2", concept: "nf-summary", q: "'비키 속성이 다른 비키 속성을 결정한다'가 주된 원인인 문제를 해결하는 정규형은?", options: ["1NF", "2NF", "3NF", "4NF"], answer: 2, explain: "== 정답: 3NF\n이행 종속 제거." },
  { kind: "mc", id: "q-nf-3", concept: "nf-summary", q: "'복합 키의 일부에 종속하는 비키 속성'을 없애는 정규형은?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 1, explain: "== 정답: 2NF\n부분 종속 제거." },

  // physical-db-challenge
  { kind: "ox", id: "q-pc-1", concept: "physical-db-challenge", q: "In DB systems, performance optimization is essentially minimizing disk I/O overhead.", answer: true, explain: "== 정답: O\n디스크 I/O가 메모리 접근보다 몇 자릿수 느린 병목이라서예요." },
  { kind: "mc", id: "q-pc-2", concept: "physical-db-challenge", q: "용량의 크기 순서로 옳은 것은?", options: ["GPU 메모리 < 주기억장치 << 보조기억장치", "주기억장치 < GPU 메모리 < 보조기억장치", "보조기억장치 < 주기억장치 < GPU 메모리", "모두 비슷하다"], answer: 0, explain: "== 정답: GPU 메모리 < 주기억장치 << 보조기억장치" },
  { kind: "mc", id: "q-pc-3", concept: "physical-db-challenge", q: "Lecture 8의 표에서 접근 시간이 가장 짧은 것은?", options: ["Magnetic disk (~10ms)", "Flash SSD (~50μs)", "Main memory RAM (~30ns)", "USB stick (~100μs)"], answer: 2, explain: "== 정답: RAM (약 30ns)\nRAM 30ns < SSD 50μs < USB 100μs < 자기 디스크 10ms." },

  // hdd-ssd
  { kind: "mc", id: "q-hs-1", concept: "hdd-ssd", q: "HDD에서 데이터를 읽는 시간 중 가장 작은 것은?", options: ["Seek time", "Rotational latency", "Transfer time", "셋 다 같다"], answer: 2, explain: "== 정답: Transfer time (약 0.1ms)\n탐색 약 5ms, 회전 지연 약 5ms에 비해 전송은 아주 짧아요 → 기계적 움직임이 병목." },
  { kind: "short", id: "q-hs-2", concept: "hdd-ssd", q: "SSD에서 LBA를 플래시 메모리의 물리 페이지로 바꾸는 계층의 약어는?", answers: ["FTL", "flash translation layer"], explain: "== 정답: FTL (Flash Translation Layer)\nHDD는 디스크 제어기가 LBA → (실린더, 헤드, 섹터)." },
  { kind: "mc", id: "q-hs-3", concept: "hdd-ssd", q: "SSD의 쓰기 특성으로 옳은 것은?", options: ["In-place overwrite", "Erase-before-write", "Seek before write", "Rotate before write"], answer: 1, explain: "== 정답: Erase-before-write\nHDD는 제자리 덮어쓰기. SSD는 쓰기 전에 지워야 하고, 지우기 단위는 block이에요." },
  { kind: "ox", id: "q-hs-4", concept: "hdd-ssd", q: "SSD는 탐색과 회전이 없으므로 순차 접근과 임의 접근의 성능 차이가 전혀 없다.", answer: false, explain: "== 정답: X\nSSD도 **순차 접근이 여전히 낫다** — 내부 병렬성(채널·플레인)과 매핑 부담 감소 때문." },
  { kind: "mc", id: "q-hs-5", concept: "hdd-ssd", q: "SSD에서 읽기·쓰기 단위와 지우기 단위가 바르게 짝지어진 것은?", options: ["읽기·쓰기 = block, 지우기 = page", "읽기·쓰기 = page, 지우기 = block", "둘 다 page", "둘 다 sector"], answer: 1, explain: "== 정답: 읽기·쓰기 = page, 지우기 = block" },

  // block-io-buffering
  { kind: "mc", id: "q-bb-1", concept: "block-io-buffering", q: "디스크를 레코드 단위가 아니라 블록 단위로 읽는 이유는?", options: ["레코드가 블록보다 크기 때문", "디스크 접근마다 탐색·지연 오버헤드가 커서, 레코드마다 읽으면 I/O 부담이 엄청나기 때문", "SQL이 블록을 요구하기 때문", "SSD에서만 블록 단위가 가능하기 때문"], answer: 1, explain: "== 정답: 디스크 접근마다 탐색·지연 오버헤드가 커서, 레코드마다 읽으면 I/O…\n한 번 갈 때 블록(4KB~1MB)을 통째로 가져와 수십~수천 투플을 함께 처리해요." },
  { kind: "mc", id: "q-bb-2", concept: "block-io-buffering", q: "이중 버퍼링(double buffering)의 효과는?", options: ["버퍼 크기를 두 배로 늘린다", "CPU가 한 버퍼를 처리하는 동안 디스크가 다른 버퍼로 다음 블록을 읽어, 첫 블록 전송 말고는 탐색·회전 지연을 감춘다", "같은 블록을 두 번 읽어 오류를 막는다", "dirty 페이지를 두 번 기록한다"], answer: 1, explain: "== 정답: CPU가 한 버퍼를 처리하는 동안 디스크가 다른 버퍼로 다음 블록을 …\n읽기와 처리를 **병렬로** 한다." },

  // buffer-manager
  { kind: "mc", id: "q-bm-1", concept: "buffer-manager", q: "교체할 페이지의 dirty bit가 1이면 버퍼 관리자는?", options: ["그 페이지를 그냥 버린다", "그 페이지를 디스크에 다시 쓴 뒤 새 페이지를 읽어 온다", "새 페이지 요청을 거절한다", "pin-count를 0으로 만든다"], answer: 1, explain: "== 정답: 디스크에 다시 쓴 뒤 새 페이지를 읽어 온다\ndirty = 메모리에서 수정됐다는 뜻이라 버리면 변경이 사라져요." },
  { kind: "mc", id: "q-bm-2", concept: "buffer-manager", q: "Clock 정책에서 시곗바늘이 플래그가 1인 버퍼를 지나가면?", options: ["그 버퍼를 교체한다", "플래그를 0으로 바꾸고 지나간다", "플래그를 2로 올린다", "바늘이 멈춘다"], answer: 1, explain: "== 정답: 0으로 바꾸고 지나간다\n한 바퀴 도는 동안 다시 쓰이지 않아 0인 채로 남은 블록만 교체돼요." },
  { kind: "mc", id: "q-bm-3", concept: "buffer-manager", q: "LRU 정책의 단점으로 강의에서 든 것은?", options: ["시간 지역성을 이용하지 못한다", "페이지 접근 시각을 기록하는 표를 유지해야 한다", "항상 가장 최근 페이지를 버린다", "dirty bit를 쓸 수 없다"], answer: 1, explain: "== 정답: 접근 시각 기록 표 유지 부담\nClock은 참조 비트만 써서 부담이 작아요(대신 근사)." },
  { kind: "ox", id: "q-bm-4", concept: "buffer-manager", q: "버퍼 관리자의 목표 중 하나는 곧 필요하지 않을 페이지를 교체 대상으로 고르는 것이다.", answer: true, explain: "== 정답: O\n(1) 요청한 페이지가 메모리에 있을 확률 최대화 (2) 가장 덜 해로운 페이지 교체." },

  // record-length
  { kind: "mc", id: "q-rl-1", concept: "record-length", q: "고정 길이 레코드에서 i번째 레코드의 위치를 구하는 식은?", options: ["표 시작 위치 + i × 레코드 크기", "표 시작 위치 + 레코드 크기 / i", "i × 블록 크기", "길이 필드를 차례로 읽어야 한다"], answer: 0, explain: "== 정답: 시작 위치 + i × 레코드 크기\n오프셋 계산이 쉬운 것이 고정 길이의 장점. 가변 길이는 길이 필드·구분 문자가 필요해요." },
  { kind: "mc", id: "q-rl-2", concept: "record-length", q: "가변 길이 레코드의 특징으로 옳은 것은?", options: ["내부 단편화가 크다", "공간 효율이 높지만 관리가 복잡하고 접근이 느리다", "오프셋으로 바로 위치를 계산한다", "VARCHAR에 부적합하다"], answer: 1, explain: "== 정답: 공간 효율이 높지만 관리가 복잡하고 접근이 느리다\n나머지는 모두 고정 길이 레코드의 특징이에요." },

  // blocking-factor
  { kind: "short", id: "q-bf-1", concept: "blocking-factor", q: "블록 크기 B = 4,096바이트, 레코드 크기 R = 100바이트일 때 블로킹 인수 bfr은?", answers: ["40"], hint: "숫자만", explain: "== 정답: 40\nbfr = ⌊4096 / 100⌋ = ⌊40.96⌋ = 40" },
  { kind: "short", id: "q-bf-2", concept: "blocking-factor", q: "B = 4,096바이트, R = 100바이트일 때 블록 하나의 남는(unused) 공간은 몇 바이트인가?", answers: ["96", "96바이트", "96 bytes"], hint: "숫자만", explain: "== 정답: 96\nB − bfr × R = 4096 − 40 × 100 = 96" },
  { kind: "short", id: "q-bf-3", concept: "blocking-factor", q: "bfr = 40일 때 레코드 300,000개 파일에 필요한 블록 수는?", answers: ["7500", "7,500"], hint: "숫자만", explain: "== 정답: 7,500\n⌈300,000 / 40⌉ = 7,500" },
  { kind: "short", id: "q-bf-4", concept: "blocking-factor", q: "B = 1,024바이트, R = 150바이트, 레코드 1,000개일 때 필요한 블록 수는?", answers: ["167"], hint: "숫자만", explain: "== 정답: 167\nbfr = ⌊1024 / 150⌋ = 6, 블록 수 = ⌈1000 / 6⌉ = ⌈166.7⌉ = 167" },
  { kind: "ox", id: "q-bf-5", concept: "blocking-factor", q: "블로킹 인수는 ⌈B / R⌉ (올림)으로 구한다.", answer: false, explain: "== 정답: X\n레코드를 반만 넣을 수 없으니 **내림** ⌊B / R⌋. 올림은 필요한 블록 수 ⌈r / bfr⌉에 써요." },

  // spanned-unspanned
  { kind: "mc", id: "q-su-1", concept: "spanned-unspanned", q: "레코드가 블록보다 클 때 저장할 수 있는 방식은?", options: ["Unspanned", "Spanned", "둘 다 불가능", "고정 길이일 때만 Unspanned"], answer: 1, explain: "== 정답: Spanned\n레코드 일부를 한 블록에, 나머지를 다음 블록에 두고 포인터로 잇는다." },
  { kind: "mc", id: "q-su-2", concept: "spanned-unspanned", q: "Unspanned 레코드의 장점은?", options: ["남는 공간이 없다", "큰 레코드에 효율적이다", "레코드 하나 = 블록 하나라 접근이 단순하다", "I/O가 늘어난다"], answer: 2, explain: "== 정답: 접근이 단순\n나머지 둘(공간 낭비 없음, 큰 레코드에 효율)은 Spanned의 장점." },
  { kind: "ox", id: "q-su-3", concept: "spanned-unspanned", q: "Spanned 방식에서는 첫 블록 끝의 포인터가 레코드의 나머지가 있는 다음 블록을 가리킨다.", answer: true, explain: "== 정답: O" },

  // file-organization
  { kind: "mc", id: "q-fo-1", concept: "file-organization", q: "`WHERE A >= 10 AND A < 50` 같은 범위 질의가 가장 많은 작업에 가장 알맞은 파일 조직은?", options: ["힙 파일", "정렬 파일", "해시 파일", "셋 다 같다"], answer: 1, explain: "== 정답: 정렬 파일\n처음 위치를 이진 검색으로 찾고 순차로 쭉 읽으면 돼요. 해시는 순서가 없어 범위 질의에 나빠요." },
  { kind: "mc", id: "q-fo-2", concept: "file-organization", q: "수백만 사용자의 로그인처럼 정확히 일치하는 검색이 대부분이면 가장 알맞은 것은?", options: ["힙 파일", "정렬 파일", "해시 파일", "spanned 레코드"], answer: 2, explain: "== 정답: 해시 파일\n키 → 해시 함수 → 버킷으로 평균 O(1)." },
  { kind: "mc", id: "q-fo-3", concept: "file-organization", q: "삽입이 매우 빠르고 대량 적재에 좋지만 검색이 O(n)인 파일 조직은?", options: ["Heap file", "Sorted file", "Hash file", "B-tree"], answer: 0, explain: "== 정답: Heap file\n새 레코드를 끝(또는 빈자리)에 그냥 붙인다." },
  { kind: "ox", id: "q-fo-4", concept: "file-organization", q: "외부 해싱에서 해시 함수는 레코드의 정확한 위치가 아니라 블록(버킷) 주소를 돌려준다.", answer: true, explain: "== 정답: O\n버킷 하나 = 디스크 블록 하나 이상." },
  { kind: "mc", id: "q-fo-5", concept: "file-organization", q: "정렬 파일의 단점이 아닌 것은?", options: ["삽입 시 순서 유지를 위해 레코드 이동", "삭제 시 재조직", "정렬 키가 아닌 필드 검색은 O(n)", "범위 질의가 느리다"], answer: 3, explain: "== 정답: 범위 질의가 느리다\n범위 질의는 정렬 파일의 **가장 큰 장점**이에요." },
];
