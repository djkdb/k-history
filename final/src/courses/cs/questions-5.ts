import type { Question } from "@/lib/types";

/* db */
export const QUESTIONS_5: Question[] = [
  // db-need
  { kind: "mc", id: "cs-q5-dn-1", concept: "db-need", q: "프로그램이 종료된 후에도 데이터를 다시 쓸 수 있도록 저장장치에 보관하는 것은?", options: ["영속적 저장", "캐시", "인터럽트", "스풀링"], answer: 0, explain: "== 정답: 영속적 저장(Persistent Storage)" },
  { kind: "mc", id: "cs-q5-dn-2", concept: "db-need", q: "주소 변경을 학사 담당 파일에만 반영하고 도서관·학과 사무실 파일은 그대로 두었을 때 생기는 문제는?", options: ["데이터 불일치", "교착 상태", "패딩", "오버라이딩"], answer: 0, explain: "== 정답: 데이터 불일치" },
  { kind: "mc", id: "cs-q5-dn-3", concept: "db-need", q: "파일로 데이터를 직접 관리할 때의 어려움이 아닌 것은?", options: ["SQL로 원하는 조건만 지정하면 된다", "데이터 중복", "동시 사용 시 충돌", "검색·복구 등을 직접 구현해야 하는 부담"], answer: 0, explain: "== 정답: SQL 지정 ✗ — 그것은 DBMS를 쓸 때의 장점" },
  { kind: "ox", id: "cs-q5-dn-4", concept: "db-need", q: "배열·구조체에 저장한 메모리 데이터는 별도로 저장하지 않아도 프로그램 종료 후 유지된다.", answer: false, explain: "== 정답: X" },

  // db-dbms
  { kind: "mc", id: "cs-q5-dd-1", concept: "db-dbms", q: "데이터베이스의 저장·조회·추가·수정·삭제 등을 관리하는 소프트웨어는?", options: ["DBMS", "DB", "응용 프로그램", "JSON"], answer: 0, explain: "== 정답: DBMS" },
  { kind: "mc", id: "cs-q5-dd-2", concept: "db-dbms", q: "'관련 데이터를 체계적으로 구성하여 저장한 집합'은?", options: ["데이터베이스(DB)", "DBMS", "스키마", "트랜잭션"], answer: 0, explain: "== 정답: 데이터베이스" },
  { kind: "ox", id: "cs-q5-dd-3", concept: "db-dbms", q: "응용 프로그램은 데이터베이스의 저장 구조를 직접 처리하지 않고 DBMS에 필요한 작업을 요청한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q5-dd-4", concept: "db-dbms", q: "DB와 DBMS는 같은 뜻으로, 둘 다 데이터를 관리하는 소프트웨어를 가리킨다.", answer: false, explain: "== 정답: X\nDB는 데이터의 집합, DBMS는 소프트웨어." },

  // db-request-flow
  { kind: "mc", id: "cs-q5-rf-1", concept: "db-request-flow", q: "웹 서비스에서 DBMS에 SQL 질의를 전달하는 것은?", options: ["서버 응용 프로그램", "웹 브라우저", "DNS 서버", "라우터"], answer: 0, explain: "== 정답: 서버 응용 프로그램\n브라우저는 HTTP로 서버에 요청한다." },
  { kind: "mc", id: "cs-q5-rf-2", concept: "db-request-flow", q: "서버 응용 프로그램이 조회 결과를 브라우저에 응답할 때 주로 쓰는 형식은?", options: ["HTML 또는 JSON", "기계어", "바이트코드", "목적 파일"], answer: 0, explain: "== 정답: HTML 또는 JSON" },
  { kind: "ox", id: "cs-q5-rf-3", concept: "db-request-flow", q: "HTTP는 웹 요청·응답에, SQL은 DBMS에 데이터 처리를 요청하는 데 사용된다.", answer: true, explain: "== 정답: O" },

  // dbms-functions
  { kind: "mc", id: "cs-q5-df-1", concept: "dbms-functions", q: "수강신청에서 '동일 과목의 중복 신청 방지'를 담당하는 DBMS 기능은?", options: ["제약조건", "동시성 제어", "접근 권한", "장애 복구"], answer: 0, explain: "== 정답: 제약조건" },
  { kind: "mc", id: "cs-q5-df-2", concept: "dbms-functions", q: "'권한 없는 성적 변경 제한'에 해당하는 DBMS 기능은?", options: ["접근 권한", "제약조건", "저장과 검색", "동시성 제어"], answer: 0, explain: "== 정답: 접근 권한" },
  { kind: "mc", id: "cs-q5-df-3", concept: "dbms-functions", q: "'여러 학생의 동시 신청 처리 조정'에 해당하는 DBMS 기능은?", options: ["동시성 제어", "접근 권한", "장애 복구", "제약조건"], answer: 0, explain: "== 정답: 동시성 제어" },
  { kind: "mc", id: "cs-q5-df-4", concept: "dbms-functions", q: "'장애 발생 후 미완료 작업 취소 및 확정된 변경 유지'에 해당하는 기능은?", options: ["장애 복구", "접근 권한", "제약조건", "인덱스"], answer: 0, explain: "== 정답: 장애 복구" },

  // server-embedded-dbms
  { kind: "mc", id: "cs-q5-se-1", concept: "server-embedded-dbms", q: "내장형 DBMS의 대표 예는?", options: ["SQLite", "MySQL", "PostgreSQL", "Oracle Database"], answer: 0, explain: "== 정답: SQLite (DuckDB도 내장형)" },
  { kind: "mc", id: "cs-q5-se-2", concept: "server-embedded-dbms", q: "서버형 DBMS에서 응용 프로그램이 데이터에 접근하는 방법은?", options: ["DBMS 서버에 접속하여 요청", "DBMS 라이브러리의 함수 호출", "파일을 직접 수정", "JSON 파일 열기"], answer: 0, explain: "== 정답: 서버에 접속하여 요청\n내장형은 라이브러리 함수 호출." },
  { kind: "mc", id: "cs-q5-se-3", concept: "server-embedded-dbms", q: "대학 수강신청처럼 여러 응용 프로그램이 데이터를 공유하는 환경에 적합한 것은?", options: ["서버형 DBMS", "내장형 DBMS", "키값 캐시만", "스프레드시트"], answer: 0, explain: "== 정답: 서버형 DBMS" },
  { kind: "ox", id: "cs-q5-se-4", concept: "server-embedded-dbms", q: "스마트폰 앱처럼 별도의 DBMS 서버 없이 데이터를 관리하는 환경에는 내장형 DBMS가 적합하다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q5-se-5", concept: "server-embedded-dbms", q: "내장형 DBMS는 데이터베이스를 관리하지 않고 파일만 저장한다.", answer: false, explain: "== 정답: X\n두 방식 모두 DB를 관리하며 실행 위치와 접근 방식이 다르다." },

  // table-schema
  { kind: "mc", id: "cs-q5-ts-1", concept: "table-schema", q: "테이블의 열 이름·자료형·제약조건 등 DB의 구조와 규칙을 정의한 설계 정보는?", options: ["스키마", "인덱스", "뷰", "로그"], answer: 0, explain: "== 정답: 스키마" },
  { kind: "mc", id: "cs-q5-ts-2", concept: "table-schema", q: "C 구조체에 비유할 때 테이블의 '열'에 해당하는 것은?", options: ["구조체 멤버", "구조체 변수 하나", "포인터", "함수"], answer: 0, explain: "== 정답: 구조체 멤버\n행은 구조체 변수 하나." },
  { kind: "mc", id: "cs-q5-ts-3", concept: "table-schema", q: "NULL에 대한 설명으로 옳은 것은?", options: ["값이 없거나 알려지지 않은 상태", "숫자 0", "빈 문자열", "공백 한 칸"], answer: 0, explain: "== 정답: 값이 없거나 알려지지 않은 상태" },
  { kind: "mc", id: "cs-q5-ts-4", concept: "table-schema", q: "VARCHAR(20)의 의미는?", options: ["최대 20자의 가변 길이 문자열", "항상 20자인 고정 길이 문자열", "20바이트 정수", "20개의 열"], answer: 0, explain: "== 정답: 최대 20자 가변 길이\nCHAR(8)은 고정 길이 8자." },
  { kind: "ox", id: "cs-q5-ts-5", concept: "table-schema", q: "학번은 계산보다 식별 목적으로 쓰이므로 문자열 자료형으로 정의할 수 있다.", answer: true, explain: "== 정답: O (CHAR(8))" },
  { kind: "short", id: "cs-q5-ts-6", concept: "table-schema", q: "테이블을 생성하고 구조를 정의하는 SQL 구문은? (두 단어)", answers: ["CREATE TABLE", "create table"], explain: "== 정답: CREATE TABLE" },
  { kind: "mc", id: "cs-q5-ts-7", concept: "table-schema", q: "관계형 데이터베이스에서 '하나의 대상이나 관계에 대한 정보'를 나타내는 것은?", options: ["행(Row)", "열(Column)", "스키마", "인덱스"], answer: 0, explain: "== 정답: 행\n열은 정보의 항목(속성)." },

  // primary-foreign-key
  { kind: "mc", id: "cs-q5-pk-1", concept: "primary-foreign-key", q: "STUDENT 테이블에서 기본키로 가장 적합한 열은?", options: ["학번", "이름", "주소", "학과"], answer: 0, explain: "== 정답: 학번\n이름은 동명이인, 주소·학과는 여러 학생이 같을 수 있다." },
  { kind: "mc", id: "cs-q5-pk-2", concept: "primary-foreign-key", q: "다른 테이블의 기본키를 참조하여 테이블 사이의 관계를 표현하는 키는?", options: ["외래키", "기본키", "인덱스", "뷰"], answer: 0, explain: "== 정답: 외래키(FK)" },
  { kind: "ox", id: "cs-q5-pk-3", concept: "primary-foreign-key", q: "외래키 열에는 같은 값이 여러 행에 반복될 수 없다.", answer: false, explain: "== 정답: X\n같은 학생의 여러 수강신청처럼 반복될 수 있다." },
  { kind: "ox", id: "cs-q5-pk-4", concept: "primary-foreign-key", q: "기본키 값은 중복될 수 없고 NULL도 허용되지 않는다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q5-pk-5", concept: "primary-foreign-key", q: "기본키는 반드시 하나의 열로만 지정해야 한다.", answer: false, explain: "== 정답: X\n여러 열의 조합(복합 기본키)도 가능하다." },

  // composite-key
  { kind: "mc", id: "cs-q5-ck-1", concept: "composite-key", q: "ENROLLMENT(수강) 테이블에서 각 수강신청을 구별하는 기본키는?", options: ["(학번, 과목코드)", "학번", "과목코드", "이름"], answer: 0, explain: "== 정답: (학번, 과목코드) 복합 기본키" },
  { kind: "mc", id: "cs-q5-ck-2", concept: "composite-key", q: "ENROLLMENT에서 학번만으로 행을 구별할 수 없는 이유는?", options: ["한 학생이 여러 과목을 신청할 수 있어서", "학번이 NULL이라서", "학번이 숫자라서", "학번은 외래키가 될 수 없어서"], answer: 0, explain: "== 정답: 한 학생이 여러 과목 신청" },
  { kind: "mc", id: "cs-q5-ck-3", concept: "composite-key", q: "(20260001, CS101), (20260001, CS102)가 있을 때 (20260001, CS102)를 다시 입력하면?", options: ["복합 기본키 중복으로 거부", "허용", "외래키 위반으로 거부", "NOT NULL 위반"], answer: 0, explain: "== 정답: 복합 기본키 중복 → 거부" },
  { kind: "ox", id: "cs-q5-ck-4", concept: "composite-key", q: "ENROLLMENT의 학번과 과목코드는 각각 외래키이면서, 두 열의 조합이 복합 기본키가 될 수 있다.", answer: true, explain: "== 정답: O (PK, FK)" },

  // table-split
  { kind: "mc", id: "cs-q5-tp-1", concept: "table-split", q: "학생·수강·과목 정보를 하나의 테이블에 저장할 때의 문제는?", options: ["이름·주소가 여러 행에 반복 저장되어 수정 시 불일치가 생길 수 있다", "기본키를 지정할 수 없다", "JOIN이 필요하다", "데이터가 영속적으로 저장되지 않는다"], answer: 0, explain: "== 정답: 반복 저장 → 불일치" },
  { kind: "ox", id: "cs-q5-tp-2", concept: "table-split", q: "통합 테이블이 복합 기본키 제약을 만족하면 같은 학생의 주소가 서로 다르게 저장되는 일은 생기지 않는다.", answer: false, explain: "== 정답: X\n기본키 제약을 만족해도 중복 저장으로 인한 불일치는 막지 못한다." },
  { kind: "mc", id: "cs-q5-tp-3", concept: "table-split", q: "테이블을 STUDENT·COURSE·ENROLLMENT로 분리한 뒤 학생 주소가 바뀌면?", options: ["STUDENT의 한 행만 수정하면 된다", "ENROLLMENT의 모든 행을 수정해야 한다", "COURSE도 수정해야 한다", "테이블을 다시 만들어야 한다"], answer: 0, explain: "== 정답: STUDENT 한 행만" },
  { kind: "ox", id: "cs-q5-tp-4", concept: "table-split", q: "테이블을 분리하더라도 키를 이용해 필요한 정보를 다시 연결할 수 있다.", answer: true, explain: "== 정답: O\n김민수 → CS102 → C프로그래밍" },

  // sql-overview
  { kind: "mc", id: "cs-q5-so-1", concept: "sql-overview", q: "기존 테이블에 열을 추가·삭제할 때 쓰는 SQL 구문은?", options: ["ALTER TABLE", "UPDATE", "INSERT INTO", "DELETE FROM"], answer: 0, explain: "== 정답: ALTER TABLE (ADD COLUMN, DROP COLUMN)" },
  { kind: "mc", id: "cs-q5-so-2", concept: "sql-overview", q: "기존 행의 값을 수정하는 SQL 구문은?", options: ["UPDATE ... SET", "ALTER TABLE", "INSERT INTO", "CREATE TABLE"], answer: 0, explain: "== 정답: UPDATE, SET" },
  { kind: "ox", id: "cs-q5-so-3", concept: "sql-overview", q: "SQL을 쓰면 응용 프로그램은 데이터의 실제 저장 위치나 저장 방식을 알 필요가 없다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q5-so-4", concept: "sql-overview", q: "집계 함수는 반드시 GROUP BY와 함께 써야 한다.", answer: false, explain: "== 정답: X\nGROUP BY 없이도 집계 함수를 사용할 수 있다(전체 행 대상)." },
  { kind: "mc", id: "cs-q5-so-5", concept: "sql-overview", q: "WHERE를 사용하여 대상 행의 조건을 지정할 수 있는 구문이 아닌 것은?", options: ["INSERT INTO ... VALUES", "SELECT", "UPDATE", "DELETE"], answer: 0, explain: "== 정답: INSERT ... VALUES\nWHERE는 SELECT·UPDATE·DELETE에서 쓴다." },

  // sql-select
  { kind: "mc", id: "cs-q5-sl-1", concept: "sql-select", q: "SELECT 문에서 '조회할 행의 조건'을 지정하는 절은?", options: ["WHERE", "SELECT", "FROM", "ORDER BY"], answer: 0, explain: "== 정답: WHERE\nSELECT는 열, FROM은 테이블, ORDER BY는 정렬." },
  { kind: "mc", id: "cs-q5-sl-2", concept: "sql-select", q: "ORDER BY에서 정렬 방향을 지정하지 않았을 때의 기본 정렬은?", options: ["오름차순", "내림차순", "무작위", "입력 순서"], answer: 0, explain: "== 정답: 오름차순" },
  { kind: "ox", id: "cs-q5-sl-3", concept: "sql-select", q: "SELECT 문에서 WHERE를 생략하면 아무 행도 조회되지 않는다.", answer: false, explain: "== 정답: X\nWHERE를 생략하면 모든 행이 조회 대상이 된다." },
  { kind: "mc", id: "cs-q5-sl-4", concept: "sql-select", q: "SQL에서 '같지 않다'를 나타내는 연산자는?", options: ["<> 또는 !=", "==", "=/=", "><"], answer: 0, explain: "== 정답: <> 또는 !=" },
  { kind: "mc", id: "cs-q5-sl-5", concept: "sql-select", q: "WHERE NOT (department = '소프트웨어학부')의 결과는?", options: ["소프트웨어학부가 아닌 학생", "소프트웨어학부 학생", "모든 학생", "아무도 없음"], answer: 0, explain: "== 정답: 소프트웨어학부가 아닌 학생" },

  // sql-dml
  { kind: "mc", id: "cs-q5-dl-1", concept: "sql-dml", q: "UPDATE 문에서 WHERE를 생략하면?", options: ["모든 행이 수정 대상이 된다", "첫 번째 행만 수정된다", "오류가 발생해 아무것도 안 바뀐다", "마지막 행만 수정된다"], answer: 0, explain: "== 정답: 모든 행 수정" },
  { kind: "mc", id: "cs-q5-dl-2", concept: "sql-dml", q: "테이블의 '열 자체'를 삭제하려면?", options: ["ALTER TABLE ... DROP COLUMN", "DELETE FROM", "UPDATE ... SET NULL", "ROLLBACK"], answer: 0, explain: "== 정답: ALTER TABLE ... DROP COLUMN\nDELETE는 행을 삭제한다." },
  { kind: "ox", id: "cs-q5-dl-3", concept: "sql-dml", q: "INSERT INTO에서 지정한 열 이름과 VALUES의 값은 같은 순서로 대응한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q5-dl-4", concept: "sql-dml", q: "임유진(20260004)의 CS102 신청을 취소하는 SQL은?", options: ["DELETE FROM ENROLLMENT WHERE student_id = '20260004' AND course_id = 'CS102';", "DROP COLUMN CS102;", "UPDATE ENROLLMENT SET course_id = NULL;", "DELETE FROM ENROLLMENT;"], answer: 0, explain: "== 정답: DELETE FROM ... WHERE 두 조건 AND" },
  { kind: "short", id: "cs-q5-dl-5", concept: "sql-dml", q: "학생 5명인 STUDENT에 INSERT로 한 명을 추가하면 학생 수는? (숫자만)", answers: ["6"], explain: "== 정답: 6" },

  // alter-table
  { kind: "mc", id: "cs-q5-at-1", concept: "alter-table", q: "ALTER TABLE STUDENT ADD COLUMN phone VARCHAR(20); 실행 후 기존 학생들의 phone 값은? (기본값 없음, NULL 허용)", options: ["NULL", "0", "빈 문자열", "오류"], answer: 0, explain: "== 정답: NULL" },
  { kind: "short", id: "cs-q5-at-2", concept: "alter-table", q: "ADD COLUMN으로 열을 추가할 때 새 열의 기본값을 지정하는 키워드는?", answers: ["DEFAULT", "default"], explain: "== 정답: DEFAULT" },
  { kind: "ox", id: "cs-q5-at-3", concept: "alter-table", q: "ALTER TABLE은 테이블의 데이터 값만 바꾸고 구조는 바꾸지 못한다.", answer: false, explain: "== 정답: X\n테이블의 구조(열 추가·삭제 등)를 변경한다. 값 수정은 UPDATE." },

  // sql-join
  { kind: "mc", id: "cs-q5-jn-1", concept: "sql-join", q: "JOIN에서 두 테이블의 행을 연결할 조건을 지정하는 절은?", options: ["ON", "WHERE", "AS", "GROUP BY"], answer: 0, explain: "== 정답: ON" },
  { kind: "mc", id: "cs-q5-jn-2", concept: "sql-join", q: "STUDENT(김민수·이서연·박지훈)와 ENROLLMENT(김민수 2건, 이서연 1건)를 INNER JOIN하면 결과 행 수는?", options: ["3", "2", "4", "5"], answer: 0, explain: "== 정답: 3\n김민수 2행 + 이서연 1행. 수강 내역이 없는 박지훈은 빠진다." },
  { kind: "ox", id: "cs-q5-jn-3", concept: "sql-join", q: "INNER JOIN 결과에는 연결 조건을 만족하지 않는 행도 포함된다.", answer: false, explain: "== 정답: X\n연결 조건을 만족하는 행만 연결된다." },
  { kind: "ox", id: "cs-q5-jn-4", concept: "sql-join", q: "INNER JOIN에서 동일한 연결 조건을 유지하면 테이블의 연결 순서를 바꾸어도 조회 결과가 같다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q5-jn-5", concept: "sql-join", q: "FROM STUDENT AS S 에서 AS의 역할은?", options: ["테이블에 별칭 지정", "정렬", "조건 지정", "그룹화"], answer: 0, explain: "== 정답: 별칭" },
  { kind: "mc", id: "cs-q5-jn-6", concept: "sql-join", q: "학생 이름과 과목명을 함께 조회하려면 STUDENT, ENROLLMENT, COURSE를 어떻게 연결하는가?", options: ["JOIN과 ON을 두 번 반복한다", "ENROLLMENT 없이 STUDENT와 COURSE를 바로 연결한다", "GROUP BY를 쓴다", "ALTER TABLE을 쓴다"], answer: 0, explain: "== 정답: JOIN·ON 반복\nS.student_id = E.student_id, E.course_id = C.course_id" },
  { kind: "short", id: "cs-q5-jn-7", concept: "sql-join", q: "INNER JOIN을 줄여서 쓰는 키워드는?", answers: ["JOIN", "join"], explain: "== 정답: JOIN" },

  // sql-aggregate
  { kind: "mc", id: "cs-q5-ag2-1", concept: "sql-aggregate", q: "수강 7건(CS101 3, CS102 2, CS103 2)에서 SELECT COUNT(*) FROM ENROLLMENT; 의 결과는?", options: ["7", "3", "5", "2"], answer: 0, explain: "== 정답: 7\nGROUP BY가 없으면 전체 행을 대상으로 집계한다." },
  { kind: "mc", id: "cs-q5-ag2-2", concept: "sql-aggregate", q: "GROUP BY course_id 로 COUNT(*)를 구했을 때 CS101의 값은? (CS101 신청 3건)", options: ["3", "7", "1", "2"], answer: 0, explain: "== 정답: 3" },
  { kind: "mc", id: "cs-q5-ag2-3", concept: "sql-aggregate", q: "과목별 집계를 학생별 집계로 바꾸려면?", options: ["GROUP BY의 기준 열을 student_id로 바꾼다", "COUNT(*)를 SUM()으로 바꾼다", "ORDER BY를 지운다", "JOIN을 추가한다"], answer: 0, explain: "== 정답: GROUP BY 기준 열 변경" },
  { kind: "ox", id: "cs-q5-ag2-4", concept: "sql-aggregate", q: "COUNT(*)는 각 그룹의 행 개수를 계산한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q5-ag2-5", concept: "sql-aggregate", q: "열 값의 평균을 구하는 집계 함수는?", options: ["AVG()", "SUM()", "MAX()", "COUNT(*)"], answer: 0, explain: "== 정답: AVG()" },
  { kind: "short", id: "cs-q5-ag2-6", concept: "sql-aggregate", q: "같은 값을 가진 행들을 그룹으로 묶는 SQL 절은? (두 단어)", answers: ["GROUP BY", "group by"], explain: "== 정답: GROUP BY" },

  // db-index
  { kind: "mc", id: "cs-q5-ix-1", concept: "db-index", q: "인덱스에 대한 설명으로 옳지 않은 것은?", options: ["추가 저장 공간이 필요 없다", "데이터를 빠르게 찾기 위한 보조 자료구조다", "하나의 테이블에 여러 인덱스를 만들 수 있다", "데이터가 변경되면 인덱스도 갱신해야 한다"], answer: 0, explain: "== 정답: 저장 공간 불필요 ✗\n인덱스는 추가 저장 공간이 든다." },
  { kind: "mc", id: "cs-q5-ix-2", concept: "db-index", q: "학번순으로 저장된 STUDENT에서 이름으로 검색할 때 인덱스가 없으면?", options: ["여러 행을 차례로 확인해야 한다", "이진 검색으로 바로 찾는다", "검색할 수 없다", "자동으로 이름순 정렬된다"], answer: 0, explain: "== 정답: 차례로 확인\n이름순으로 정렬돼 있지 않아 이진 검색 불가." },
  { kind: "mc", id: "cs-q5-ix-3", concept: "db-index", q: "실제 DBMS의 인덱스에 흔히 쓰이는 자료구조는?", options: ["B-Tree 계열", "스택", "단순 배열 큐", "연결 리스트만"], answer: 0, explain: "== 정답: B-Tree 계열" },
  { kind: "ox", id: "cs-q5-ix-4", concept: "db-index", q: "인덱스를 만들면 원본 테이블의 행 순서가 인덱스 기준으로 다시 정렬된다.", answer: false, explain: "== 정답: X\n원본 테이블은 그대로 두고 검색 기준별 인덱스를 따로 관리한다." },
  { kind: "ox", id: "cs-q5-ix-5", concept: "db-index", q: "검색할 때마다 테이블 전체를 다시 정렬하는 것은 비효율적이므로 인덱스를 활용한다.", answer: true, explain: "== 정답: O" },

  // integrity-constraints
  { kind: "mc", id: "cs-q5-ic-1", concept: "integrity-constraints", q: "등록되지 않은 학번 20269999로 수강신청을 입력하면 위반되는 제약조건은?", options: ["FOREIGN KEY", "PRIMARY KEY", "NOT NULL", "CHECK"], answer: 0, explain: "== 정답: FOREIGN KEY" },
  { kind: "mc", id: "cs-q5-ic-2", concept: "integrity-constraints", q: "과목의 정원(capacity)에 음수가 저장되지 않게 하는 제약조건은?", options: ["CHECK (capacity >= 0)", "PRIMARY KEY", "FOREIGN KEY", "DEFAULT"], answer: 0, explain: "== 정답: CHECK" },
  { kind: "mc", id: "cs-q5-ic-3", concept: "integrity-constraints", q: "데이터가 정해진 규칙을 지키고 올바른 상태를 유지하는 성질은?", options: ["무결성", "이식성", "지속성", "다형성"], answer: 0, explain: "== 정답: 무결성(Integrity)" },
  { kind: "ox", id: "cs-q5-ic-4", concept: "integrity-constraints", q: "제약조건을 설정하면 모든 데이터 오류를 찾아낼 수 있다.", answer: false, explain: "== 정답: X\n정의된 규칙의 위반만 방지한다." },
  { kind: "mc", id: "cs-q5-ic-5", concept: "integrity-constraints", q: "등록 과목이 CS101·CS102뿐일 때 (20260002, CS999) 입력 결과는?", options: ["FOREIGN KEY 위반으로 거부", "허용", "PRIMARY KEY 위반으로 거부", "NOT NULL 위반으로 거부"], answer: 0, explain: "== 정답: FOREIGN KEY 위반 — 등록되지 않은 과목코드" },
  { kind: "mc", id: "cs-q5-ic-6", concept: "integrity-constraints", q: "학생 이름을 NULL로 저장하지 못하게 하는 제약조건은?", options: ["NOT NULL", "CHECK", "FOREIGN KEY", "DEFAULT"], answer: 0, explain: "== 정답: NOT NULL" },

  // transaction
  { kind: "mc", id: "cs-q5-tx-1", concept: "transaction", q: "트랜잭션에서 수행한 미확정 변경을 취소하고 종료하는 명령은?", options: ["ROLLBACK", "COMMIT", "SELECT", "GRANT"], answer: 0, explain: "== 정답: ROLLBACK" },
  { kind: "mc", id: "cs-q5-tx-2", concept: "transaction", q: "A 20만, B 5만에서 A→B 10만 원 이체 중 입금이 실패해 ROLLBACK하면 잔액은?", options: ["A 20만, B 5만", "A 10만, B 5만", "A 10만, B 15만", "A 20만, B 15만"], answer: 0, explain: "== 정답: A 20만, B 5만 (이체 전으로)" },
  { kind: "ox", id: "cs-q5-tx-3", concept: "transaction", q: "이미 COMMIT으로 확정된 변경은 일반적인 ROLLBACK으로 취소할 수 없다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q5-tx-4", concept: "transaction", q: "출금 후 입금 전에 오류가 나 출금만 반영되는 문제를 막는 방법은?", options: ["출금과 입금을 하나의 트랜잭션으로 묶는다", "인덱스를 만든다", "뷰를 만든다", "열을 추가한다"], answer: 0, explain: "== 정답: 하나의 트랜잭션" },
  { kind: "short", id: "cs-q5-tx-5", concept: "transaction", q: "트랜잭션의 모든 변경을 확정하고 작업을 종료하는 명령은?", answers: ["COMMIT", "commit"], explain: "== 정답: COMMIT" },

  // acid
  { kind: "mc", id: "cs-q5-ac-1", concept: "acid", q: "'이체 완료 후 정전이 발생해도 확정된 잔액이 유지된다'는 ACID 중 무엇인가?", options: ["지속성", "원자성", "일관성", "격리성"], answer: 0, explain: "== 정답: 지속성(Durability) — 로그 기반 장애 복구" },
  { kind: "mc", id: "cs-q5-ac-2", concept: "acid", q: "'이체 전후 두 계좌의 잔액 합계가 25만 원으로 유지된다'는?", options: ["일관성", "원자성", "격리성", "지속성"], answer: 0, explain: "== 정답: 일관성(Consistency)" },
  { kind: "mc", id: "cs-q5-ac-3", concept: "acid", q: "동시에 실행되는 트랜잭션 사이의 간섭을 제어하는 성질은?", options: ["격리성", "원자성", "일관성", "지속성"], answer: 0, explain: "== 정답: 격리성(Isolation) — 동시성 제어·잠금" },
  { kind: "mc", id: "cs-q5-ac-4", concept: "acid", q: "A 10만, B 13만(합계 23만)처럼 잘못된 금액이 입금된 경우의 판정은?", options: ["원자성 만족, 일관성 위반", "원자성 위반, 일관성 만족", "둘 다 만족", "둘 다 위반"], answer: 0, explain: "== 정답: 원자성 만족, 일관성 위반" },
  { kind: "mc", id: "cs-q5-ac-5", concept: "acid", q: "출금만 확정되어 A 10만, B 5만(합계 15만)이 된 경우의 판정은?", options: ["원자성·일관성 모두 위반", "원자성만 위반", "일관성만 위반", "모두 만족"], answer: 0, explain: "== 정답: 둘 다 위반" },
  { kind: "short", id: "cs-q5-ac-6", concept: "acid", q: "트랜잭션의 4가지 성질을 첫 글자로 나타낸 용어는?", answers: ["ACID", "acid"], explain: "== 정답: ACID (원자성·일관성·격리성·지속성)" },
  { kind: "ox", id: "cs-q5-ac-7", concept: "acid", q: "원자성을 만족하면 일관성도 항상 만족한다.", answer: false, explain: "== 정답: X\n모두 반영됐어도 잘못된 금액이면 일관성 위반." },

  // concurrency-lock
  { kind: "mc", id: "cs-q5-cl-1", concept: "concurrency-lock", q: "정원 3명·현재 2명인 과목에 두 학생이 동시에 '2명'을 확인하고 모두 신청 저장하면?", options: ["4명이 되어 정원을 초과한다", "3명이 된다", "둘 다 거부된다", "기본키 위반으로 한 명이 거부된다"], answer: 0, explain: "== 정답: 4명(정원 초과)\n두 신청 모두 기본키·외래키 제약은 만족한다." },
  { kind: "mc", id: "cs-q5-cl-2", concept: "concurrency-lock", q: "특정 데이터를 사용하는 동안 다른 트랜잭션의 충돌하는 접근을 제한하는 방법은?", options: ["잠금(Lock)", "뷰", "인덱스", "백업"], answer: 0, explain: "== 정답: 잠금" },
  { kind: "ox", id: "cs-q5-cl-3", concept: "concurrency-lock", q: "정원 초과 문제는 기본키와 외래키 제약조건만으로 충분히 막을 수 있다.", answer: false, explain: "== 정답: X\n정원 확인과 저장 과정에서 동시성 제어가 필요하다." },
  { kind: "ox", id: "cs-q5-cl-4", concept: "concurrency-lock", q: "잠금은 동시성 제어를 구현하는 방법 중 하나이다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q5-cl-5", concept: "concurrency-lock", q: "잠금을 적용한 수강신청에서 이서연이 먼저 잠금을 얻고 COMMIT한 뒤 임유진의 결과는?", options: ["최신 인원 3명을 확인하고 신청이 거부된다", "신청에 성공해 4명이 된다", "이서연의 신청이 취소된다", "영원히 대기한다"], answer: 0, explain: "== 정답: 3명 확인 후 거부 → 정원 유지" },
  { kind: "mc", id: "cs-q5-cl-6", concept: "concurrency-lock", q: "다른 트랜잭션이 잠금을 사용 중일 때 같은 데이터의 잠금을 요청한 트랜잭션은?", options: ["잠금이 해제될 때까지 대기할 수 있다", "즉시 데이터를 덮어쓴다", "DBMS를 재시작한다", "자동으로 COMMIT된다"], answer: 0, explain: "== 정답: 해제까지 대기" },

  // recovery-backup
  { kind: "mc", id: "cs-q5-rb-1", concept: "recovery-backup", q: "정전으로 작업이 중단된 뒤 DBMS가 재시작할 때 사용하는 복구 방법은?", options: ["로그 기반 복구", "백업·복원만", "뷰 재생성", "인덱스 재구성"], answer: 0, explain: "== 정답: 로그 기반 복구" },
  { kind: "mc", id: "cs-q5-rb-2", concept: "recovery-backup", q: "저장장치 고장으로 데이터가 손실되었을 때 사용하는 방법은?", options: ["백업·복원", "COMMIT", "잠금", "JOIN"], answer: 0, explain: "== 정답: 백업·복원" },
  { kind: "mc", id: "cs-q5-rb-3", concept: "recovery-backup", q: "로그 기반 장애 복구에서 처리하는 내용으로 옳은 것은?", options: ["미완료 작업은 취소하고 COMMIT한 변경은 유지한다", "모든 변경을 취소한다", "COMMIT한 변경도 취소한다", "미완료 작업을 자동으로 COMMIT한다"], answer: 0, explain: "== 정답: 미완료 취소, COMMIT 유지" },
  { kind: "ox", id: "cs-q5-rb-4", concept: "recovery-backup", q: "백업 데이터만으로 복원하면 장애 직전의 가장 최근 상태까지 항상 복구된다.", answer: false, explain: "== 정답: X\n백업 시점으로 복원된다. 이후의 로그를 함께 써야 더 최근 시점까지." },
  { kind: "short", id: "cs-q5-rb-5", concept: "recovery-backup", q: "데이터 변경 내용과 트랜잭션 처리 상태를 기록한 정보를 무엇이라 하는가?", answers: ["로그", "log"], explain: "== 정답: 로그(Log)" },

  // view-privilege
  { kind: "mc", id: "cs-q5-vp-1", concept: "view-privilege", q: "SQL 조회 결과를 테이블처럼 쓸 수 있게 정의한 가상의 테이블은?", options: ["뷰(View)", "인덱스", "스키마", "로그"], answer: 0, explain: "== 정답: 뷰" },
  { kind: "ox", id: "cs-q5-vp-2", concept: "view-privilege", q: "일반적인 뷰는 원본 데이터를 복사하여 별도로 저장한다.", answer: false, explain: "== 정답: X\n데이터를 별도로 저장하지 않고 원본 테이블을 이용한다." },
  { kind: "mc", id: "cs-q5-vp-3", concept: "view-privilege", q: "'누가 어떤 작업을 할 수 있는가?'를 정하는 것은?", options: ["접근 권한", "뷰", "인덱스", "JOIN"], answer: 0, explain: "== 정답: 접근 권한\n뷰는 '어떤 데이터를 보여 줄 것인가?'" },
  { kind: "mc", id: "cs-q5-vp-4", concept: "view-privilege", q: "교수용 수강 명단 뷰 예에서 교수에게 허용된 작업은?", options: ["뷰의 조회", "뷰의 수정·삭제", "원본 테이블 직접 접근", "테이블 삭제"], answer: 0, explain: "== 정답: 뷰 조회만" },

  // db-safety-summary
  { kind: "mc", id: "cs-q5-ss-1", concept: "db-safety-summary", q: "'불필요한 정보 노출·변경'을 막는 방법은?", options: ["뷰·접근 권한", "로그 기반 복구", "트랜잭션", "인덱스"], answer: 0, explain: "== 정답: 뷰·접근 권한 (접근 제어)" },
  { kind: "mc", id: "cs-q5-ss-2", concept: "db-safety-summary", q: "'작업의 일부만 반영'되는 문제의 해결 방법과 핵심 개념은?", options: ["트랜잭션·COMMIT·ROLLBACK — 원자성", "잠금 — 격리성", "제약조건 — 무결성", "백업 — 지속성"], answer: 0, explain: "== 정답: 트랜잭션 — 원자성" },
  { kind: "mc", id: "cs-q5-ss-3", concept: "db-safety-summary", q: "'잘못된 데이터 입력'을 막는 방법과 핵심 개념은?", options: ["제약조건 — 무결성", "로그 기반 복구 — 지속성", "잠금 — 격리성", "뷰 — 접근 제어"], answer: 0, explain: "== 정답: 제약조건 — 무결성" },

  // json-format
  { kind: "mc", id: "cs-q5-js-1", concept: "json-format", q: "JSON에서 여러 값을 순서대로 표현하는 것은?", options: ["배열 [ ]", "객체 { }", "괄호 ( )", "꺾쇠 < >"], answer: 0, explain: "== 정답: 배열 [ ]\n객체 { }는 이름-값 쌍." },
  { kind: "ox", id: "cs-q5-js-2", concept: "json-format", q: "JSON은 데이터베이스의 한 종류이다.", answer: false, explain: "== 정답: X\nJSON은 데이터 표현 형식이다." },
  { kind: "mc", id: "cs-q5-js-3", concept: "json-format", q: "JSON의 활용으로 거리가 먼 것은?", options: ["CPU 명령어 인코딩", "웹 서비스의 데이터 교환", "설정 파일", "데이터 저장"], answer: 0, explain: "== 정답: CPU 명령어 ✗" },
  { kind: "short", id: "cs-q5-js-4", concept: "json-format", q: "JSON은 무엇의 약자인가? (영어)", answers: ["JavaScript Object Notation", "javascript object notation"], explain: "== 정답: JavaScript Object Notation" },

  // relational-vs-document
  { kind: "mc", id: "cs-q5-rd-1", concept: "relational-vs-document", q: "후드티(사이즈)와 노트북(RAM·저장 용량)처럼 상품마다 속성이 다를 때 적합한 DB는?", options: ["문서형 DB", "관계형 DB", "키값 DB", "그래프 DB"], answer: 0, explain: "== 정답: 문서형 DB" },
  { kind: "mc", id: "cs-q5-rd-2", concept: "relational-vs-document", q: "학생 주소가 바뀌면 한 곳만 수정해야 하는 수강신청 데이터에 적합한 DB는?", options: ["관계형 DB", "문서형 DB", "그래프 DB", "키값 DB"], answer: 0, explain: "== 정답: 관계형 DB" },
  { kind: "ox", id: "cs-q5-rd-3", concept: "relational-vs-document", q: "문서형 DB에서는 문서마다 서로 다른 속성을 가질 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q5-rd-4", concept: "relational-vs-document", q: "관계형 DB에서는 관련 정보를 묶어서 저장할 수 없고, 문서형 DB에서는 공통 정보를 분리할 수 없다.", answer: false, explain: "== 정답: X\n둘 다 가능하다." },
  { kind: "mc", id: "cs-q5-rd-5", concept: "relational-vs-document", q: "문서형 DB의 활용 예로 적절한 것은?", options: ["게시글·콘텐츠 관리", "은행 계좌 관리", "주문·결제 관리", "수강신청"], answer: 0, explain: "== 정답: 게시글·콘텐츠\n나머지는 관계형 DB의 활용 예." },

  // kv-graph-db
  { kind: "mc", id: "cs-q5-kg-1", concept: "kv-graph-db", q: "로그인 세션이나 캐시에 적합한 DB는?", options: ["키값 DB", "그래프 DB", "문서형 DB", "관계형 DB"], answer: 0, explain: "== 정답: 키값 DB" },
  { kind: "mc", id: "cs-q5-kg-2", concept: "kv-graph-db", q: "SNS의 '친구의 친구' 찾기에 적합한 DB는?", options: ["그래프 DB", "키값 DB", "문서형 DB", "내장형 DBMS"], answer: 0, explain: "== 정답: 그래프 DB" },
  { kind: "mc", id: "cs-q5-kg-3", concept: "kv-graph-db", q: "그래프 DB에서 대상 사이의 관계를 나타내는 것은?", options: ["연결선(Edge)", "노드(Node)", "키(Key)", "열(Column)"], answer: 0, explain: "== 정답: Edge\n대상은 Node." },
  { kind: "mc", id: "cs-q5-kg-4", concept: "kv-graph-db", q: "고객 A가 후드티를 샀고, 후드티를 산 고객 B가 청바지도 샀다. 그래프 DB로 A에게 추천할 후보는?", options: ["청바지", "후드티", "고객 B", "추천 불가"], answer: 0, explain: "== 정답: 청바지" },
  { kind: "ox", id: "cs-q5-kg-5", concept: "kv-graph-db", q: "키값 DB는 연결 관계를 여러 단계로 따라가며 검색하는 데 특화되어 있다.", answer: false, explain: "== 정답: X\n그것은 그래프 DB. 키값 DB는 아는 키로 값을 찾는다." },

  // db-selection
  { kind: "ox", id: "cs-q5-ds3-1", concept: "db-selection", q: "하나의 서비스에서는 반드시 한 종류의 DB만 사용해야 한다.", answer: false, explain: "== 정답: X\n기능에 따라 여러 종류의 DB를 함께 쓸 수 있다." },
  { kind: "mc", id: "cs-q5-ds3-2", concept: "db-selection", q: "온라인 쇼핑몰에서 '주문·결제 관리'에 적합한 DB는?", options: ["관계형 DB", "그래프 DB", "키값 DB", "문서형 DB"], answer: 0, explain: "== 정답: 관계형 DB — 정확하고 일관된 관리" },
  { kind: "mc", id: "cs-q5-ds3-3", concept: "db-selection", q: "DB를 선택할 때 고려할 것으로 가장 적절한 것은?", options: ["저장할 데이터의 특성과 자주 수행하는 검색 방식", "DB 이름의 길이", "개발자의 키보드 종류", "모니터 해상도"], answer: 0, explain: "== 정답: 데이터 특성 + 검색 방식" },
];
