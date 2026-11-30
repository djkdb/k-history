import type { Question } from "@/lib/types";

/* index · query · lab */
export const QUESTIONS_2: Question[] = [
  // indexing
  { kind: "mc", id: "q-ix-1", concept: "indexing", q: "An index file consists of index entries of the form:", options: ["<record, record>", "<field value, block pointer>", "<block, block>", "<hash, bucket count>"], answer: 1, explain: "== 정답: <field value, block pointer>\n키(인덱스 필드 값)와 그 값이 있는 블록을 가리키는 포인터." },
  { kind: "mc", id: "q-ix-2", concept: "indexing", q: "인덱스 키의 순서가 데이터 파일 레코드의 키 순서와 같은 단일 단계 인덱스는?", options: ["Clustered (primary) index", "Secondary index", "Hash index", "Multi-level index"], answer: 0, explain: "== 정답: Clustered (primary) index\n보조 인덱스는 순서가 다르다(order of keys index != order of keys in a data file)." },
  { kind: "ox", id: "q-ix-3", concept: "indexing", q: "인덱스 파일은 보통 원래 테이블보다 훨씬 작다.", answer: true, explain: "== 정답: O\n그래서 인덱스만 훑어 접근 경로를 빨리 찾는다." },

  // clustered-index
  { kind: "mc", id: "q-ci-1", concept: "clustered-index", q: "Why can a primary (clustered) index be sparse?", options: ["Because the data file is ordered on the indexing field", "Because it has an entry for every record", "Because it uses hashing", "Because it is always in main memory"], answer: 0, explain: "== 정답: 데이터 파일이 정렬돼 있어서\n블록마다 첫 레코드(블록 앵커)만 가리키면 나머지는 그 블록 안에 순서대로 있어요." },
  { kind: "short", id: "q-ci-2", concept: "clustered-index", q: "레코드 300,000개, bfr = 40, 정렬 파일. 인덱스 없이 이진 검색하면 최대 몇 블록 접근하는가?", answers: ["13"], hint: "숫자만", explain: "== 정답: 13\n블록 수 7,500 → ⌈log₂ 7,500⌉ = ⌈12.87⌉ = 13" },
  { kind: "short", id: "q-ci-3", concept: "clustered-index", q: "위 파일(7,500블록)에 기본 인덱스를 만든다. 인덱스 항목 15바이트, 블록 4,096바이트일 때 인덱스 파일의 블록 수는?", answers: ["28"], hint: "숫자만", explain: "== 정답: 28\n인덱스 bfr = ⌊4096/15⌋ = 273, 항목 수 = 데이터 블록 수 7,500 (희소) → ⌈7,500/273⌉ = ⌈27.5⌉ = 28" },
  { kind: "short", id: "q-ci-4", concept: "clustered-index", q: "인덱스 블록이 28개일 때, 인덱스 이진 검색으로 레코드를 찾는 총 블록 접근 수는?", answers: ["6"], hint: "숫자만", explain: "== 정답: 6\n⌈log₂ 28⌉ = 5 (인덱스) + 1 (데이터 블록) = 6" },
  { kind: "mc", id: "q-ci-5", concept: "clustered-index", q: "클러스터드 인덱스의 단점은?", options: ["범위 질의가 느리다", "순차 접근에 불리하다", "삽입·삭제가 파일 재조직을 일으켜 비싸고, 순서 필드에만 쓸 수 있다", "밀집이라 공간을 많이 쓴다"], answer: 2, explain: "== 정답: 삽입·삭제가 파일 재조직을 일으켜 비싸고, 순서 필드에만 쓸 수 있다\n범위 질의·순차 접근은 오히려 장점, 밀집·공간 큼은 보조 인덱스의 특징." },
  { kind: "ox", id: "q-ci-6", concept: "clustered-index", q: "In a primary index, the number of index entries equals the number of records in the data file.", answer: false, explain: "== 정답: X\n항목 수 = **데이터 블록 수** < 레코드 수 (희소 인덱스)." },

  // secondary-index
  { kind: "mc", id: "q-si-1", concept: "secondary-index", q: "Secondary index must be dense because:", options: ["the data file is not ordered on the indexing field", "it is built on the primary key", "it uses block anchors", "it is a multi-level index"], answer: 0, explain: "== 정답: 데이터가 그 필드로 정렬돼 있지 않아서\n블록 앵커 방식을 쓸 수 없으니 레코드마다 항목이 필요해요." },
  { kind: "short", id: "q-si-2", concept: "secondary-index", q: "레코드 300,000개, 인덱스 bfr = 273인 보조 인덱스의 블록 수는?", answers: ["1099", "1,099"], hint: "숫자만", explain: "== 정답: 1,099\n밀집이라 항목 300,000개 → ⌈300,000 / 273⌉ = ⌈1098.9⌉ = 1,099" },
  { kind: "short", id: "q-si-3", concept: "secondary-index", q: "보조 인덱스 블록이 1,099개일 때 이진 검색으로 레코드를 찾는 총 블록 접근 수는?", answers: ["12"], hint: "숫자만", explain: "== 정답: 12\n⌈log₂ 1,099⌉ = 11 + 데이터 블록 1 = 12 (인덱스 없으면 선형 탐색 최악 7,500)" },
  { kind: "mc", id: "q-si-4", concept: "secondary-index", q: "한 파일에 만들 수 있는 개수로 옳은 것은?", options: ["기본 인덱스 여러 개, 보조 인덱스 하나", "기본 인덱스 하나, 보조 인덱스 여러 개", "둘 다 하나씩", "둘 다 제한 없음"], answer: 1, explain: "== 정답: 기본 하나, 보조 여러 개\n파일은 한 순서로만 정렬될 수 있으니 클러스터드 인덱스는 하나뿐." },
  { kind: "mc", id: "q-si-5", concept: "secondary-index", q: "보조 인덱스가 기본 인덱스보다 나은 점은?", options: ["범위 질의", "순차 접근의 I/O 지역성", "점 질의와 다양한 필드 검색, 갱신해도 파일 재조직 없음", "저장 공간이 작다"], answer: 2, explain: "== 정답: 점 질의와 다양한 필드 검색, 갱신해도 파일 재조직 없음\n범위 질의·지역성·저장 공간은 기본 인덱스가 낫다." },

  // multilevel-index
  { kind: "mc", id: "q-ml-1", concept: "multilevel-index", q: "Key idea of a multi-level index is:", options: ["Hash the index", "Build an index on the index", "Sort the data file twice", "Use a dense index for every block"], answer: 1, explain: "== 정답: Build an index on the index\n1단계 인덱스 위에 2단계, 그 위에 3단계…" },
  { kind: "short", id: "q-ml-2", concept: "multilevel-index", q: "1단계 인덱스 블록 1,099개, 팬아웃 273. 2단계 인덱스의 블록 수는?", answers: ["5"], hint: "숫자만", explain: "== 정답: 5\n⌈1,099 / 273⌉ = ⌈4.03⌉ = 5 → 3단계는 ⌈5/273⌉ = 1" },
  { kind: "short", id: "q-ml-3", concept: "multilevel-index", q: "단계가 3개인 다단계 인덱스로 레코드 하나를 찾을 때 블록 접근 수는?", answers: ["4"], hint: "숫자만", explain: "== 정답: 4\n트리 높이(3) + 데이터 블록 1 = 4" },
  { kind: "mc", id: "q-ml-4", concept: "multilevel-index", q: "다단계 인덱스에서 한 단계 내려갈 때마다 검색 범위는?", options: ["1/2로 준다", "1/fo(= 1/bfr)로 준다", "그대로다", "두 배가 된다"], answer: 1, explain: "== 정답: 1/fo\n블록 하나에 항목 fo개 → fo갈래 결정. 이진 검색은 1/2." },
  { kind: "mc", id: "q-ml-5", concept: "multilevel-index", q: "다단계 인덱스의 단점으로 B-트리를 필요하게 만든 것은?", options: ["상위 단계가 너무 크다", "삽입·삭제·갱신이 인덱스 구조를 바꿔 유지 비용이 크다", "메모리에 올릴 수 없다", "범위 질의를 못 한다"], answer: 1, explain: "== 정답: 유지 비용\n그래서 동적으로 균형을 유지하는 B-트리(dynamic multi-level indexing)." },

  // btree-structure
  { kind: "mc", id: "q-bs-1", concept: "btree-structure", q: "최소 차수 t인 B-트리에서 루트가 아닌 노드가 가질 수 있는 키의 개수는?", options: ["1 ~ 2t", "t − 1 ~ 2t − 1", "t ~ 2t", "2t − 1 ~ 2t + 1"], answer: 1, explain: "== 정답: t − 1 ~ 2t − 1\n자식 수로는 t ~ 2t." },
  { kind: "short", id: "q-bs-2", concept: "btree-structure", q: "최소 차수 t = 3인 B-트리에서 한 노드가 가질 수 있는 최대 키 개수는?", answers: ["5"], hint: "숫자만", explain: "== 정답: 5\n2t − 1 = 5. 키 5개면 full 노드." },
  { kind: "short", id: "q-bs-3", concept: "btree-structure", q: "t = 4인 B-트리에서 루트가 아닌 내부 노드의 최소 자식 수는?", answers: ["4"], hint: "숫자만", explain: "== 정답: 4\n키 최소 t − 1 = 3개 → 자식 t = 4개." },
  { kind: "ox", id: "q-bs-4", concept: "btree-structure", q: "B-트리의 모든 리프는 같은 깊이에 있다.", answer: true, explain: "== 정답: O\n그 깊이가 트리 높이이고 디스크 I/O 최악 비용이에요." },
  { kind: "ox", id: "q-bs-5", concept: "btree-structure", q: "B-트리의 루트도 키를 최소 t − 1개 가져야 한다.", answer: false, explain: "== 정답: X\n최소 조건은 **루트 말고** 모든 노드에 적용된다(Every node other than the root)." },
  { kind: "mc", id: "q-bs-6", concept: "btree-structure", q: "노드 x에 키가 x.n개 있으면 자식 포인터는 몇 개인가?", options: ["x.n − 1", "x.n", "x.n + 1", "2 × x.n"], answer: 2, explain: "== 정답: x.n + 1\n키 x.n개가 범위를 x.n + 1개로 나눠요 → (x.n + 1)갈래 결정." },

  // btree-height-search
  { kind: "mc", id: "q-bh-1", concept: "btree-height-search", q: "Time complexity of B-Tree-Search with minimum degree t and n keys:", options: ["O(log₂ n)", "O(t · log_t n)", "O(n / t)", "O(t²)"], answer: 1, explain: "== 정답: O(t · log_t n)\nlog_t n = 높이(디스크 I/O 수), t = 노드 안 선형 탐색." },
  { kind: "mc", id: "q-bh-2", concept: "btree-height-search", q: "Theorem 18.1의 B-트리 높이 상한은?", options: ["h ≤ log₂ n", "h ≤ log_t((n + 1) / 2)", "h ≤ n / t", "h ≤ t · log n"], answer: 1, explain: "== 정답: h ≤ log_t((n + 1)/2)\n최소 키 수 n ≥ 2t^h − 1에서 나와요." },
  { kind: "mc", id: "q-bh-3", concept: "btree-height-search", q: "B-Tree-Search에서 찾는 키 k가 없을 때 검색이 끝나는 조건은?", options: ["루트에 도달했을 때", "현재 노드 x가 리프인데 k가 없을 때", "x.n = 0일 때만", "두 번 재귀했을 때"], answer: 1, explain: "== 정답: x가 리프일 때\n리프에서도 못 찾으면 NIL(실패)을 돌려준다." },
  { kind: "ox", id: "q-bh-4", concept: "btree-height-search", q: "The number of disk I/O operations of a B-tree is proportional to the height of the tree.", answer: true, explain: "== 정답: O\n노드 하나 = 블록 하나, 내려갈 때마다 블록을 한 번 읽어요." },

  // btree-insert
  { kind: "mc", id: "q-bi-1", concept: "btree-insert", q: "B-Tree-Split-Child가 꽉 찬 노드 y(키 2t − 1개)를 나눌 때 일어나는 일은?", options: ["가장 작은 키가 부모로 올라간다", "중앙 키 y.key_t가 부모로 올라가고 키 t − 1개짜리 두 노드가 된다", "새 리프가 아래에 생긴다", "키를 모두 형제에게 넘긴다"], answer: 1, explain: "== 정답: 중앙 키가 부모로\ny는 작은 쪽 t − 1개, 새 노드 z는 큰 쪽 t − 1개를 갖는다." },
  { kind: "mc", id: "q-bi-2", concept: "btree-insert", q: "B-트리의 높이가 1 늘어나는 경우는?", options: ["리프가 꽉 차서 분할될 때", "루트가 꽉 차서 새 루트 s를 만들고 옛 루트를 분할할 때", "형제에게 키를 빌릴 때", "아무 키나 삽입할 때"], answer: 1, explain: "== 정답: 루트 분할\nB-트리는 아래가 아니라 **위로** 자란다." },
  { kind: "mc", id: "q-bi-3", concept: "btree-insert", q: "t = 3, 루트 [G M P X], 리프 [A C D E] [J K] [N O] [R S T U V] [Y Z]에 Q를 삽입하면 루트는?", options: ["[G M P X]", "[G M P Q X]", "[G M P T X]", "[M]"], answer: 2, explain: "== 정답: [G M P T X]\nQ가 갈 리프 [R S T U V]가 full(키 5개) → 내려가기 전에 분할, 중앙 키 **T**가 루트로 → 리프 [R S], [U V] → Q는 [Q R S]." },
  { kind: "ox", id: "q-bi-4", concept: "btree-insert", q: "B-Tree-Insert-Nonfull은 꽉 찬 자식으로 재귀하기 전에 그 자식을 먼저 분할한다.", answer: true, explain: "== 정답: O\nIt never recurses to a full node." },
  { kind: "short", id: "q-bi-5", concept: "btree-insert", q: "빈 B-트리를 만들 때(B-Tree-Create) 루트의 x.leaf 값은? (TRUE/FALSE)", answers: ["TRUE", "true", "참"], explain: "== 정답: TRUE\n처음에는 루트가 곧 리프이고 x.n = 0." },
  { kind: "mc", id: "q-bi-6", concept: "btree-insert", q: "B-Tree-Insert의 시간 복잡도는?", options: ["O(log₂ n)", "O(t · log_t n)", "O(n)", "O(t²)"], answer: 1, explain: "== 정답: O(t · log_t n)\n높이 O(log_t n) × 노드마다 O(t) (분할도 O(t))." },

  // btree-delete
  { kind: "mc", id: "q-bd-1", concept: "btree-delete", q: "지울 키가 리프에 있고 그 리프의 키가 딱 t − 1개, 왼쪽 형제의 키가 t개 이상이다. 어떻게 하는가?", options: ["그냥 지운다 (Case 1-1)", "왼쪽 형제에게서 키를 빌린다 (Case 1-2a)", "부모에서 빌려 병합 (Case 1-2b)", "선행자로 바꾼다 (Case 2)"], answer: 1, explain: "== 정답: Case 1-2a\n형제가 최소보다 많으면 빌린다(왼쪽 먼저, 안 되면 오른쪽)." },
  { kind: "mc", id: "q-bd-2", concept: "btree-delete", q: "지울 키가 내부 노드에 있을 때의 요령은?", options: ["노드를 통째로 지운다", "선행자나 후속자로 바꿔 놓고 리프에서 지운다", "루트로 올려 지운다", "삭제할 수 없다"], answer: 1, explain: "== 정답: 선행자/후속자로 교체\n그러면 Case 1(리프 삭제)로 바뀐다." },
  { kind: "mc", id: "q-bd-3", concept: "btree-delete", q: "B-트리 높이가 줄어드는 경우는?", options: ["리프에서 키를 그냥 지울 때", "형제에게 빌릴 때", "병합으로 루트의 자식이 부족해져 병합된 노드가 새 루트가 될 때", "내부 노드 키를 선행자로 바꿀 때"], answer: 2, explain: "== 정답: 병합으로 루트의 자식이 부족해져 병합된 노드가 새 루트가 될 때\nCase 1-2b 병합이 위로 전파돼 루트까지 가면 높이가 1 준다." },
  { kind: "ox", id: "q-bd-4", concept: "btree-delete", q: "Case 1-2b에서는 부모에서 키를 하나 빌려 형제와 병합한다.", answer: true, explain: "== 정답: O\n양쪽 형제가 모두 최소일 때." },

  // query-processing-steps
  { kind: "mc", id: "q-qp-1", concept: "query-processing-steps", q: "질의에서 키워드·속성 이름·릴레이션 이름 같은 토큰을 찾는 것은?", options: ["Scanner", "Parser", "Translator", "Optimizer"], answer: 0, explain: "== 정답: Scanner\n- Parser: 문법 검사, 이름 유효성 확인\n- Translator: 관계 대수(질의 트리)로\n- Optimizer: 실행 계획 선택" },
  { kind: "mc", id: "q-qp-2", concept: "query-processing-steps", q: "SQL 질의를 관계 대수로 바꾸는 기본 단위는?", options: ["테이블", "질의 블록 (SELECT-FROM-WHERE 하나)", "속성", "인덱스"], answer: 1, explain: "== 정답: 질의 블록\nGROUP BY, HAVING이 붙을 수 있다." },
  { kind: "mc", id: "q-qp-3", concept: "query-processing-steps", q: "번역 단계의 결과인 내부 표현은 보통 무엇인가?", options: ["바이트코드", "질의 트리 (관계 대수 식)", "해시 테이블", "B-트리"], answer: 1, explain: "== 정답: 질의 트리" },
  { kind: "mc", id: "q-qp-4", concept: "query-processing-steps", q: "질의 최적화의 두 접근은?", options: ["정적 vs 동적", "휴리스틱 기반 vs 비용 기반", "인덱스 vs 해시", "SQL vs NoSQL"], answer: 1, explain: "== 정답: 휴리스틱 기반 vs 비용 기반" },

  // external-sorting
  { kind: "mc", id: "q-es-1", concept: "external-sorting", q: "외부 정렬의 병합 단계에서 버퍼 M개를 어떻게 쓰는가?", options: ["M개 모두 입력", "M − 1개는 입력, 1개는 출력", "M/2 입력, M/2 출력", "1개 입력, M − 1개 출력"], answer: 1, explain: "== 정답: M − 1 입력, 1 출력\n그래서 (M − 1)-way merge." },
  { kind: "mc", id: "q-es-2", concept: "external-sorting", q: "Disk I/O cost of sort-merge external sorting:", options: ["2N + 2N · log_{M−1}(N/M)", "N + M", "N · M", "2N · log₂ N"], answer: 0, explain: "== 정답: 2N + 2N · log_{M−1}(N/M)\n앞 2N: 정렬 단계에서 모든 블록 읽고 쓰기 / 뒤: 병합 패스마다 읽고 쓰기." },
  { kind: "short", id: "q-es-3", concept: "external-sorting", q: "파일 9블록, 버퍼 M = 3. 정렬 단계가 끝나면 런(run)은 몇 개인가?", answers: ["3"], hint: "숫자만", explain: "== 정답: 3\n⌈9 / 3⌉ = 3" },
  { kind: "short", id: "q-es-4", concept: "external-sorting", q: "런 3개를 M = 3(2-way 병합)으로 하나로 합치려면 병합 패스가 몇 번 필요한가?", answers: ["2"], hint: "숫자만", explain: "== 정답: 2\n⌈log₂ 3⌉ = 2 (슬라이드: Merge pass = 2)" },
  { kind: "mc", id: "q-es-5", concept: "external-sorting", q: "질의 처리에서 정렬이 쓰이지 않는 것은?", options: ["ORDER BY", "Sort-merge JOIN", "PROJECT의 DISTINCT 중복 제거", "해시 파일의 일치 검색"], answer: 3, explain: "== 정답: 해시 파일 일치 검색\n해시는 정렬 없이 버킷으로 바로 간다." },

  // select-algorithms
  { kind: "mc", id: "q-sa-1", concept: "select-algorithms", q: "논리곱 조건에서 여러 필드에 레코드 포인터를 담은 보조 인덱스가 있을 때, 각 조건의 포인터 집합을 구해 교집합을 취하는 방법은?", options: ["S5", "S6", "S7", "S8"], answer: 2, explain: "== 정답: S7 (intersection of record pointers)\n- S5: 개별 인덱스 하나로 가져와 나머지 조건 확인\n- S6: 복합 인덱스\n- S8: 논리합 → 합집합" },
  { kind: "mc", id: "q-sa-2", concept: "select-algorithms", q: "논리합(OR) 선택에서 조건 하나에 인덱스가 없으면?", options: ["그 조건만 무시한다", "선형 탐색(무차별)을 써야 한다", "S7을 쓴다", "이진 탐색을 쓴다"], answer: 1, explain: "== 정답: 선형 탐색\nS8은 모든 조건에 인덱스가 있을 때만 쓸 수 있어요." },
  { kind: "mc", id: "q-sa-3", concept: "select-algorithms", q: "S2 이진 탐색을 쓸 수 있는 조건은?", options: ["파일이 정렬돼 있고 키에 대한 동등 비교", "해시 인덱스가 있을 때", "논리합 조건일 때", "아무 조건이나"], answer: 0, explain: "== 정답: 정렬된 파일 + 키 동등 비교" },
  { kind: "ox", id: "q-sa-4", concept: "select-algorithms", q: "S6는 두 개 이상의 속성에 대한 동등 조건이 있고 그 조합에 복합 인덱스가 있을 때 쓴다.", answer: true, explain: "== 정답: O\nConjunctive selection using a composite index." },
  { kind: "mc", id: "q-sa-5", concept: "select-algorithms", q: "기본 인덱스가 있는 키 필드에 `>` 조건이 있으면 S3은 어떻게 하는가?", options: ["모든 레코드를 읽는다", "동등 위치를 찾은 뒤 그 뒤의 레코드를 모두 가져온다", "해시로 찾는다", "쓸 수 없다"], answer: 1, explain: "== 정답: 동등 위치를 찾은 뒤 그 뒤의 레코드를 모두 가져온다\n정렬된 파일이니 시작점만 찾으면 이어서 읽으면 된다." },

  // join-algorithms
  { kind: "short", id: "q-ja-1", concept: "join-algorithms", q: "R(블록 M = 1,000, 레코드 m = 100,000), S(블록 N = 500). R을 바깥 루프로 한 중첩 루프 조인의 I/O 수는? (콤마 없이)", answers: ["50010000", "50,010,000"], hint: "숫자만", explain: "== 정답: 50,010,000\nM + m × N = 1,000 + 100,000 × 500" },
  { kind: "short", id: "q-ja-2", concept: "join-algorithms", q: "같은 R, S에서 S(N = 500, n = 50,000)를 바깥 루프로 하면 I/O 수는? (콤마 없이)", answers: ["50000500", "50,000,500"], hint: "숫자만", explain: "== 정답: 50,000,500\nN + n × M = 500 + 50,000 × 1,000" },
  { kind: "mc", id: "q-ja-3", concept: "join-algorithms", q: "정렬-병합 조인의 병합 단계 비용은?", options: ["M × N", "M + N", "m × n", "2M + 2N"], answer: 1, explain: "== 정답: M + N\n정렬된 두 파일을 커서로 한 번씩만 훑는다." },
  { kind: "mc", id: "q-ja-4", concept: "join-algorithms", q: "한쪽 조인 속성에 인덱스가 있을 때 쓸 수 있는 방법은?", options: ["J1 Nested-loop join", "J2 Index-based nested-loop join", "J3 Sort-merge join", "S8"], answer: 1, explain: "== 정답: J2\n바깥 레코드마다 인덱스로 맞는 레코드를 바로 찾는다." },
  { kind: "ox", id: "q-ja-5", concept: "join-algorithms", q: "중첩 루프 조인은 어느 파일에도 특별한 접근 경로(인덱스·정렬)를 요구하지 않는다.", answer: true, explain: "== 정답: O\n그래서 무차별(naive) 방법이고 I/O가 엄청나다." },
  { kind: "mc", id: "q-ja-6", concept: "join-algorithms", q: "강의 예제(B = 100)에서 정렬-병합 조인의 총비용은 약 얼마인가?", options: ["1,500 I/O", "33,500 I/O", "50,000,500 I/O", "500,000 I/O"], answer: 1, explain: "== 정답: 약 33,500\n정렬 R ≈ 22,000 + 정렬 S ≈ 10,000 + 병합 1,500" },

  // project-set-aggregate
  { kind: "mc", id: "q-ps-1", concept: "project-set-aggregate", q: "PROJECT의 속성 목록에 R의 키가 없으면?", options: ["결과 투플 수가 R과 같다", "중복 투플을 제거해야 하며, 보통 정렬한 뒤 제거한다", "조인이 필요하다", "결과가 비어 있다"], answer: 1, explain: "== 정답: 정렬 후 중복 제거\n키가 있으면 중복이 생길 수 없다." },
  { kind: "mc", id: "q-ps-2", concept: "project-set-aggregate", q: "릴레이션 전체에 대한 COUNT(*)를 가장 싸게 구하는 방법은?", options: ["전체 스캔", "카탈로그에 저장된 레코드 수", "B-트리의 가장 왼쪽 포인터", "정렬-병합"], answer: 1, explain: "== 정답: 카탈로그\nMIN/MAX는 인덱스의 가장 왼쪽/오른쪽 포인터." },
  { kind: "ox", id: "q-ps-3", concept: "project-set-aggregate", q: "UNION, INTERSECTION, SET DIFFERENCE는 타입 호환(type-compatible) 릴레이션에만 적용된다.", answer: true, explain: "== 정답: O\n정렬-병합의 변형으로 구현한다." },
  { kind: "mc", id: "q-ps-4", concept: "project-set-aggregate", q: "SUM/AVG를 비밀집(nondense) 인덱스로 계산할 때 필요한 것은?", options: ["인덱스 값만 더하면 된다", "인덱스 값마다 연결된 실제 레코드 수", "카탈로그의 테이블 이름", "해시 함수"], answer: 1, explain: "== 정답: 인덱스 값마다 레코드 수\n항목에 개수를 저장해 둘 수 있다. 밀집 인덱스면 인덱스 값으로 바로 계산." },

  // query-tree
  { kind: "mc", id: "q-qt-1", concept: "query-tree", q: "질의 트리에서 리프 노드와 내부 노드가 나타내는 것은?", options: ["리프 = 연산, 내부 = 릴레이션", "리프 = 입력 릴레이션, 내부 = 관계 대수 연산", "리프 = 결과, 내부 = 인덱스", "둘 다 속성"], answer: 1, explain: "== 정답: 리프 = 입력 릴레이션, 내부 = 연산" },
  { kind: "mc", id: "q-qt-2", concept: "query-tree", q: "초기 질의 트리를 만들 때 WHERE 절의 조건은 어디에 두는가?", options: ["루트", "루트 바로 아래 내부 노드", "리프", "트리 밖"], answer: 1, explain: "== 정답: 루트 바로 아래\n① SELECT 사영 속성 → 루트 ② WHERE 조건 → 그 아래 ③ FROM 릴레이션 → 리프(카티션 곱으로)" },
  { kind: "ox", id: "q-qt-3", concept: "query-tree", q: "초기 질의 트리는 그대로 실행된다.", answer: false, explain: "== 정답: X\nNever executed! 카티션 곱이 너무 커서 최적화한 트리로 바꾼 뒤 실행한다." },

  // heuristic-rules
  { kind: "mc", id: "q-hr-1", concept: "heuristic-rules", q: "Heuristic Rule 3 is:", options: ["Move SELECT down", "Rearrange leaf nodes for the most restrictive SELECT first", "Combine a CARTESIAN PRODUCT with a subsequent SELECT into a JOIN", "Move PROJECT down"], answer: 2, explain: "== 정답: 카티션 곱 + SELECT → JOIN\n규칙 1: SELECT 쪼개서 내리기 / 2: 리프 재배치 / 3: JOIN으로 합치기 / 4: PROJECT 내리기" },
  { kind: "mc", id: "q-hr-2", concept: "heuristic-rules", q: "휴리스틱 규칙의 핵심 아이디어는?", options: ["중간 결과를 키우는 연산을 먼저", "중간 결과를 줄이는 SELECT·PROJECT를 트리 아래로 내리고, 가장 제한적인 연산을 먼저", "카티션 곱을 먼저", "모든 연산을 루트로"], answer: 1, explain: "== 정답: 중간 결과를 줄이는 SELECT·PROJECT를 트리 아래로 내리고,…\nSELECT는 투플 수를, PROJECT는 속성 수를 줄인다." },
  { kind: "ox", id: "q-hr-3", concept: "heuristic-rules", q: "규칙 2로 리프를 재배치할 때는 카티션 곱이 생기지 않게 해야 한다.", answer: true, explain: "== 정답: O\nwhile not causing CARTESIAN PRODUCT operations." },
  { kind: "mc", id: "q-hr-4", concept: "heuristic-rules", q: "규칙 4에서 PROJECT를 내릴 때 남겨야 하는 속성은?", options: ["결과에 필요한 속성만", "결과에 필요한 속성 + 뒤의 연산(조인 등)에 필요한 속성", "모든 속성", "키 속성만"], answer: 1, explain: "== 정답: 결과에 필요한 속성 + 뒤의 연산(조인 등)에 필요한 속성\n조인 조건에 쓰일 Essn, Pno 같은 속성도 남겨야 한다." },
  { kind: "mc", id: "q-hr-5", concept: "heuristic-rules", q: "조건 'E.Bdate > 1957-12-31'은 규칙 1에 따라 어디로 내려가는가?", options: ["루트", "EMPLOYEE 리프 바로 위", "WORKS_ON 리프 바로 위", "두 릴레이션이 합쳐진 바로 위"], answer: 1, explain: "== 정답: EMPLOYEE 바로 위\n속성이 한 릴레이션 것이면 그 리프 바로 위로(Case 1). 두 릴레이션 속성(조인 조건)이면 합쳐진 바로 위로(Case 2)." },
  { kind: "ox", id: "q-hr-6", concept: "heuristic-rules", q: "SELECT 연산의 실행 순서를 바꾸면 질의 결과가 달라진다.", answer: false, explain: "== 정답: X\n결과는 같고(동등한 트리) **성능**이 달라진다." },

  // cost-based-optimization
  { kind: "mc", id: "q-cb-1", concept: "cost-based-optimization", q: "비용 기반 최적화의 비용 구성 요소가 아닌 것은?", options: ["보조기억장치 접근 비용", "중간 결과 저장 비용", "계산 비용", "SQL 문장의 글자 수"], answer: 3, explain: "== 정답: 글자 수\n네 가지: 접근, 저장, 계산, 메모리 사용." },
  { kind: "mc", id: "q-cb-2", concept: "cost-based-optimization", q: "비용 기반 최적화가 필요한 이유는?", options: ["휴리스틱이 틀린 결과를 내서", "휴리스틱으로 동등한 트리가 여럿 나올 수 있어 정량 척도로 비교해야 해서", "SQL을 파싱하려고", "인덱스를 만들려고"], answer: 1, explain: "== 정답: 휴리스틱으로 동등한 트리가 여럿 나올 수 있어 정량 척도로 비교해야 해서\n추정 비용이 가장 낮은 전략을 고른다." },

  // mysql-ubuntu
  { kind: "mc", id: "q-mu-1", concept: "mysql-ubuntu", q: "Ubuntu에서 MySQL root로 로그인하는 올바른 방법은?", options: ["mysql -u root -p", "sudo mysql", "mysql root", "su mysql"], answer: 1, explain: "== 정답: sudo mysql\nUbuntu의 MySQL root는 비밀번호가 아니라 sudo로 들어간다. mysql -u root -p는 ERROR 1698." },
  { kind: "mc", id: "q-mu-2", concept: "mysql-ubuntu", q: "Book, Customer, Orders 중 마지막에 만들어야 하는 테이블과 그 이유는?", options: ["Book — 가격이 있어서", "Customer — 전화번호 때문에", "Orders — Book과 Customer를 FOREIGN KEY로 참조해서", "순서는 상관없다"], answer: 2, explain: "== 정답: Orders\n참조할 테이블이 먼저 있어야 외래키를 만들 수 있다." },
  { kind: "ox", id: "q-mu-3", concept: "mysql-ubuntu", q: "Linux의 MySQL에서 테이블 이름 Book과 book은 같은 테이블로 취급된다.", answer: false, explain: "== 정답: X\nLinux에서는 대소문자를 구분한다 → ERROR 1146 Table 'madang.book' doesn't exist." },
  { kind: "short", id: "q-mu-4", concept: "mysql-ubuntu", q: "테이블의 열 이름과 타입을 보는 MySQL 명령은? (키워드 하나)", answers: ["DESC", "DESCRIBE", "desc", "describe"], explain: "== 정답: DESC (DESC Book;)" },

  // mysql-errors
  { kind: "mc", id: "q-me-1", concept: "mysql-errors", q: "ERROR 1046 (3D000): No database selected 의 해결책은?", options: ["sudo apt update", "USE madang;", "sudo systemctl start mysql", "비밀번호 다시 입력"], answer: 1, explain: "== 정답: USE madang;" },
  { kind: "mc", id: "q-me-2", concept: "mysql-errors", q: "ERROR 2002 Can't connect to local MySQL server 의 원인은?", options: ["비밀번호가 틀림", "MySQL이 실행 중이 아님", "테이블 이름 대소문자", "SQL 문법 오류"], answer: 1, explain: "== 정답: MySQL이 실행 중이 아님 → sudo systemctl start mysql" },
  { kind: "mc", id: "q-me-3", concept: "mysql-errors", q: "E: Unable to locate package mysql-server 가 나오면?", options: ["BIOS에서 가상화를 켠다", "sudo apt update를 먼저 한다", "USE madang;", "재부팅만 한다"], answer: 1, explain: "== 정답: sudo apt update\n패키지 목록을 새로 고치지 않아서." },

  // sql-overview-order
  { kind: "mc", id: "q-so-1", concept: "sql-overview-order", q: "SELECT 문의 실행 순서로 옳은 것은?", options: ["SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "FROM → SELECT → WHERE → ORDER BY → GROUP BY → HAVING", "WHERE → FROM → SELECT → GROUP BY → HAVING → ORDER BY"], answer: 1, explain: "== 정답: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY\n'SELECT → FROM → WHERE → GROUP BY → HAV…' 보기는 **작성** 순서." },
  { kind: "mc", id: "q-so-2", concept: "sql-overview-order", q: "GRANT, REVOKE가 속하는 분류는?", options: ["DDL", "DML", "DCL", "TCL"], answer: 2, explain: "== 정답: DCL (데이터 제어어)\nDDL = CREATE·ALTER·DROP, DML = SELECT·INSERT·UPDATE·DELETE." },
  { kind: "ox", id: "q-so-3", concept: "sql-overview-order", q: "SELECT 절에서 AS로 붙인 별칭은 같은 질의의 WHERE 절에서 쓸 수 있다.", answer: false, explain: "== 정답: X\n별칭은 SELECT 단계(⑤)에서 생기는데 WHERE는 ②라 아직 모른다." },
  { kind: "mc", id: "q-so-4", concept: "sql-overview-order", q: "SQL이 '선언적 언어'라는 말의 뜻은?", options: ["반복문으로 찾는 방법을 직접 쓴다", "원하는 '무엇'만 쓰고 '어떻게' 찾을지는 DBMS가 정한다", "컴파일러가 기계어로 번역한다", "결과가 항상 정렬돼 있다"], answer: 1, explain: "== 정답: 원하는 '무엇'만 쓰고 '어떻게' 찾을지는 DBMS가 정한다" },
  { kind: "ox", id: "q-so-5", concept: "sql-overview-order", q: "SELECT 문에서 DISTINCT를 쓰지 않으면 ALL이 기본값이다.", answer: true, explain: "== 정답: O\n중복을 포함해 모두 나온다." },

  // sql-where
  { kind: "short", id: "q-sw-1", concept: "sql-where", q: "마당서점 Book에서 `SELECT * FROM Book WHERE price BETWEEN 10000 AND 20000;`의 결과 행 수는?", answers: ["4"], hint: "숫자만", explain: "== 정답: 4\n축구아는 여자 13000, 야구의 추억 20000, 야구를 부탁해 13000, Olympic Champions 13000 — BETWEEN은 양 끝 포함." },
  { kind: "short", id: "q-sw-2", concept: "sql-where", q: "`SELECT * FROM Book WHERE price < 20000;`의 결과 행 수는?", answers: ["7"], hint: "숫자만", explain: "== 정답: 7\n20000원 '야구의 추억'은 미만(<)이라 빠진다." },
  { kind: "mc", id: "q-sw-3", concept: "sql-where", q: "LIKE '_구%'와 일치하는 도서 이름은?", options: ["골프 바이블", "야구의 추억", "피겨 교본", "올림픽 이야기"], answer: 1, explain: "== 정답: 야구의 추억\n_ = 정확히 한 글자 → 둘째 글자가 '구'. 축구…, 야구…" },
  { kind: "mc", id: "q-sw-4", concept: "sql-where", q: "전화번호가 없는(NULL) 고객을 찾는 올바른 조건은?", options: ["phone = NULL", "phone = ''", "phone IS NULL", "phone = 0"], answer: 2, explain: "== 정답: phone IS NULL\nNULL은 = 로 비교할 수 없고 0이나 ''와도 다르다." },
  { kind: "short", id: "q-sw-5", concept: "sql-where", q: "`SELECT DISTINCT publisher FROM Book;`의 결과 행 수는?", answers: ["6"], hint: "숫자만", explain: "== 정답: 6\n굿스포츠, 나무수, 대한미디어, 이상미디어, 삼성당, Pearson (DISTINCT 없으면 10행)" },
  { kind: "mc", id: "q-sw-6", concept: "sql-where", q: "`publisher IN ('굿스포츠', '대한미디어')`와 같은 뜻은?", options: ["publisher = '굿스포츠' AND publisher = '대한미디어'", "publisher = '굿스포츠' OR publisher = '대한미디어'", "publisher LIKE '%스포츠%'", "publisher BETWEEN '굿스포츠' AND '대한미디어'"], answer: 1, explain: "== 정답: OR\nIN = 목록 중 하나와 같으면." },
  { kind: "ox", id: "q-sw-7", concept: "sql-where", q: "WHERE 절에서 AND는 OR보다 먼저 계산된다.", answer: true, explain: "== 정답: O\n섞어 쓸 때는 괄호로 의도를 분명히." },

  // sql-orderby
  { kind: "mc", id: "q-ob-1", concept: "sql-orderby", q: "`ORDER BY price DESC, publisher ASC`에서 publisher 기준이 쓰이는 때는?", options: ["항상", "price가 같은 행들 사이에서만", "price가 NULL일 때만", "쓰이지 않는다"], answer: 1, explain: "== 정답: price가 같을 때만\n두 번째 기준은 첫 기준이 같을 때의 순서를 정한다." },
  { kind: "ox", id: "q-ob-2", concept: "sql-orderby", q: "ORDER BY가 없어도 SELECT 결과는 항상 기본키 순서로 나온다.", answer: false, explain: "== 정답: X\nORDER BY가 없으면 순서는 보장되지 않는다." },

  // sql-aggregate
  { kind: "short", id: "q-ag-1", concept: "sql-aggregate", q: "마당서점 Orders에서 `SELECT SUM(saleprice) FROM Orders;`의 결과는?", answers: ["118000", "118,000"], hint: "숫자만", explain: "== 정답: 118000\n평균 11800, 최소 6000, 최대 21000, 건수 10." },
  { kind: "short", id: "q-ag-2", concept: "sql-aggregate", q: "`SELECT SUM(saleprice) FROM Orders WHERE custid = 2;` (김연아)의 결과는?", answers: ["15000", "15,000"], hint: "숫자만", explain: "== 정답: 15000\n8000 + 7000" },
  { kind: "mc", id: "q-ag-3", concept: "sql-aggregate", q: "Customer 5행 중 박세리만 phone이 NULL이다. `SELECT COUNT(phone) FROM Customer;`의 결과는?", options: ["5", "4", "1", "NULL"], answer: 1, explain: "== 정답: 4\nCOUNT(열)은 NULL을 빼고 센다. COUNT(*)는 5." },
  { kind: "ox", id: "q-ag-4", concept: "sql-aggregate", q: "COUNT(*)를 제외한 집계 함수는 NULL 값을 무시한다.", answer: true, explain: "== 정답: O" },

  // sql-groupby-having
  { kind: "mc", id: "q-gh-1", concept: "sql-groupby-having", q: "WHERE와 HAVING의 차이로 옳은 것은?", options: ["둘 다 그룹을 거른다", "WHERE는 그룹을 만들기 전 행을, HAVING은 그룹을 만든 후 그룹을 거른다", "HAVING은 GROUP BY 없이만 쓴다", "WHERE에는 집계 함수를 쓴다"], answer: 1, explain: "== 정답: WHERE는 그룹을 만들기 전 행을, HAVING은 그룹을 만든 후 …\n집계 조건은 HAVING에." },
  { kind: "mc", id: "q-gh-2", concept: "sql-groupby-having", q: "질의 3-20(WHERE saleprice >= 8000 GROUP BY custid HAVING COUNT(*) >= 2)의 결과에 없는 고객 번호는?", options: ["1", "2", "3", "4"], answer: 1, explain: "== 정답: 2 (김연아)\n8,000원 이상 주문이 8000원 1건뿐(7000원 주문은 WHERE에서 빠짐) → HAVING에서 제외. 1, 3, 4번은 2건씩." },
  { kind: "mc", id: "q-gh-3", concept: "sql-groupby-having", q: "`SELECT bookid, SUM(saleprice) FROM Orders GROUP BY custid;`가 오류(ERROR 1055)인 이유는?", options: ["SUM은 GROUP BY와 못 쓴다", "SELECT에는 GROUP BY 속성과 집계 함수만 올 수 있는데 bookid가 있다", "custid가 SELECT에 없어서", "세미콜론이 없어서"], answer: 1, explain: "== 정답: SELECT에는 GROUP BY 속성과 집계 함수만 올 수 있는데 b…\n한 그룹(고객)에 bookid가 여러 개라 하나를 고를 수 없다." },
  { kind: "short", id: "q-gh-4", concept: "sql-groupby-having", q: "`SELECT custid, SUM(saleprice) FROM Orders GROUP BY custid;`에서 custid = 1의 합계는?", answers: ["39000", "39,000"], hint: "숫자만", explain: "== 정답: 39000\n6000 + 21000 + 12000 (주문 1, 2, 6번)" },
  { kind: "short", id: "q-gh-5", concept: "sql-groupby-having", q: "`SELECT custid, COUNT(*) FROM Orders GROUP BY custid;`의 결과 행 수는?", answers: ["4"], hint: "숫자만", explain: "== 정답: 4\n결과 행 수 = 그룹 수. 주문 없는 박세리(5번)는 그룹이 없다." },
];
