import type { Question } from "@/lib/types";

/* eval · expand */
export const QUESTIONS_1: Question[] = [
  // user-happiness
  { kind: "mc", id: "irf-q-uh-1", concept: "user-happiness", q: "According to IIR 8, what is the key measure for a search engine?", options: ["User happiness (most importantly, relevance)", "Index size in bytes", "Queries per second", "Cost per query in dollars"], answer: 0, explain: "== 정답: User happiness\n속도·크기·비용은 측정 가능하지만 핵심은 사용자 만족이고, 가장 중요한 요소는 적합성." },
  { kind: "mc", id: "irf-q-uh-2", concept: "user-happiness", q: "웹 검색 엔진의 '광고주' 입장에서 성공을 재는 척도는?", options: ["광고 클릭률(clickthrough rate)", "검색 엔진 재방문율", "품목당 이익", "회사 이익"], answer: 0, explain: "== 정답: 클릭률\n검색자 → 재방문율, 판매자 → 품목당 이익, CEO → 회사 이익." },
  { kind: "mc", id: "irf-q-uh-3", concept: "user-happiness", q: "전자상거래 '구매자' 입장의 척도로 슬라이드에 나온 것은?", options: ["구매까지 걸린 시간, 검색자가 구매자로 바뀌는 전환 비율", "광고 클릭률", "색인 속도", "인링크 수"], answer: 0, explain: "== 정답: time to purchase, fraction of conversions" },
  { kind: "ox", id: "irf-q-uh-4", concept: "user-happiness", q: "응답이 매우 빠르기만 하면 답이 쓸모없어도 사용자는 만족한다.", answer: false, explain: "== 정답: X\nNone of these is sufficient — 빠르지만 쓸모없는 답은 만족을 주지 못한다." },

  // relevance-info-need
  { kind: "mc", id: "irf-q-ri-1", concept: "relevance-info-need", q: "The standard methodology for measuring relevance consists of three elements. Which is NOT one of them?", options: ["A clickthrough log of real users", "A benchmark document collection", "A benchmark suite of queries", "An assessment of relevance of each query-document pair"], answer: 0, explain: "== 정답: clickthrough log ✗" },
  { kind: "mc", id: "irf-q-ri-2", concept: "relevance-info-need", q: "'At the heart of his speech was an attack on the wine industry lobby…' 문서는 질의 [red wine white wine heart attack]과 정보 요구(적포도주 vs 백포도주의 심장 건강 효과)에 대해 어떠한가?", options: ["질의와는 잘 맞지만 정보 요구에는 부적합하다", "질의와 정보 요구 모두에 적합하다", "질의와 정보 요구 모두에 부적합하다", "정보 요구에는 적합하지만 질의와는 맞지 않는다"], answer: 0, explain: "== 정답: 질의와는 맞지만 정보 요구에는 부적합" },
  { kind: "ox", id: "irf-q-ri-3", concept: "relevance-info-need", q: "User happiness can only be measured by relevance to an information need, not by relevance to queries.", answer: true, explain: "== 정답: O" },

  // precision-recall
  { kind: "mc", id: "irf-q-pr-1", concept: "precision-recall", q: "Precision is defined as:", options: ["P(relevant | retrieved)", "P(retrieved | relevant)", "(TP + TN) / total", "TP / (TP + FN)"], answer: 0, explain: "== 정답: P(relevant | retrieved) = TP/(TP+FP)\nRecall = P(retrieved | relevant) = TP/(TP+FN)" },
  { kind: "short", id: "irf-q-pr-2", concept: "precision-recall", q: "검색된 문서 60개 중 적합 20개, 컬렉션의 적합 문서 전체 80개일 때 재현율은? (분수 또는 소수)", answers: ["1/4", "0.25", ".25"], explain: "== 정답: 1/4 = 20/80" },
  { kind: "short", id: "irf-q-pr-3", concept: "precision-recall", q: "위와 같은 상황(검색 60, 그중 적합 20)에서 정밀도는? (분수 또는 소수)", answers: ["1/3", "0.33", "0.333", ".33"], explain: "== 정답: 1/3 = 20/60" },
  { kind: "ox", id: "irf-q-pr-4", concept: "precision-recall", q: "Recall is a non-decreasing function of the number of documents retrieved.", answer: true, explain: "== 정답: O — 모든 문서를 돌려주면 재현율 100%" },
  { kind: "ox", id: "irf-q-pr-5", concept: "precision-recall", q: "모든 문서를 돌려주는 시스템은 정밀도가 100%이다.", answer: false, explain: "== 정답: X\n재현율이 100%다. 정밀도는 매우 낮아진다." },

  // f-measure
  { kind: "mc", id: "irf-q-fm-1", concept: "f-measure", q: "F1 is the ____ of precision and recall.", options: ["harmonic mean", "arithmetic mean", "geometric mean", "maximum"], answer: 0, explain: "== 정답: harmonic mean — F1 = 2PR/(P+R)" },
  { kind: "mc", id: "irf-q-fm-2", concept: "f-measure", q: "F_β에서 재현율에 정밀도보다 더 큰 가중치를 주는 β의 범위는?", options: ["β > 1", "β < 1", "β = 1", "β = 0"], answer: 0, explain: "== 정답: β > 1" },
  { kind: "short", id: "irf-q-fm-3", concept: "f-measure", q: "TP = 18, FP = 2, FN = 82일 때 F1은? (소수)", answers: ["0.3", ".3", "0.30"], explain: "== 정답: 0.3\nP = 18/20 = 0.9, R = 18/100 = 0.18, F1 = 2·0.9·0.18/1.08 = 0.3" },
  { kind: "mc", id: "irf-q-fm-4", concept: "f-measure", q: "산술 평균 대신 조화 평균(F)을 쓰는 이유는?", options: ["한쪽(P 또는 R)이 매우 나쁘면 벌하는 '부드러운 최솟값'이라서", "계산이 더 간단해서", "항상 더 큰 값을 줘서", "정확도와 같아서"], answer: 0, explain: "== 정답: soft minimum\nsnoogle처럼 한쪽이 극단이면 산술 평균은 약 50%로 너무 높다." },
  { kind: "short", id: "irf-q-fm-5", concept: "f-measure", q: "P = 1/3, R = 1/4일 때 F1은? (분수)", answers: ["2/7"], explain: "== 정답: 2/7 ≈ 0.29\n2·(1/12)/(7/12)" },
  { kind: "short", id: "irf-q-fm-6", concept: "f-measure", q: "Who originated the F-measure? (last name)", answers: ["van Rijsbergen", "Rijsbergen", "van rijsbergen"], explain: "== 정답: Keith van Rijsbergen" },

  // accuracy-useless
  { kind: "mc", id: "irf-q-ac-1", concept: "accuracy-useless", q: "Why is accuracy a useless measure in IR?", options: ["Almost all documents are nonrelevant, so always returning nothing gives ~99.99% accuracy", "It cannot be computed from a contingency table", "It ignores true negatives", "It is always lower than precision"], answer: 0, explain: "== 정답: TN이 압도적 → 아무것도 안 돌려줘도 정확도가 높다" },
  { kind: "mc", id: "irf-q-ac-2", concept: "accuracy-useless", q: "정확도의 식은?", options: ["(TP + TN) / (TP + FP + FN + TN)", "TP / (TP + FP)", "TP / (TP + FN)", "2PR / (P + R)"], answer: 0, explain: "== 정답: (TP + TN) / 전체" },
  { kind: "ox", id: "irf-q-ac-3", concept: "accuracy-useless", q: "검색자는 어느 정도의 쓰레기 결과는 참으며, 아무것도 안 돌려주는 것보다 뭔가를 돌려주는 편이 낫다.", answer: true, explain: "== 정답: O" },

  // ranked-evaluation
  { kind: "mc", id: "irf-q-re-1", concept: "ranked-evaluation", q: "Interpolated precision at recall level r is:", options: ["the maximum precision at any recall level ≥ r", "the precision at exactly r", "the minimum precision at recall ≤ r", "the average of all precision values"], answer: 0, explain: "== 정답: r 이상에서의 최대 정밀도\n근거: P와 R이 모두 좋아지면 사용자는 더 볼 의향이 있다." },
  { kind: "mc", id: "irf-q-re-2", concept: "ranked-evaluation", q: "11점 보간 평균 정밀도가 사용하는 재현율 수준은?", options: ["0.0, 0.1, …, 1.0", "1, 2, …, 11위", "0.1, 0.2, …, 1.1", "상위 11개 문서"], answer: 0, explain: "== 정답: 0.0 ~ 1.0, 0.1 간격 11개" },
  { kind: "mc", id: "irf-q-re-3", concept: "ranked-evaluation", q: "ROC 곡선의 축은?", options: ["민감도(= 재현율) 대 1 − 특이도", "정밀도 대 재현율", "순위 대 점수", "F1 대 k"], answer: 0, explain: "== 정답: sensitivity vs 1 − specificity\n관심 있는 건 왼쪽 아래 작은 영역 → P-R 그래프가 그 영역을 확대." },
  { kind: "ox", id: "irf-q-re-4", concept: "ranked-evaluation", q: "보통 같은 시스템의 질의 간 성능 분산은 같은 질의에서 서로 다른 시스템 간 분산보다 훨씬 작다.", answer: false, explain: "== 정답: X\n질의 간 분산이 훨씬 크다 — 쉬운 정보 요구와 어려운 정보 요구가 있다." },
  { kind: "mc", id: "irf-q-re-5", concept: "ranked-evaluation", q: "P-R 곡선에서 각 점이 나타내는 것은?", options: ["상위 k개(k = 1, 2, 3, …) 결과의 정밀도·재현율", "질의 하나의 F1", "문서 하나의 점수", "판정자 일치도"], answer: 0, explain: "== 정답: 상위 k개 접두(prefix)의 P·R" },
  { kind: "ox", id: "irf-q-re-6", concept: "ranked-evaluation", q: "High-recall retrieval is described in IIR as an unsolved problem.", answer: true, explain: "== 정답: O — 적합 문서의 50% 이상을 보려면 적합 하나당 부적합 약 2개를 봐야 한다." },

  // benchmarks
  { kind: "mc", id: "irf-q-bm-1", concept: "benchmarks", q: "Which benchmark had exhaustive relevance judgments of all query-document pairs?", options: ["Cranfield", "TREC Ad Hoc", "ClueWeb09", "Reuters RCV1"], answer: 0, explain: "== 정답: Cranfield (1950년대 후반 영국, 초록 1398개, 질의 225개)" },
  { kind: "mc", id: "irf-q-bm-2", concept: "benchmarks", q: "TREC에서 적합성 판정을 하는 문서는?", options: ["참가 시스템들이 돌려준 상위 k개 문서", "컬렉션의 모든 문서", "무작위로 고른 문서", "클릭된 문서"], answer: 0, explain: "== 정답: 상위 k개 — 완전한 판정은 너무 비싸다" },
  { kind: "mc", id: "irf-q-bm-3", concept: "benchmarks", q: "TREC을 주관하는 기관은?", options: ["미국 NIST", "CERN", "W3C", "Google"], answer: 0, explain: "== 정답: NIST" },
  { kind: "short", id: "irf-q-bm-4", concept: "benchmarks", q: "ClueWeb09에 포함된 웹 페이지 수는? (예: 1 million)", answers: ["1 billion", "10억", "1billion", "one billion"], explain: "== 정답: 1 billion (25TB, 10개 언어)" },
  { kind: "ox", id: "irf-q-bm-5", concept: "benchmarks", q: "벤치마크의 판정자는 실제로 예상되는 사용자를 대표해야 한다.", answer: true, explain: "== 정답: O" },

  // kappa
  { kind: "mc", id: "irf-q-kp-1", concept: "kappa", q: "카파 측도의 식은?", options: ["(P(A) − P(E)) / (1 − P(E))", "P(A) / P(E)", "(P(A) + P(E)) / 2", "1 − P(A)"], answer: 0, explain: "== 정답: κ = (P(A) − P(E)) / (1 − P(E))" },
  { kind: "mc", id: "irf-q-kp-2", concept: "kappa", q: "수용 가능한 κ 범위는?", options: ["2/3 ~ 1.0", "0 ~ 1/3", "0.5 ~ 0.6", "−1 ~ 0"], answer: 0, explain: "== 정답: [2/3, 1.0]" },
  { kind: "short", id: "irf-q-kp-3", concept: "kappa", q: "400개 문서에서 두 판정자가 Yes-Yes 300, No-No 70으로 일치했다. P(A)는? (소수)", answers: ["0.925", ".925"], explain: "== 정답: 0.925 = 370/400" },
  { kind: "mc", id: "irf-q-kp-4", concept: "kappa", q: "P(A) = 0.925, P(E) = 0.665일 때 κ는 약?", options: ["0.776", "0.925", "0.665", "0.260"], answer: 0, explain: "== 정답: 0.776 = 0.260 / 0.335" },
  { kind: "ox", id: "irf-q-kp-5", concept: "kappa", q: "판정자 간 불일치가 크면 IR 실험으로 알고리즘 A와 B 중 무엇이 나은지 판단할 수 없다.", answer: false, explain: "== 정답: X\n절대 성능 수치에는 큰 영향이 있지만 시스템 순위에는 거의 영향이 없다." },
  { kind: "mc", id: "irf-q-kp-6", concept: "kappa", q: "두 판정자가 우연 수준으로만 일치하면 κ는?", options: ["0", "1", "−1", "0.5"], answer: 0, explain: "== 정답: 0 (완전 일치면 1)" },

  // large-engine-eval
  { kind: "mc", id: "irf-q-le-1", concept: "large-engine-eval", q: "A/B 테스트의 방법으로 옳은 것은?", options: ["대부분 사용자는 옛 시스템, 작은 비율(예: 1%)의 트래픽을 새 시스템으로 보내 클릭률 등으로 비교", "모든 사용자를 새 시스템으로 바꾼다", "판정자를 고용해 모든 문서를 판정", "TREC 벤치마크로만 평가"], answer: 0, explain: "== 정답: 1% 트래픽 분리 + 자동 척도" },
  { kind: "mc", id: "irf-q-le-2", concept: "large-engine-eval", q: "웹 검색 엔진이 재현율 대신 흔히 쓰는 척도는?", options: ["상위 k개 정밀도(예: P@10)", "정확도", "카파", "RSS"], answer: 0, explain: "== 정답: precision at top k — 웹에서는 재현율을 재기 어렵다" },
  { kind: "ox", id: "irf-q-le-3", concept: "large-engine-eval", q: "첫 결과의 클릭은 한 번만 보면 믿기 어렵지만, 모아서 보면 꽤 믿을 만하다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "irf-q-le-4", concept: "large-engine-eval", q: "Marginal relevance of document d_k at position k is:", options: ["the additional information it contributes beyond d_1 … d_(k−1)", "its relevance to the query alone", "its PageRank", "its clickthrough rate"], answer: 0, explain: "== 정답: 앞 문서들에 더해 주는 추가 정보" },
  { kind: "ox", id: "irf-q-le-5", concept: "large-engine-eval", q: "A/B testing is probably the evaluation methodology that large search engines trust most.", answer: true, explain: "== 정답: O" },

  // result-summaries
  { kind: "mc", id: "irf-q-rs-1", concept: "result-summaries", q: "질의와 상관없이 항상 같은 요약은?", options: ["정적 요약", "동적 요약", "스니펫", "앵커 텍스트"], answer: 0, explain: "== 정답: 정적 요약" },
  { kind: "mc", id: "irf-q-rs-2", concept: "result-summaries", q: "동적 요약을 만들 때 필요한 것은?", options: ["문서 캐시 — 위치 역색인만으로는 효율적으로 만들 수 없다", "PageRank", "질의 로그", "시소러스"], answer: 0, explain: "== 정답: 문서 캐시" },
  { kind: "mc", id: "irf-q-rs-3", concept: "result-summaries", q: "가장 단순한 정적 요약 휴리스틱은?", options: ["문서의 처음 50단어 정도", "질의 단어가 몰린 창", "가장 긴 문장", "제목만"], answer: 0, explain: "== 정답: 처음 약 50단어" },
  { kind: "ox", id: "irf-q-rs-4", concept: "result-summaries", q: "동적 요약은 질의 단어가 구(phrase)로 나오거나 작은 창 안에 함께 나오는 스니펫을 선호한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "irf-q-rs-5", concept: "result-summaries", q: "동적 요약의 스니펫은 창 안의 질의 단어만 보여 준다.", answer: false, explain: "== 정답: X\n창의 전체 내용(모든 단어)을 보여 준다." },

  // topk-tiered
  { kind: "mc", id: "irf-q-tk-1", concept: "topk-tiered", q: "이진 최소 힙으로 상위 k개를 고를 때의 시간 복잡도는?", options: ["O(N log k)", "O(N²)", "O(k log N)", "O(1)"], answer: 0, explain: "== 정답: O(N log k)" },
  { kind: "mc", id: "irf-q-tk-2", concept: "topk-tiered", q: "Term-at-a-time 처리에 필요한 것은?", options: ["아직 후보인 문서마다 누산기(accumulator)", "모든 문서의 캐시", "PageRank", "시소러스"], answer: 0, explain: "== 정답: accumulator\nDocument-at-a-time은 일관된 문서 순서가 필요." },

  // improve-recall
  { kind: "mc", id: "irf-q-ir-1", concept: "improve-recall", q: "적합성 피드백은 재현율을 높이는 방법 중 어디에 속하는가?", options: ["지역적(local) 방법", "전역적(global) 방법", "정적 요약", "링크 분석"], answer: 0, explain: "== 정답: local — 질의마다 그때그때 분석" },
  { kind: "mc", id: "irf-q-ir-2", concept: "improve-recall", q: "Global methods for improving recall typically:", options: ["analyze the collection once to produce a thesaurus used for query expansion", "ask the user to mark relevant documents", "use only the top-k documents of each query", "change the ranking function per user"], answer: 0, explain: "== 정답: 한 번 분석 → 시소러스 → 질의 확장" },
  { kind: "ox", id: "irf-q-ir-3", concept: "improve-recall", q: "질의 [aircraft]에 대해 'plane'만 포함한 문서는 단순한 IR 시스템에서 반환되지 않는다.", answer: true, explain: "== 정답: O — 단어 불일치 문제" },

  // relevance-feedback
  { kind: "mc", id: "irf-q-rf-1", concept: "relevance-feedback", q: "적합성 피드백 없는 일반 검색을 무엇이라 부르는가?", options: ["ad hoc retrieval", "pseudo retrieval", "query drift", "residual retrieval"], answer: 0, explain: "== 정답: ad hoc retrieval" },
  { kind: "ox", id: "irf-q-rf-2", concept: "relevance-feedback", q: "적합성 피드백에서 사용자는 일부 문서를 적합/부적합으로 표시하고, 검색 엔진은 정보 요구의 새 표현을 계산한다.", answer: true, explain: "== 정답: O" },

  // rocchio-feedback
  { kind: "mc", id: "irf-q-rc-1", concept: "rocchio-feedback", q: "SMART 버전 Rocchio 식은?", options: ["q_m = α q₀ + β μ(D_r) − γ μ(D_nr)", "q_m = μ(D_r) − μ(D_nr)", "q_m = q₀ + μ(D_nr)", "q_m = α μ(D_r) · γ μ(D_nr)"], answer: 0, explain: "== 정답: α q₀ + β μ(D_r) − γ μ(D_nr)" },
  { kind: "mc", id: "irf-q-rc-2", concept: "rocchio-feedback", q: "이론적 Rocchio의 최적 질의 q_opt는?", options: ["μ(D_r) + [μ(D_r) − μ(D_nr)]", "μ(D_r) + μ(D_nr)", "q₀ − μ(D_nr)", "μ(D_nr) − μ(D_r)"], answer: 0, explain: "== 정답: 적합 중심점을 두 중심점의 차이만큼 이동" },
  { kind: "mc", id: "irf-q-rc-3", concept: "rocchio-feedback", q: "Rocchio 계산 결과 어떤 단어의 가중치가 음수가 되면?", options: ["0으로 둔다", "그대로 둔다", "절댓값을 취한다", "질의를 버린다"], answer: 0, explain: "== 정답: 0 — 벡터 공간 모델에서 음의 가중치는 의미가 없다" },
  { kind: "mc", id: "irf-q-rc-4", concept: "rocchio-feedback", q: "긍정 피드백에 더 큰 가중치를 주는 설정의 예로 슬라이드에 나온 것은?", options: ["β = 0.75, γ = 0.25", "β = 0.25, γ = 0.75", "β = γ = 0.5", "β = 0, γ = 1"], answer: 0, explain: "== 정답: β = 0.75, γ = 0.25" },
  { kind: "short", id: "irf-q-rc-5", concept: "rocchio-feedback", q: "q₀ = (1, 0), 적합 문서 중심점 (2, 2), 부적합 문서 중심점 (0, 4), α = 1, β = 0.75, γ = 0.25일 때 q_m의 두 번째 성분은? (음수면 0 처리)", answers: ["0.5", ".5"], explain: "== 정답: 0.5\n0 + 0.75·2 − 0.25·4 = 1.5 − 1 = 0.5 (첫 성분: 1 + 1.5 − 0 = 2.5)" },
  { kind: "ox", id: "irf-q-rc-6", concept: "rocchio-feedback", q: "판정된 문서가 많을수록 α에 비해 β/γ를 작게 하는 것이 좋다.", answer: false, explain: "== 정답: X\n판정 문서가 많으면 β/γ를 크게 한다." },
  { kind: "mc", id: "irf-q-rc-7", concept: "rocchio-feedback", q: "중심점 μ(D)의 정의는?", options: ["(1/|D|) Σ v(d)", "Σ v(d)", "max v(d)", "|D| · Σ v(d)"], answer: 0, explain: "== 정답: 벡터들의 평균" },

  // rf-assumptions
  { kind: "mc", id: "irf-q-ra-1", concept: "rf-assumptions", q: "cosmonaut / astronaut 예는 어떤 가정의 위반인가?", options: ["A1: 사용자가 컬렉션의 용어를 잘 안다", "A2: 적합 문서들이 비슷하다", "A3: 문서가 짧다", "A4: 질의가 길다"], answer: 0, explain: "== 정답: A1 위반 (어휘 불일치)" },
  { kind: "mc", id: "irf-q-ra-2", concept: "rf-assumptions", q: "[contradictory government policies]처럼 적합 문서가 서로 무관한 여러 원형으로 나뉘는 예는 무엇의 위반인가?", options: ["A2: 적합 문서들이 비슷한 용어를 담는다", "A1: 사용자가 용어를 안다", "카파 가정", "에르고딕 가정"], answer: 0, explain: "== 정답: A2 위반" },
  { kind: "mc", id: "irf-q-ra-3", concept: "rf-assumptions", q: "적합성 피드백을 공정하게 평가하는 방법은?", options: ["사용자가 아직 판정하지 않은 잔여 컬렉션에서 평가", "원래 질의와 수정 질의의 P@10을 전체 컬렉션에서 비교", "정확도로 평가", "판정한 문서만 평가"], answer: 0, explain: "== 정답: residual collection" },
  { kind: "ox", id: "irf-q-ra-4", concept: "rf-assumptions", q: "경험적으로 적합성 피드백은 한 번이 매우 유용하고 두 번째는 약간 유용하다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "irf-q-ra-5", concept: "rf-assumptions", q: "적합성 피드백이 사용자 시간의 최선의 사용이라는 뚜렷한 증거가 있다.", answer: false, explain: "== 정답: X\n질의를 고쳐 다시 내는 방법과 비교해야 하며, 뚜렷한 증거는 없다." },

  // rf-problems-pseudo
  { kind: "mc", id: "irf-q-ps-1", concept: "rf-problems-pseudo", q: "Pseudo-relevance feedback assumes that:", options: ["the top k documents are relevant", "the user marks relevant documents", "all documents are nonrelevant", "the query log contains synonyms"], answer: 0, explain: "== 정답: 상위 k개를 적합하다고 가정" },
  { kind: "mc", id: "irf-q-ps-2", concept: "rf-problems-pseudo", q: "의사 적합성 피드백을 여러 번 반복하면 많은 질의에서 생기는 문제는?", options: ["질의 표류(query drift)", "언더플로", "체이닝", "에일리어싱"], answer: 0, explain: "== 정답: query drift" },
  { kind: "mc", id: "irf-q-ps-3", concept: "rf-problems-pseudo", q: "완전한 적합성 피드백을 제공했다가 나중에 포기한 검색 엔진은?", options: ["Excite", "Google", "Goto", "Yahoo"], answer: 0, explain: "== 정답: Excite" },
  { kind: "mc", id: "irf-q-ps-4", concept: "rf-problems-pseudo", q: "적합성 피드백의 문제가 아닌 것은?", options: ["항상 정밀도를 0으로 만든다", "긴 수정 질의를 만들어 처리 비용이 크다", "사용자가 명시적 피드백을 꺼린다", "왜 그 문서가 검색됐는지 이해하기 어렵다"], answer: 0, explain: "== 정답: 정밀도 0 ✗" },
  { kind: "ox", id: "irf-q-ps-5", concept: "rf-problems-pseudo", q: "TREC4 실험에서 의사 적합성 피드백은 평균적으로 적합 문서 수를 늘렸다.", answer: true, explain: "== 정답: O — 예: Lnu.ltu 3709 → 4350" },

  // query-expansion
  { kind: "mc", id: "irf-q-qe-1", concept: "query-expansion", q: "Main source of query expansion at web search engines:", options: ["query logs", "manual thesauri", "relevance judgments by NIST", "PageRank"], answer: 0, explain: "== 정답: query logs — 예: [herbs] 뒤 [herbal remedies]" },
  { kind: "mc", id: "irf-q-qe-2", concept: "query-expansion", q: "시소러스 기반 확장의 단점으로, 'interest rate → interest rate fascinate' 예가 보여 주는 것은?", options: ["중의적 단어에서 정밀도가 크게 떨어질 수 있다", "재현율이 떨어진다", "질의가 짧아진다", "속도가 빨라진다"], answer: 0, explain: "== 정답: 정밀도 하락" },
  { kind: "mc", id: "irf-q-qe-3", concept: "query-expansion", q: "자동 시소러스 생성에서 '동시출현' 기반과 '문법 관계' 기반을 비교한 것으로 옳은 것은?", options: ["동시출현은 더 강건(robust), 문법 관계는 더 정확(accurate)", "동시출현은 더 정확, 문법 관계는 더 강건", "둘 다 같다", "문법 관계는 사용할 수 없다"], answer: 0, explain: "== 정답: co-occurrence = robust, grammatical relations = accurate" },
  { kind: "mc", id: "irf-q-qe-4", concept: "query-expansion", q: "편집자가 관리하는 수작업 시소러스의 예는?", options: ["PubMed", "ClueWeb09", "Excite", "Goto"], answer: 0, explain: "== 정답: PubMed" },
  { kind: "ox", id: "irf-q-qe-5", concept: "query-expansion", q: "'car ≈ motorcycle because both occur with road, gas and license'는 동시출현 기반 유사도의 예다.", answer: true, explain: "== 정답: O (정의 1)" },
  { kind: "ox", id: "irf-q-qe-6", concept: "query-expansion", q: "수작업 시소러스는 만들고 유지하는 비용이 거의 들지 않는다.", answer: false, explain: "== 정답: X\n매우 비싸다." },
  { kind: "mc", id: "irf-q-qe-7", concept: "query-expansion", q: "사용자가 '단어나 구'에 피드백을 주는 경우가 더 흔한 것은?", options: ["질의 확장", "적합성 피드백", "A/B 테스트", "정적 요약"], answer: 0, explain: "== 정답: 질의 확장 (적합성 피드백은 문서에 피드백)" },
];
