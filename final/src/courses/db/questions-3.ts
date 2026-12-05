import type { Question } from "@/lib/types";

/* txn · ddl */
export const QUESTIONS_3: Question[] = [
  // txn-acid
  { kind: "mc", id: "q-acid-1", concept: "txn-acid", q: "“Partially executed transactions are not reflected in the database.” Which property is this?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: 0, explain: "== 정답: Atomicity\nall or nothing — 일부만 실행된 트랜잭션은 반영되지 않는다." },
  { kind: "mc", id: "q-acid-2", concept: "txn-acid", q: "슬라이드에서 고립성(Isolation)과 괄호로 함께 적은 개념은?", options: ["Recoverability", "Serializability", "Durability", "Normalization"], answer: 1, explain: "== 정답: Serializability\n각 트랜잭션은 동시 트랜잭션과 격리된다 (Serializability)." },
  { kind: "ox", id: "q-acid-3", concept: "txn-acid", q: "Effects of a committed transaction are permanent even if there are later failures. — 이것은 Consistency의 정의다.", answer: false, explain: "== 정답: X\n커밋된 결과가 장애 뒤에도 남는 것은 **Durability(지속성)**." },
  { kind: "short", id: "q-acid-4", concept: "txn-acid", q: "트랜잭션이 DB를 '하나의 일관된 상태에서 다른 일관된 상태로' 바꿔야 한다는 성질의 영어 이름은?", answers: ["consistency", "일관성"], explain: "== 정답: Consistency (일관성)" },
  { kind: "mc", id: "q-acid-5", concept: "txn-acid", q: "트랜잭션의 정의로 가장 알맞은 것은?", options: ["DB의 물리적 저장 단위", "DB에 대한 논리적 작업 단위", "SQL 문장 하나", "인덱스 블록 하나"], answer: 1, explain: "== 정답: A logical unit of work on the database\nDB를 읽거나 갱신하는 일련의 동작." },

  // txn-states
  { kind: "mc", id: "q-ts-1", concept: "txn-states", q: "마지막 문장까지 실행됐지만 변경을 반영할지 철회할지 아직 확인하는 상태는?", options: ["Active", "Partially committed", "Committed", "Failed"], answer: 1, explain: "== 정답: Partially committed\nafter the final statement has been executed." },
  { kind: "mc", id: "q-ts-2", concept: "txn-states", q: "Failed 상태의 트랜잭션이 해야 하는 일은?", options: ["바로 다시 커밋한다", "롤백해서 효과를 되돌린다", "Partially committed로 돌아간다", "아무것도 하지 않는다"], answer: 1, explain: "== 정답: 롤백\nThe transaction has to be rolled back to undo the effect." },
  { kind: "ox", id: "q-ts-3", concept: "txn-states", q: "트랜잭션은 Partially committed 상태에서도 Abort되어 Failed로 갈 수 있다.", answer: true, explain: "== 정답: O\n상태도에서 Active와 Partially committed 둘 다 Abort → Failed." },
  { kind: "short", id: "q-ts-4", concept: "txn-states", q: "트랜잭션이 실행되는 동안 머무는 초기 상태의 영어 이름은?", answers: ["active", "활성"], explain: "== 정답: Active" },

  // concurrent-exec
  { kind: "mc", id: "q-ce-1", concept: "concurrent-exec", q: "트랜잭션 동시 실행의 이점으로 슬라이드에 나온 것은?", options: ["저장 공간 감소", "처리량 증가와 응답 시간 감소", "정규화 단계 감소", "인덱스 불필요"], answer: 1, explain: "== 정답: 처리량↑, 응답 시간↓\n프로세서·디스크 활용도 증가 → higher throughput, 대기 시간 감소 → lower response time." },
  { kind: "mc", id: "q-ce-2", concept: "concurrent-exec", q: "다음 중 동시 실행의 문제로 슬라이드에 나오지 않은 것은?", options: ["Lost update problem", "Uncommitted dependency problem", "Inconsistent analysis problem", "Spurious tuple problem"], answer: 3, explain: "== 정답: Spurious tuple problem\n가짜 투플은 7강(정규화)의 문제." },

  // lost-update
  { kind: "short", id: "q-lu-1", concept: "lost-update", q: "갱신 손실 예제(X = 100, T1 출금 10, T2 입금 100)에서 표대로 실행했을 때 최종 잔액은?", answers: ["90", "$90"], hint: "숫자만", explain: "== 정답: 90\nT1이 T2 커밋 전에 100을 읽고 90을 써서 T2의 200을 덮어썼다. 기대값은 190." },
  { kind: "mc", id: "q-lu-2", concept: "lost-update", q: "“One successfully completed transaction is overridden by another transaction.” 어떤 문제인가?", options: ["Lost update", "Uncommitted dependency", "Inconsistent analysis", "Deadlock"], answer: 0, explain: "== 정답: Lost update" },
  { kind: "mc", id: "q-lu-3", concept: "lost-update", q: "슬라이드가 제시한 갱신 손실의 해결 방향은?", options: ["T1의 write를 먼저 한다", "T2가 커밋될 때까지 T1의 read를 막는다", "두 트랜잭션을 모두 철회한다", "인덱스를 만든다"], answer: 1, explain: "== 정답: Preventing the read operation of T1 until T2 is committed" },

  // uncommitted-dependency
  { kind: "short", id: "q-ud-1", concept: "uncommitted-dependency", q: "커밋되지 않은 의존성 예제에서 T4가 롤백된 뒤 T3가 기록한 최종 잔액은? (올바른 값은 90)", answers: ["190", "$190"], hint: "숫자만", explain: "== 정답: 190\nT3가 T4의 커밋 전 중간 결과 200을 읽고 10을 뺐다." },
  { kind: "mc", id: "q-ud-2", concept: "uncommitted-dependency", q: "“One transaction can see intermediate results of another transaction before commit.” 어떤 문제인가?", options: ["Lost update", "Uncommitted dependency", "Inconsistent analysis", "Phantom"], answer: 1, explain: "== 정답: Uncommitted dependency" },

  // inconsistent-analysis
  { kind: "short", id: "q-ia-1", concept: "inconsistent-analysis", q: "모순된 분석 예제에서 T6이 얻은 합계는? (기대값 175)", answers: ["185", "$185"], hint: "숫자만", explain: "== 정답: 185\nX는 갱신 전 100, Z는 갱신 후 35를 읽어 $10이 더 많다." },
  { kind: "mc", id: "q-ia-2", concept: "inconsistent-analysis", q: "이 강의 슬라이드에서 'dirty read problem'이라고도 부른다고 한 문제는?", options: ["Lost update", "Uncommitted dependency", "Inconsistent analysis", "Cascading rollback"], answer: 2, explain: "== 정답: Inconsistent analysis\n슬라이드 p.8: Also referred to as a dirty read problem. (다른 교재에선 uncommitted dependency를 dirty read라 부르기도 한다)" },

  // schedule
  { kind: "mc", id: "q-sc-1", concept: "schedule", q: "모든 트랜잭션을 직렬로 실행하는 단순한 해법의 단점은?", options: ["일관성이 깨진다", "병렬성이 제한된다", "원자성이 깨진다", "롤백이 불가능하다"], answer: 1, explain: "== 정답: This limits the degree of parallelism" },
  { kind: "ox", id: "q-sc-2", concept: "schedule", q: "Not all non-serial schedules are correct.", answer: true, explain: "== 정답: O\n그래서 간섭 없는 비직렬 스케줄을 찾는 게 동시성 제어의 목표." },
  { kind: "mc", id: "q-sc-3", concept: "schedule", q: "동시성 제어의 목표로 슬라이드가 강조한 것은?", options: ["모든 스케줄을 직렬로 바꾸기", "서로 간섭하지 않고 동시에 실행되는 비직렬 스케줄 찾기", "트랜잭션 수 줄이기", "모든 트랜잭션을 철회하기"], answer: 1, explain: "== 정답: to find non-serial schedules to execute transactions concurrently without interfering with one another" },

  // serializability
  { kind: "mc", id: "q-sr-1", concept: "serializability", q: "스케줄이 직렬 가능(serializable)하다는 뜻은?", options: ["직렬 스케줄이다", "어떤 직렬 스케줄과 동등하다", "트랜잭션이 하나뿐이다", "충돌이 하나도 없다"], answer: 1, explain: "== 정답: equivalent to a serial schedule" },
  { kind: "short", id: "q-sr-2", concept: "serializability", q: "bal_x = 1000, bal_y = 2000에서 직렬 스케줄 <T7, T8> (T7: X→Y $50, T8: X의 10%를 Y로) 후 bal_x는?", answers: ["855"], hint: "숫자만", explain: "== 정답: 855\nT7 후 X = 950, T8이 95를 옮겨 X = 855, Y = 2145." },
  { kind: "short", id: "q-sr-3", concept: "serializability", q: "같은 초기값에서 직렬 스케줄 <T8, T7> 후 bal_y는?", answers: ["2150"], hint: "숫자만", explain: "== 정답: 2150\nT8: temp = 100 → X = 900, Y = 2100 / T7: X = 850, Y = 2150." },
  { kind: "mc", id: "q-sr-4", concept: "serializability", q: "비직렬 스케줄 결과가 bal_x = 950, bal_y = 2100일 때 판단은?", options: ["<T7, T8>과 같으니 직렬 가능", "<T8, T7>과 같으니 직렬 가능", "어느 직렬 결과와도 달라 직렬 가능하지 않다", "판단할 수 없다"], answer: 2, explain: "== 정답: 직렬 가능하지 않다\n직렬 결과는 855/2145 또는 850/2150. 합계도 3050 ≠ 3000." },

  // conflict
  { kind: "mc", id: "q-cf-1", concept: "conflict", q: "같은 데이터 항목 Q에 대한 두 명령 중 충돌하지 않는 조합은?", options: ["read(Q), read(Q)", "read(Q), write(Q)", "write(Q), read(Q)", "write(Q), write(Q)"], answer: 0, explain: "== 정답: read-read\n적어도 하나가 write여야 충돌." },
  { kind: "ox", id: "q-cf-2", concept: "conflict", q: "두 트랜잭션이 서로 다른 데이터 항목에 write하면 충돌한다.", answer: false, explain: "== 정답: X\n완전히 다른 데이터 항목이면 충돌하지 않는다." },

  // precedence-graph
  { kind: "mc", id: "q-pg-1", concept: "precedence-graph", q: "선행 그래프로 충돌 직렬 가능성을 판정하는 기준은?", options: ["간선이 하나도 없어야 한다", "사이클이 없으면 직렬 가능하다", "노드 수가 2개 이하여야 한다", "사이클이 있으면 직렬 가능하다"], answer: 1, explain: "== 정답: 사이클이 없으면(그리고 그때에만) 직렬 가능\nIf there exists a cycle, the schedule is not serializable." },
  { kind: "mc", id: "q-pg-2", concept: "precedence-graph", q: "Ti가 write_item(X)를 한 뒤 Tj가 read_item(X)를 한다. 선행 그래프의 간선은?", options: ["Ti → Tj", "Tj → Ti", "양방향", "간선 없음"], answer: 0, explain: "== 정답: Ti → Tj\n먼저 실행한 쪽 → 나중 쪽." },
  { kind: "mc", id: "q-pg-3", concept: "precedence-graph", q: "선행 그래프에서 간선을 만들지 않는 경우는?", options: ["W 후 R", "R 후 W", "W 후 W", "R 후 R"], answer: 3, explain: "== 정답: R 후 R\n읽기끼리는 충돌하지 않는다." },
  { kind: "short", id: "q-pg-4", concept: "precedence-graph", q: "연습 1(p.18)에서 스케줄 F와 동등한 직렬 스케줄은? (예: T1 T2 T3 형식)", answers: ["T3 T1 T2", "t3 t1 t2", "T3T1T2", "T3→T1→T2", "T3 → T1 → T2"], explain: "== 정답: T3 → T1 → T2\n스케줄 E는 사이클이 있어 동등한 직렬 스케줄이 없다." },
  { kind: "open", id: "q-pg-5", concept: "precedence-graph", q: "두 트랜잭션 스케줄: T1 read(X), T2 read(X), T2 write(X), T1 write(X). 선행 그래프를 그리고 직렬 가능한지 답하시오.", answer: "T1 read(X) 후 T2 write(X) → T1 → T2\nT2 read(X) 후 T1 write(X) → T2 → T1\nT2 write(X) 후 T1 write(X) → T2 → T1\n→ T1 ⇄ T2 사이클이 있으므로 직렬 가능하지 않다 (갱신 손실 패턴).", explain: "충돌 쌍마다 '먼저 → 나중' 간선을 긋고 사이클을 확인한다." },

  // sql-create
  { kind: "mc", id: "q-cr-1", concept: "sql-create", q: "DDL에 속하지 않는 명령은?", options: ["CREATE", "ALTER", "DROP", "UPDATE"], answer: 3, explain: "== 정답: UPDATE\nUPDATE는 DML(INSERT, UPDATE, DELETE)." },
  { kind: "ox", id: "q-cr-2", concept: "sql-create", q: "기본키(PRIMARY KEY) 속성에는 중복 값은 안 되지만 NULL은 넣을 수 있다.", answer: false, explain: "== 정답: X\n기본키는 중복·NULL 모두 불가." },
  { kind: "mc", id: "q-cr-3", concept: "sql-create", q: "최대 n글자 문자열을 저장하는 데이터 타입은?", options: ["INTEGER", "VARCHAR(n)", "DATE", "CHECK(n)"], answer: 1, explain: "== 정답: VARCHAR(n)" },

  // sql-constraints
  { kind: "mc", id: "q-cn-1", concept: "sql-constraints", q: "NewOrders에 없는 고객 번호(custid)로 주문을 넣으면 나는 오류는?", options: ["ERROR 1452", "ERROR 1451", "ERROR 3730", "ERROR 1175"], answer: 0, explain: "== 정답: ERROR 1452 (외래키 위반)\n1451은 참조 중인 부모 행 삭제, 3730은 참조 중인 테이블 DROP, 1175는 Safe Updates." },
  { kind: "mc", id: "q-cn-2", concept: "sql-constraints", q: "ON DELETE CASCADE의 의미는?", options: ["고객을 지우면 주문도 함께 삭제", "고객 삭제를 거절", "주문의 custid를 NULL로", "고객 테이블을 DROP"], answer: 0, explain: "== 정답: 고객 삭제 시 주문도 함께 삭제" },
  { kind: "short", id: "q-cn-3", concept: "sql-constraints", q: "score INTEGER CHECK (score BETWEEN 1 AND 5)에 6을 넣으면 나는 오류 번호는?", answers: ["3819", "ERROR 3819"], hint: "숫자만", explain: "== 정답: 3819 (CHECK 위반)" },
  { kind: "mc", id: "q-cn-4", concept: "sql-constraints", q: "값을 주지 않았을 때 넣을 기본값을 정하는 제약조건은?", options: ["NOT NULL", "UNIQUE", "DEFAULT", "CHECK"], answer: 2, explain: "== 정답: DEFAULT\n예: price INTEGER DEFAULT 10000." },

  // sql-alter-drop
  { kind: "mc", id: "q-ad-1", concept: "sql-alter-drop", q: "NewBook의 isbn 속성 타입을 INTEGER로 바꾸는 문장은?", options: ["ALTER TABLE NewBook ADD isbn INTEGER;", "ALTER TABLE NewBook MODIFY isbn INTEGER;", "ALTER TABLE NewBook DROP COLUMN isbn;", "UPDATE NewBook SET isbn = INTEGER;"], answer: 1, explain: "== 정답: MODIFY\n타입까지 다시 쓴다 (질의 3-38)." },
  { kind: "mc", id: "q-ad-2", concept: "sql-alter-drop", q: "NewOrders가 NewCustomer를 외래키로 참조할 때 두 테이블을 지우는 올바른 순서는?", options: ["NewCustomer → NewOrders", "NewOrders → NewCustomer", "순서 상관없음", "둘 다 지울 수 없음"], answer: 1, explain: "== 정답: 자식(NewOrders) 먼저 → 부모\n반대로 하면 ERROR 3730." },
  { kind: "ox", id: "q-ad-3", concept: "sql-alter-drop", q: "DROP TABLE은 행만 지우고 테이블 구조는 남긴다.", answer: false, explain: "== 정답: X\nDROP TABLE은 테이블 자체를 삭제. 행만 지우는 건 DELETE FROM." },
  { kind: "short", id: "q-ad-4", concept: "sql-alter-drop", q: "다른 테이블이 참조 중인 테이블을 DROP하면 나는 오류 번호는?", answers: ["3730", "ERROR 3730"], hint: "숫자만", explain: "== 정답: 3730" },

  // sql-insert
  { kind: "mc", id: "q-in-1", concept: "sql-insert", q: "INSERT INTO Book(bookid, bookname, publisher) VALUES (14, '스포츠 의학', '한솔의학서적'); 실행 후 price 값은?", options: ["0", "NULL", "오류", "90000"], answer: 1, explain: "== 정답: NULL\n빠진 속성은 NULL이 들어간다." },
  { kind: "mc", id: "q-in-2", concept: "sql-insert", q: "다른 테이블의 조회 결과를 한꺼번에 넣는 방법은?", options: ["INSERT … VALUES 여러 번", "INSERT INTO … SELECT …", "UPDATE … SET … SELECT", "CREATE … AS VALUES"], answer: 1, explain: "== 정답: INSERT INTO … SELECT … (질의 3-46, 대량 삽입)" },

  // sql-update-delete
  { kind: "short", id: "q-ud2-1", concept: "sql-update-delete", q: "UPDATE Book SET price = price * 1.1 WHERE publisher = '굿스포츠'; 실행 후 원래 8000원이던 '피겨 교본'의 가격은?", answers: ["8800"], hint: "숫자만", explain: "== 정답: 8800\n7000 → 7700, 6000 → 6600." },
  { kind: "mc", id: "q-ud2-2", concept: "sql-update-delete", q: "주문이 2건 있는 김연아(custid 2)를 DELETE FROM Customer WHERE custid = 2;로 지우면?", options: ["삭제된다", "ERROR 1451로 거절된다", "주문도 함께 삭제된다", "ERROR 1175"], answer: 1, explain: "== 정답: ERROR 1451\nOrders.custid가 참조 중이라 거절 (CASCADE가 없는 Orders)." },
  { kind: "mc", id: "q-ud2-3", concept: "sql-update-delete", q: "Safe Updates 모드에서 WHERE에 키 없이 UPDATE하면 나는 오류와 끄는 방법은?", options: ["1452 / SET FOREIGN_KEY_CHECKS = 0", "1175 / SET SQL_SAFE_UPDATES = 0", "3819 / DROP CHECK", "1064 / 세미콜론 추가"], answer: 1, explain: "== 정답: ERROR 1175, SET SQL_SAFE_UPDATES = 0;" },
  { kind: "ox", id: "q-ud2-4", concept: "sql-update-delete", q: "WHERE 없는 DELETE FROM Customer; 는 모든 행을 지우려 한다.", answer: true, explain: "== 정답: O\nWHERE 없는 DELETE = 모든 행 삭제 (참조 중이면 1451, Safe Updates면 1175로 막힘)." },
];
