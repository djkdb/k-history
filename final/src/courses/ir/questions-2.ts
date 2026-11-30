import type { Question } from "@/lib/types";

/* web · cls */
export const QUESTIONS_2: Question[] = [
  // search-ads-history
  { kind: "mc", id: "irf-q-sa-1", concept: "search-ads-history", q: "First-generation search ads (Goto, 1996) ranked pages by:", options: ["bid price only", "bid × CTR", "PageRank", "relevance only"], answer: 0, explain: "== 정답: 입찰가만 — 광고와 문서 구분 없이 결과 목록 하나" },
  { kind: "mc", id: "irf-q-sa-2", concept: "search-ads-history", q: "2세대 검색 광고(Google, 2000/2001)의 특징은?", options: ["검색 결과와 광고를 엄격히 분리한 두 개의 순위 목록", "광고와 결과를 섞은 목록 하나", "광고를 전혀 싣지 않음", "입찰가만으로 결과 순위"], answer: 0, explain: "== 정답: 엄격한 분리" },
  { kind: "ox", id: "irf-q-sa-3", concept: "search-ads-history", q: "Goto는 관련성 순위가 없었지만 있는 척하지 않았다.", answer: true, explain: "== 정답: O (Upfront and honest)" },

  // ad-ranking-auction
  { kind: "mc", id: "irf-q-ar-1", concept: "ad-ranking-auction", q: "Google 광고의 ad rank는?", options: ["bid × CTR", "bid만", "CTR만", "bid + CTR"], answer: 0, explain: "== 정답: bid × CTR" },
  { kind: "mc", id: "irf-q-ar-2", concept: "ad-ranking-auction", q: "A($4.00, CTR 0.01), B($3.00, 0.03), C($2.00, 0.06), D($1.00, 0.08) 중 1위는?", options: ["C", "A", "B", "D"], answer: 0, explain: "== 정답: C — ad rank 0.12 (B 0.09, D 0.08, A 0.04)" },
  { kind: "short", id: "irf-q-ar-3", concept: "ad-ranking-auction", q: "위 예에서 1위 C가 2차 가격 경매로 내는 금액은? (달러, 예: 1.23)", answers: ["1.51", "$1.51"], explain: "== 정답: $1.51\n바로 아래 B의 ad rank 0.09 ÷ C의 CTR 0.06 = 1.50, + 0.01" },
  { kind: "mc", id: "irf-q-ar-4", concept: "ad-ranking-auction", q: "광고 관련성의 핵심 척도는?", options: ["클릭률(CTR) = 클릭 수 / 노출 수", "입찰가", "랜딩 페이지 길이", "인링크 수"], answer: 0, explain: "== 정답: CTR" },
  { kind: "ox", id: "irf-q-ar-5", concept: "ad-ranking-auction", q: "2차 가격 경매에서 광고주는 자기 입찰가 전액을 낸다.", answer: false, explain: "== 정답: X\n자기 순위를 유지하는 데 필요한 최소 금액을 낸다." },
  { kind: "ox", id: "irf-q-ar-6", concept: "ad-ranking-auction", q: "입찰가만으로 광고 순위를 매기면 [treatment for cancer?]에 유언장 광고가 뜨는 등 악용될 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "short", id: "irf-q-ar-7", concept: "ad-ranking-auction", q: "위 예에서 3위 D가 내는 금액은? (달러)", answers: ["0.51", "$0.51"], explain: "== 정답: $0.51 = 0.04/0.08 + 0.01" },

  // ads-win-win
  { kind: "mc", id: "irf-q-ww-1", concept: "ads-win-win", q: "키워드를 산 뒤 트래픽을 더 많이 지불하는 제3자(광고 가득한 페이지)로 보내는 수법은?", options: ["키워드 차익거래(keyword arbitrage)", "링크 스팸", "질의 표류", "클로킹"], answer: 0, explain: "== 정답: keyword arbitrage" },
  { kind: "ox", id: "irf-q-ww-2", concept: "ads-win-win", q: "Geico는 경쟁사의 'geico' 검색어 구매 소송에서 미국에서 승소했다.", answer: false, explain: "== 정답: X\n패소했다(Louis Vuitton도 유럽에서 패소)." },

  // citation-analysis
  { kind: "mc", id: "irf-q-ca-1", concept: "citation-analysis", q: "Cocitation similarity measures the similarity of two articles by:", options: ["the overlap of other articles citing them", "their word overlap", "their PageRank", "their publication year"], answer: 0, explain: "== 정답: 두 논문을 함께 인용하는 논문의 겹침 — 웹의 related: 연산자" },
  { kind: "mc", id: "irf-q-ca-2", concept: "citation-analysis", q: "PageRank를 인용 분석 맥락에서 처음 고안한 사람은?", options: ["Pinsker와 Narin (1960년대)", "Brin과 Page (1998)", "van Rijsbergen", "Rocchio"], answer: 0, explain: "== 정답: Pinsker & Narin" },
  { kind: "ox", id: "irf-q-ca-3", concept: "citation-analysis", q: "인링크 수가 많으면 항상 품질이 높다.", answer: false, explain: "== 정답: X\n주로 링크 스팸 때문에 그렇지 않다 → 가중 인용 빈도" },

  // random-walk-markov
  { kind: "mc", id: "irf-q-rw-1", concept: "random-walk-markov", q: "PageRank is defined as:", options: ["the long-term visit rate (steady-state probability) of a random walk", "the number of inlinks", "the cosine similarity to the query", "the click-through rate"], answer: 0, explain: "== 정답: long-term visit rate" },
  { kind: "mc", id: "irf-q-rw-2", concept: "random-walk-markov", q: "전이 확률 행렬 P에서 항상 성립하는 것은?", options: ["각 행의 합이 1", "각 열의 합이 1", "대각 원소가 0", "대칭 행렬"], answer: 0, explain: "== 정답: Σ_j P_ij = 1" },
  { kind: "short", id: "irf-q-rw-3", concept: "random-walk-markov", q: "순간이동 없이, 링크 3개(d0, d2, d3)를 가진 d2에서 d3으로 갈 전이 확률은? (소수 두 자리)", answers: ["0.33", ".33", "1/3"], explain: "== 정답: 0.33 (1/3)" },
  { kind: "mc", id: "irf-q-rw-4", concept: "random-walk-markov", q: "예제 웹 그래프에서 PageRank가 가장 높은 페이지는?", options: ["d6 (0.31)", "d2 (0.11)", "d0 (0.05)", "d5 (0.04)"], answer: 0, explain: "== 정답: d6" },

  // teleport-ergodic
  { kind: "mc", id: "irf-q-te-1", concept: "teleport-ergodic", q: "순간이동 비율 10%, 링크 4개인 페이지에서 각 링크를 따라갈 확률(순간이동 제외)은?", options: ["0.225", "0.25", "0.10", "0.9"], answer: 0, explain: "== 정답: (1 − 0.10)/4 = 0.225" },
  { kind: "mc", id: "irf-q-te-2", concept: "teleport-ergodic", q: "A Markov chain is ergodic iff it is:", options: ["irreducible and aperiodic", "reducible and periodic", "symmetric", "without teleportation"], answer: 0, explain: "== 정답: 기약 + 비주기" },
  { kind: "mc", id: "irf-q-te-3", concept: "teleport-ergodic", q: "막다른 곳(dead end)에서 랜덤 서퍼는?", options: ["확률 1/N로 임의의 페이지로 점프", "그 자리에 머문다", "이전 페이지로 돌아간다", "순간이동 비율로만 점프"], answer: 0, explain: "== 정답: 1/N 점프 — 순간이동 비율과 무관" },
  { kind: "ox", id: "irf-q-te-4", concept: "teleport-ergodic", q: "에르고딕 마르코프 연쇄의 정상 분포는 어디서 시작하느냐에 따라 달라진다.", answer: false, explain: "== 정답: X\n유일하며 시작점과 무관하다." },
  { kind: "ox", id: "irf-q-te-5", concept: "teleport-ergodic", q: "순간이동은 웹 그래프를 에르고딕으로 만들어 모든 페이지가 PageRank를 갖게 한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "irf-q-te-6", concept: "teleport-ergodic", q: "막다른 곳이 없으면 장기 방문율은 항상 잘 정의된다.", answer: false, explain: "== 정답: X\n막다른 곳이 없어도 에르고딕이 아니면 잘 정의되지 않을 수 있다." },

  // pagerank-power
  { kind: "mc", id: "irf-q-pp-1", concept: "pagerank-power", q: "정상 상태 벡터 π가 만족하는 식은?", options: ["π = πP", "π = Pπ", "π = P²", "π = 1/N"], answer: 0, explain: "== 정답: π = πP — 주 왼쪽 고유벡터" },
  { kind: "mc", id: "irf-q-pp-2", concept: "pagerank-power", q: "P11 = 0.1, P12 = 0.9, P21 = 0.3, P22 = 0.7, x₀ = (0, 1)일 때 xP는?", options: ["(0.3, 0.7)", "(0.1, 0.9)", "(0.25, 0.75)", "(0.7, 0.3)"], answer: 0, explain: "== 정답: (0.3, 0.7)\n0·0.1 + 1·0.3 = 0.3, 0·0.9 + 1·0.7 = 0.7" },
  { kind: "mc", id: "irf-q-pp-3", concept: "pagerank-power", q: "위 예제의 PageRank 벡터는?", options: ["(0.25, 0.75)", "(0.5, 0.5)", "(0.3, 0.7)", "(0.4, 0.6)"], answer: 0, explain: "== 정답: (0.25, 0.75)\n확인: 0.25 × 0.9 = 0.75 × 0.3 = 0.225" },
  { kind: "mc", id: "irf-q-pp-4", concept: "pagerank-power", q: "P11 = 0.7, P12 = 0.3, P21 = 0.2, P22 = 0.8일 때 PageRank 벡터는?", options: ["(0.4, 0.6)", "(0.25, 0.75)", "(0.7, 0.3)", "(0.5, 0.5)"], answer: 0, explain: "== 정답: (0.4, 0.6)\n0.4 × 0.3 = 0.6 × 0.2 = 0.12" },
  { kind: "short", id: "irf-q-pp-5", concept: "pagerank-power", q: "위(P11 = 0.7…) 예제에서 x₀ = (0, 1)로 시작할 때 두 번 곱한 x P²의 첫 성분은? (소수)", answers: ["0.3", ".3"], explain: "== 정답: 0.3\nxP = (0.2, 0.8) → 0.2·0.7 + 0.8·0.2 = 0.14 + 0.16 = 0.3" },
  { kind: "mc", id: "irf-q-pp-6", concept: "pagerank-power", q: "모든 전이 확률 행렬의 가장 큰 고윳값은?", options: ["1", "0", "N", "0.5"], answer: 0, explain: "== 정답: 1" },
  { kind: "short", id: "irf-q-pp-7", concept: "pagerank-power", q: "xP, xP², …, xP^k를 수렴할 때까지 계산해 PageRank를 구하는 방법의 이름은? (영어)", answers: ["power method", "Power method", "power iteration"], explain: "== 정답: power method (거듭제곱법)" },

  // pagerank-issues
  { kind: "mc", id: "irf-q-pi-1", concept: "pagerank-issues", q: "[video service] 질의를 PageRank로만 순위를 매기면 생기는 문제는?", options: ["PageRank가 높고 두 단어를 다 가진 Yahoo 홈페이지가 1위가 된다", "어떤 페이지도 검색되지 않는다", "광고만 나온다", "순위가 무작위가 된다"], answer: 0, explain: "== 정답: Yahoo 홈페이지 1위 — 그래서 실제로는 여러 요소의 가중 결합" },
  { kind: "ox", id: "irf-q-pi-2", concept: "pagerank-issues", q: "Real surfers are random surfers, so the Markov model is a perfect model of surfing.", answer: false, explain: "== 정답: X\n뒤로 가기, 북마크, 검색 등 — 좋은 모델은 아니지만 목적에는 충분하다." },

  // text-classification
  { kind: "mc", id: "irf-q-tc-1", concept: "text-classification", q: "In text classification, the classifier γ maps:", options: ["documents to classes (γ: X → C)", "classes to documents", "queries to documents", "terms to postings"], answer: 0, explain: "== 정답: γ: X → C" },
  { kind: "mc", id: "irf-q-tc-2", concept: "text-classification", q: "검색 엔진에서 분류를 쓰는 예가 아닌 것은?", options: ["PageRank 계산", "언어 식별", "스팸 페이지 탐지", "감성 탐지"], answer: 0, explain: "== 정답: PageRank ✗ (수직 검색도 분류의 예)" },
  { kind: "ox", id: "irf-q-tc-3", concept: "text-classification", q: "텍스트 분류의 클래스는 응용의 필요에 맞게 사람이 정한다.", answer: true, explain: "== 정답: O (human-defined)" },

  // classification-methods
  { kind: "mc", id: "irf-q-cm-1", concept: "classification-methods", q: "Google Alerts는 어떤 분류 방법의 예인가?", options: ["규칙 기반", "수작업", "나이브 베이즈", "kNN"], answer: 0, explain: "== 정답: 규칙 기반 (흔히 불리언 조합)" },
  { kind: "mc", id: "irf-q-cm-2", concept: "classification-methods", q: "수작업 분류의 단점은?", options: ["규모를 키우기 어렵고 비싸다", "전문가가 해도 부정확하다", "학습 데이터가 필요 없다", "항상 일관적이다"], answer: 0, explain: "== 정답: 확장이 어렵고 비쌈" },
  { kind: "ox", id: "irf-q-cm-3", concept: "classification-methods", q: "통계적 분류에 필요한 손 분류 학습 데이터는 비전문가도 만들 수 있다.", answer: true, explain: "== 정답: O (No free lunch, but non-experts can do it)" },

  // naive-bayes
  { kind: "mc", id: "irf-q-nb-1", concept: "naive-bayes", q: "In Naive Bayes, why can we drop P(d) from the denominator?", options: ["P(d) is the same for all classes", "P(d) is always 1", "P(d) is zero", "P(d) equals P(c)"], answer: 0, explain: "== 정답: 모든 클래스에 같다" },
  { kind: "mc", id: "irf-q-nb-2", concept: "naive-bayes", q: "나이브 베이즈에서 확률을 곱하는 대신 로그를 더하는 이유는?", options: ["작은 확률을 많이 곱하면 부동소수점 언더플로가 생기기 때문", "더 정확한 확률을 얻으려고", "클래스 순위를 바꾸려고", "스무딩을 하려고"], answer: 0, explain: "== 정답: underflow — log는 단조라 최고 클래스는 같다" },
  { kind: "mc", id: "irf-q-nb-3", concept: "naive-bayes", q: "문서의 단어들이 어느 클래스에도 뚜렷한 증거를 주지 않으면 나이브 베이즈는?", options: ["사전 확률 P(c)가 가장 큰 클래스를 고른다", "무작위로 고른다", "분류를 거부한다", "가장 작은 클래스를 고른다"], answer: 0, explain: "== 정답: 사전 확률 최대 클래스" },
  { kind: "short", id: "irf-q-nb-4", concept: "naive-bayes", q: "나이브 베이즈가 고르는 '가장 가능성 높은 클래스'를 영어 약자로?", answers: ["MAP", "map"], explain: "== 정답: MAP (maximum a posteriori)" },
  { kind: "ox", id: "irf-q-nb-5", concept: "naive-bayes", q: "나이브 베이즈의 독립 가정에 따르면 P(t_k|c)는 단어의 위치에 따라 달라진다.", answer: false, explain: "== 정답: X\n위치와 무관하다." },

  // nb-estimation
  { kind: "mc", id: "irf-q-ne-1", concept: "nb-estimation", q: "add-one 스무딩의 P(t|c) 식은?", options: ["(T_ct + 1) / (Σ T_ct′ + B)", "T_ct / Σ T_ct′", "(T_ct + 1) / (Σ T_ct′ + 1)", "T_ct / B"], answer: 0, explain: "== 정답: (T_ct + 1) / (Σ T_ct′ + B), B = 어휘 크기" },
  { kind: "mc", id: "irf-q-ne-2", concept: "nb-estimation", q: "If 'WTO' never occurs in class China in the training set, the ML estimate causes:", options: ["P(China|d) = 0 for any document containing WTO", "P(China|d) = 1", "no effect", "underflow only"], answer: 0, explain: "== 정답: 0 문제 → 스무딩으로 해결" },
  { kind: "mc", id: "irf-q-ne-3", concept: "nb-estimation", q: "사전 확률 P(c)의 최대 가능도 추정은?", options: ["N_c / N", "T_ct / N", "1 / |C|", "N / N_c"], answer: 0, explain: "== 정답: 클래스 c의 문서 수 / 전체 문서 수" },
  { kind: "ox", id: "irf-q-ne-4", concept: "nb-estimation", q: "T_ct는 클래스 c의 학습 문서에서 단어 t가 나온 토큰 수로, 한 문서 안의 중복 출현도 센다.", answer: true, explain: "== 정답: O" },

  // nb-example
  { kind: "short", id: "irf-q-nx-1", concept: "nb-example", q: "China 예제에서 P(Chinese | c)는? (분수)", answers: ["3/7", "6/14"], explain: "== 정답: 3/7 = (5 + 1)/(8 + 6)" },
  { kind: "short", id: "irf-q-nx-2", concept: "nb-example", q: "China 예제에서 P(Tokyo | not c)는? (분수)", answers: ["2/9"], explain: "== 정답: 2/9 = (1 + 1)/(3 + 6)" },
  { kind: "mc", id: "irf-q-nx-3", concept: "nb-example", q: "China 예제의 어휘 크기 B는?", options: ["6", "8", "3", "5"], answer: 0, explain: "== 정답: 6 (Chinese, Beijing, Shanghai, Macao, Tokyo, Japan)" },
  { kind: "mc", id: "irf-q-nx-4", concept: "nb-example", q: "테스트 문서 d5 'Chinese Chinese Chinese Tokyo Japan'의 분류 결과와 이유는?", options: ["China — Chinese 세 번의 증거가 Tokyo·Japan을 이긴다", "not China — Tokyo와 Japan 때문", "분류 불가", "두 클래스 점수가 같다"], answer: 0, explain: "== 정답: China (≈ 0.0003 vs 0.0001)" },
  { kind: "short", id: "irf-q-nx-5", concept: "nb-example", q: "China 예제에서 P(Japan | c)는? (분수)", answers: ["1/14"], explain: "== 정답: 1/14 = (0 + 1)/(8 + 6)" },
  { kind: "mc", id: "irf-q-nx-6", concept: "nb-example", q: "China 예제의 사전 확률 P(c)는?", options: ["3/4", "1/4", "1/2", "3/8"], answer: 0, explain: "== 정답: 3/4 (학습 문서 4개 중 3개가 China)" },

  // nb-complexity
  { kind: "mc", id: "irf-q-nc-1", concept: "nb-complexity", q: "나이브 베이즈의 학습 시간 복잡도는?", options: ["Θ(|D|L_ave + |C||V|)", "Θ(|D|²)", "Θ(|C|M_a)", "Θ(IKNM)"], answer: 0, explain: "== 정답: Θ(|D|L_ave + |C||V|) — 테스트는 Θ(|C|M_a)" },
  { kind: "ox", id: "irf-q-nc-2", concept: "nb-complexity", q: "나이브 베이즈는 학습 집합 크기와 테스트 문서 길이에 선형이며, 이는 최적이다.", answer: true, explain: "== 정답: O" },

  // micro-macro
  { kind: "mc", id: "irf-q-mm-1", concept: "micro-macro", q: "Microaveraging computes F1 by:", options: ["summing TP, FP, FN over all classes, then computing F1", "averaging the per-class F1 values", "taking the maximum F1", "using only the largest class"], answer: 0, explain: "== 정답: 개수 합산 후 F1\n매크로 = 클래스별 F1의 평균" },
  { kind: "ox", id: "irf-q-mm-2", concept: "micro-macro", q: "매크로 평균은 모든 클래스를 동등하게 취급한다.", answer: true, explain: "== 정답: O — 마이크로 평균은 큰 클래스의 영향이 크다." },
  { kind: "ox", id: "irf-q-mm-3", concept: "micro-macro", q: "마이크로 평균은 클래스마다 F1을 구한 뒤 그 평균을 낸다.", answer: false, explain: "== 정답: X\n그것은 매크로 평균이다." },

  // vector-space-classification
  { kind: "mc", id: "irf-q-vs-1", concept: "vector-space-classification", q: "벡터 공간 분류의 전제가 아닌 것은?", options: ["모든 클래스는 같은 수의 문서를 가진다", "같은 클래스의 문서는 연속된 영역을 이룬다", "다른 클래스의 문서는 겹치지 않는다", "문서는 벡터로 표현된다"], answer: 0, explain: "== 정답: 같은 수 ✗" },

  // rocchio-classification
  { kind: "mc", id: "irf-q-rcl-1", concept: "rocchio-classification", q: "Rocchio 분류에서 테스트 문서를 보내는 클래스는?", options: ["가장 가까운 중심점의 클래스", "가장 큰 클래스", "k개 이웃의 다수 클래스", "마진이 가장 큰 클래스"], answer: 0, explain: "== 정답: 최근접 중심점" },
  { kind: "mc", id: "irf-q-rcl-2", concept: "rocchio-classification", q: "Rocchio often performs worse than Naive Bayes because it:", options: ["does not handle nonconvex, multimodal classes", "requires too much memory", "cannot use vectors", "has no training phase"], answer: 0, explain: "== 정답: 비볼록·다봉 클래스 — 클래스당 원형이 하나" },
  { kind: "ox", id: "irf-q-rcl-3", concept: "rocchio-classification", q: "Rocchio 분류는 분류 결과가 학습 데이터와 일치함을 보장한다.", answer: false, explain: "== 정답: X\n보장하지 않는다." },

  // knn
  { kind: "mc", id: "irf-q-kn-1", concept: "knn", q: "kNN의 근거가 되는 가설은?", options: ["연속성 가설(contiguity hypothesis)", "군집 가설", "독립 가정", "에르고딕 가정"], answer: 0, explain: "== 정답: contiguity hypothesis" },
  { kind: "mc", id: "irf-q-kn-2", concept: "knn", q: "kNN의 테스트 시간이 비례하는 것은?", options: ["학습 집합의 크기", "클래스 수만", "어휘 크기만", "일정"], answer: 0, explain: "== 정답: 학습 집합 크기 — 큰 학습 집합에 비효율" },
  { kind: "mc", id: "irf-q-kn-3", concept: "knn", q: "1NN이 강건하지 않은 이유는?", options: ["이웃 하나가 잘못 레이블됐거나 비전형적일 수 있어서", "계산이 너무 느려서", "중심점을 써서", "확률을 쓰지 않아서"], answer: 0, explain: "== 정답: 한 문서에 좌우됨" },
  { kind: "ox", id: "irf-q-kn-4", concept: "knn", q: "kNN은 대부분의 경우 나이브 베이즈와 Rocchio보다 정확하다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "irf-q-kn-5", concept: "knn", q: "kNN은 학습 집합이 작을수록 더 정확하다.", answer: false, explain: "== 정답: X\n학습 집합이 크면 매우 정확하고, 작으면 매우 부정확할 수 있다." },
  { kind: "mc", id: "irf-q-kn-6", concept: "knn", q: "확률적 kNN에서 P(c|d)는?", options: ["k개 이웃 중 클래스 c인 비율", "c의 중심점과의 거리", "c의 사전 확률", "c의 문서 수"], answer: 0, explain: "== 정답: 이웃 중 c의 비율" },

  // svm
  { kind: "mc", id: "irf-q-sv-1", concept: "svm", q: "SVM이 찾는 결정 초평면은?", options: ["학습 데이터의 어떤 점에서도 최대한 멀리 떨어진 것(최대 마진)", "중심점 사이의 중간", "가장 많은 점을 지나는 것", "원점을 지나는 것"], answer: 0, explain: "== 정답: 최대 마진" },
  { kind: "mc", id: "irf-q-sv-2", concept: "svm", q: "SVM 분류기를 완전히 규정하는 것은?", options: ["서포트 벡터의 집합", "모든 학습 문서", "클래스 중심점", "어휘"], answer: 0, explain: "== 정답: support vectors (마진 선 위의 벡터)" },
  { kind: "ox", id: "irf-q-sv-3", concept: "svm", q: "마진을 최대화하면 해가 유일해지고 테스트 데이터에 대한 일반화 능력이 좋아진다.", answer: true, explain: "== 정답: O — fat separator" },
  { kind: "ox", id: "irf-q-sv-4", concept: "svm", q: "SVM은 선형 분리가 안 되는 데이터는 전혀 다룰 수 없다.", answer: false, explain: "== 정답: X\n일부 점을 이상치·잡음으로 할인할 수 있다." },
];
