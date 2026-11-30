import type { Question } from "@/lib/types";

/* clu · rag */
export const QUESTIONS_3: Question[] = [
  // clustering-def
  { kind: "mc", id: "irf-q-cd-1", concept: "clustering-def", q: "Clustering is the most common form of:", options: ["unsupervised learning", "supervised learning", "reinforcement learning", "relevance feedback"], answer: 0, explain: "== 정답: 비지도 학습" },
  { kind: "ox", id: "irf-q-cd-2", concept: "clustering-def", q: "군집화에서 군집은 사람이 미리 정해 학습 알고리즘에 입력한다.", answer: false, explain: "== 정답: X\n그것은 분류. 군집은 데이터에서 추론한다." },
  { kind: "ox", id: "irf-q-cd-3", concept: "clustering-def", q: "군집 수, 유사도 척도, 문서 표현 등으로 군집화 결과에 영향을 줄 수 있다.", answer: true, explain: "== 정답: O" },

  // cluster-hypothesis
  { kind: "mc", id: "irf-q-ch-1", concept: "cluster-hypothesis", q: "The cluster hypothesis states that documents in the same cluster:", options: ["behave similarly with respect to relevance to information needs", "have the same length", "were written by the same author", "have the same PageRank"], answer: 0, explain: "== 정답: 적합성 면에서 비슷하게 행동" },
  { kind: "mc", id: "irf-q-ch-2", concept: "cluster-hypothesis", q: "군집화로 재현율을 높이는 방법은?", options: ["질의가 문서 d와 맞으면 d가 속한 군집의 다른 문서도 반환", "군집마다 하나만 반환", "가장 작은 군집만 반환", "군집을 무작위로 섞음"], answer: 0, explain: "== 정답: 같은 군집 문서도 반환 → 'car'로 'automobile' 문서도" },

  // flat-hier-hard-soft
  { kind: "mc", id: "irf-q-fh-1", concept: "flat-hier-hard-soft", q: "한 문서가 여러 군집에 속할 수 있는 군집화는?", options: ["소프트 군집화", "하드 군집화", "평면 군집화", "K-means"], answer: 0, explain: "== 정답: soft — 예: 운동화를 스포츠 의류와 신발 둘 다에" },
  { kind: "mc", id: "irf-q-fh-2", concept: "flat-hier-hard-soft", q: "계층적 군집화의 두 방향은?", options: ["상향식 병합(agglomerative)과 하향식 분할(divisive)", "하드와 소프트", "지역과 전역", "희소와 밀집"], answer: 0, explain: "== 정답: bottom-up agglomerative, top-down divisive" },
  { kind: "ox", id: "irf-q-fh-3", concept: "flat-hier-hard-soft", q: "모든 분할을 열거해 최적을 고르는 전역 최적화는 다루기 쉬운(tractable) 방법이다.", answer: false, explain: "== 정답: X\n불가능 → K-means 같은 휴리스틱" },

  // kmeans
  { kind: "mc", id: "irf-q-km-1", concept: "kmeans", q: "K-means가 반복하는 두 단계는?", options: ["재할당(가장 가까운 중심점으로)과 중심점 재계산", "병합과 분할", "검색과 재순위화", "샘플링과 투표"], answer: 0, explain: "== 정답: reassignment & recomputation" },
  { kind: "mc", id: "irf-q-km-2", concept: "kmeans", q: "K-means의 목표(분할 기준)는?", options: ["중심점까지의 평균 제곱 거리 최소화", "군집 수 최대화", "순도 최대화", "마진 최대화"], answer: 0, explain: "== 정답: RSS 최소화" },
  { kind: "mc", id: "irf-q-km-3", concept: "kmeans", q: "K-means에서 유클리드 거리가 코사인 유사도와 '거의' 같다고 하는 이유는?", options: ["중심점이 길이 정규화되어 있지 않아서", "유클리드 거리가 항상 더 커서", "문서가 정규화되지 않아서", "K가 작아서"], answer: 0, explain: "== 정답: centroids are not length-normalized" },
  { kind: "short", id: "irf-q-km-4", concept: "kmeans", q: "점 (1, 2), (3, 4), (5, 0)으로 이루어진 군집의 중심점은? (x, y)", answers: ["(3, 2)", "(3,2)", "3, 2", "3,2"], explain: "== 정답: (3, 2)\n((1+3+5)/3, (2+4+0)/3)" },

  // kmeans-convergence
  { kind: "mc", id: "irf-q-kc-1", concept: "kmeans-convergence", q: "K-means가 반드시 수렴하는 이유는?", options: ["재할당과 재계산 모두에서 RSS가 감소하고 군집화의 수는 유한하므로", "K가 항상 작으므로", "시드가 최적이므로", "거리 계산이 정확하므로"], answer: 0, explain: "== 정답: RSS 단조 감소 + 유한" },
  { kind: "ox", id: "irf-q-kc-2", concept: "kmeans-convergence", q: "K-means는 수렴하면 항상 최적의 군집화를 얻는다.", answer: false, explain: "== 정답: X\nConvergence ≠ optimality — 나쁜 시드면 결과가 끔찍할 수 있다." },
  { kind: "mc", id: "irf-q-kc-3", concept: "kmeans-convergence", q: "K-means의 전체 시간 복잡도는? (I: 반복 수, K: 군집 수, N: 문서 수, M: 차원)", options: ["O(IKNM)", "O(N³)", "O(N log k)", "O(K²)"], answer: 0, explain: "== 정답: O(IKNM) — 재할당 O(KNM), 재계산 O(NM)" },
  { kind: "mc", id: "irf-q-kc-4", concept: "kmeans-convergence", q: "K-means 초기화를 개선하는 방법이 아닌 것은?", options: ["시드를 하나로 고정해 항상 같은 결과 얻기", "이상치를 걸러 공간을 잘 덮는 시드 선택", "계층 군집화로 좋은 시드 찾기", "여러 임의 시드로 돌려 RSS가 가장 낮은 것 선택"], answer: 0, explain: "== 정답: 시드 하나 고정 ✗" },
  { kind: "mc", id: "irf-q-kc-5", concept: "kmeans-convergence", q: "재계산 단계에서 RSS_k를 최소화하는 v는?", options: ["군집의 중심점(평균)", "군집의 중앙값", "가장 먼 점", "원점"], answer: 0, explain: "== 정답: 중심점 — ∂RSS_k/∂v_m = 0을 풀면 평균" },
  { kind: "ox", id: "irf-q-kc-6", concept: "kmeans-convergence", q: "몇 개 문서가 왔다 갔다 하는 것을 무시하면 K-means는 보통 10~20회 미만으로 빨리 수렴한다.", answer: true, explain: "== 정답: O" },

  // cluster-evaluation
  { kind: "short", id: "irf-q-ce-1", concept: "cluster-evaluation", q: "17개 문서, 세 군집의 최다 클래스 개수가 5, 4, 3일 때 순도는? (소수 두 자리)", answers: ["0.71", ".71"], explain: "== 정답: 0.71 = 12/17" },
  { kind: "mc", id: "irf-q-ce-2", concept: "cluster-evaluation", q: "순도의 단점으로 Rand 지수가 해결하는 것은?", options: ["K를 늘리면 순도가 쉽게 올라간다", "계산이 불가능하다", "항상 0이다", "레이블이 필요 없다"], answer: 0, explain: "== 정답: K를 늘리면 쉽게 증가" },
  { kind: "mc", id: "irf-q-ce-3", concept: "cluster-evaluation", q: "Rand 지수의 식은?", options: ["(TP + TN) / (TP + FP + FN + TN)", "TP / (TP + FP)", "max 개수의 합 / N", "2PR / (P + R)"], answer: 0, explain: "== 정답: (TP + TN) / 전체 쌍" },
  { kind: "short", id: "irf-q-ce-4", concept: "cluster-evaluation", q: "문서가 17개일 때 Rand 지수에서 세는 전체 쌍의 수는?", answers: ["136"], explain: "== 정답: 136 = C(17, 2)" },
  { kind: "short", id: "irf-q-ce-5", concept: "cluster-evaluation", q: "군집 크기가 6, 6, 5일 때 TP + FP(같은 군집에 놓인 쌍의 수)는?", answers: ["40"], explain: "== 정답: 40 = 15 + 15 + 10" },
  { kind: "mc", id: "irf-q-ce-6", concept: "cluster-evaluation", q: "Rand 지수에서 '같은 클래스인데 다른 군집에 놓인 쌍'은?", options: ["FN", "TP", "FP", "TN"], answer: 0, explain: "== 정답: FN" },
  { kind: "ox", id: "irf-q-ce-7", concept: "cluster-evaluation", q: "외부 기준은 사람이 정한 분류(골드 스탠더드)에 대해 군집을 평가한다.", answer: true, explain: "== 정답: O (예: Reuters)" },

  // hac
  { kind: "mc", id: "irf-q-ha-1", concept: "hac", q: "HAC의 병합 이력을 나타내는 표준 그림은?", options: ["덴드로그램", "보로노이 다이어그램", "P-R 곡선", "덴드라이트 맵"], answer: 0, explain: "== 정답: dendrogram" },
  { kind: "mc", id: "irf-q-ha-2", concept: "hac", q: "단순(naive) HAC 알고리즘의 시간 복잡도는?", options: ["O(N³)", "O(N log N)", "O(IKNM)", "O(N)"], answer: 0, explain: "== 정답: O(N³) — N번 반복마다 O(N²) 스캔" },
  { kind: "ox", id: "irf-q-ha-3", concept: "hac", q: "덴드로그램을 특정 유사도 지점에서 자르면 평면 군집화를 얻을 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "irf-q-ha-4", concept: "hac", q: "HAC의 시작 상태는?", options: ["각 문서가 별도의 군집", "모든 문서가 한 군집", "K개의 임의 군집", "빈 군집"], answer: 0, explain: "== 정답: 문서마다 군집 하나 (분할 군집화는 전체 하나에서 시작)" },

  // cluster-similarity
  { kind: "mc", id: "irf-q-cs-1", concept: "cluster-similarity", q: "Single-link defines cluster similarity as:", options: ["the maximum similarity of any two documents across clusters", "the minimum similarity", "the similarity of centroids", "the average including intra-cluster pairs"], answer: 0, explain: "== 정답: 최대 유사도" },
  { kind: "mc", id: "irf-q-cs-2", concept: "cluster-similarity", q: "완전 연결(complete-link)에서 병합 후 유사도 갱신식은?", options: ["sim(ω_i, ω_k1 ∪ ω_k2) = min(sim(ω_i, ω_k1), sim(ω_i, ω_k2))", "max(…)", "두 값의 평균", "두 값의 합"], answer: 0, explain: "== 정답: min" },
  { kind: "mc", id: "irf-q-cs-3", concept: "cluster-similarity", q: "단일 연결이 길고 늘어진 군집을 만드는 경향을 무엇이라 하는가?", options: ["체이닝(chaining)", "질의 표류", "에일리어싱", "과적합"], answer: 0, explain: "== 정답: chaining" },
  { kind: "mc", id: "irf-q-cs-4", concept: "cluster-similarity", q: "이상치 하나에 결과가 나빠질 수 있는 연결 방법은?", options: ["완전 연결", "단일 연결", "어느 것도 아님", "중심 연결만"], answer: 0, explain: "== 정답: complete-link — 이 경우 단일 연결이 낫다" },
  { kind: "mc", id: "irf-q-cs-5", concept: "cluster-similarity", q: "같은 군집 안의 쌍까지 포함한 모든 쌍의 평균 유사도(intrasimilarity)를 쓰는 방법은?", options: ["그룹 평균(group-average)", "중심(centroid)", "단일 연결", "완전 연결"], answer: 0, explain: "== 정답: group-average\ncentroid는 다른 군집 쌍만(intersimilarity) = 중심점 유사도" },
  { kind: "mc", id: "irf-q-cs-6", concept: "cluster-similarity", q: "위 줄 d1~d4, 아래 줄 d5~d8(가로 간격 1, 세로 간격 2)을 완전 연결로 2군집하면?", options: ["{d1, d2, d5, d6}와 {d3, d4, d7, d8}", "위 줄과 아래 줄", "{d1}과 나머지", "{d1, d8}과 나머지"], answer: 0, explain: "== 정답: 왼쪽 절반 / 오른쪽 절반\n단일 연결이면 위 줄 / 아래 줄." },
  { kind: "ox", id: "irf-q-cs-7", concept: "cluster-similarity", q: "완전 연결 덴드로그램은 단일 연결보다 훨씬 균형 잡힌 경향이 있다.", answer: true, explain: "== 정답: O" },

  // rag-why
  { kind: "mc", id: "irf-q-rw2-1", concept: "rag-why", q: "Non-parametric knowledge in RAG is updated by:", options: ["editing source data / re-indexing documents", "additional training of θ", "changing the tokenizer", "increasing model size"], answer: 0, explain: "== 정답: 원본 수정·재색인 (모수적 지식은 추가 학습)" },
  { kind: "mc", id: "irf-q-rw2-2", concept: "rag-why", q: "외부 증거가 필요한 이유로 슬라이드에 나온 것이 아닌 것은?", options: ["모델 파라미터 수를 줄이기 위해", "환각", "최신성", "비공개 데이터와 출처 추적성"], answer: 0, explain: "== 정답: 파라미터 수 ✗" },
  { kind: "ox", id: "irf-q-rw2-3", concept: "rag-why", q: "RAG는 모델의 모수적 지식을 지우고 외부 증거로 대체한다.", answer: false, explain: "== 정답: X\n보완(complement)하지 지우지 않는다." },
  { kind: "ox", id: "irf-q-rw2-4", concept: "rag-why", q: "LLM의 사전학습 목적은 그럴듯한 이어 쓰기를 보상할 뿐, 현재 출처와의 검증을 보상하지 않는다.", answer: true, explain: "== 정답: O" },

  // rag-vs-ft-lc
  { kind: "mc", id: "irf-q-rv-1", concept: "rag-vs-ft-lc", q: "시험장이 N5-103에서 N5-110으로 바뀌었다. RAG 시스템에서 할 일은?", options: ["수정된 공지를 재색인", "모델을 미세조정", "토크나이저 재학습", "아무것도 안 함"], answer: 0, explain: "== 정답: 재색인 — 미세조정은 효율적인 사실 갱신 방법이 아니다" },
  { kind: "mc", id: "irf-q-rv-2", concept: "rag-vs-ft-lc", q: "미세조정이 특히 유용한 것은?", options: ["행동·스타일·과제", "자주 바뀌는 사실 갱신", "출처 인용", "검색 속도"], answer: 0, explain: "== 정답: behavior, style, tasks" },
  { kind: "ox", id: "irf-q-rv-3", concept: "rag-vs-ft-lc", q: "RAG, 미세조정, 긴 문맥은 서로 보완적으로 함께 쓸 수 있다.", answer: true, explain: "== 정답: O" },

  // rag-pipeline
  { kind: "mc", id: "irf-q-rp-1", concept: "rag-pipeline", q: "RAG의 오프라인 단계에서 하는 일은?", options: ["문서를 청킹·인코딩해 벡터 색인 구축", "질문을 인코딩", "LLM으로 답 생성", "사용자 피드백 수집"], answer: 0, explain: "== 정답: 색인 구축·갱신" },
  { kind: "mc", id: "irf-q-rp-2", concept: "rag-pipeline", q: "E5 임베딩 모델을 쓸 때 필요한 것은?", options: ["'query: '와 'passage: ' 접두어", "영어로 번역", "문서 길이 512자 제한", "BM25 점수"], answer: 0, explain: "== 정답: 접두어 필수 (한국어도)" },
  { kind: "mc", id: "irf-q-rp-3", concept: "rag-pipeline", q: "증강 프롬프트에 들어가지 않는 것은?", options: ["모델 가중치", "지시(근거가 없으면 확인할 수 없다고 하라 등)", "검색된 문맥", "원래 질문"], answer: 0, explain: "== 정답: 모델 가중치 ✗" },
  { kind: "ox", id: "irf-q-rp-4", concept: "rag-pipeline", q: "답에 붙은 인용 [D01]은 정답임을 자동으로 증명한다.", answer: false, explain: "== 정답: X\n[D01]에 대해 검증할 주장일 뿐이다." },
  { kind: "ox", id: "irf-q-rp-5", concept: "rag-pipeline", q: "생성기는 검색기가 가져온 증거만 사용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "irf-q-rp-6", concept: "rag-pipeline", q: "청크마다 붙이는 메타데이터의 예가 아닌 것은?", options: ["모델 학습률", "문서 ID", "출처 URL·버전", "접근 규칙"], answer: 0, explain: "== 정답: 학습률 ✗" },

  // rag-failures-bm25-dense
  { kind: "mc", id: "irf-q-bd-1", concept: "rag-failures-bm25-dense", q: "'N5-103' 같은 정확한 ID를 찾는 데 특히 강한 검색 방식은?", options: ["BM25 (희소·어휘)", "밀집 검색", "크로스 인코더만", "ANN"], answer: 0, explain: "== 정답: BM25" },
  { kind: "mc", id: "irf-q-bd-2", concept: "rag-failures-bm25-dense", q: "밀집 검색의 학습 목표는?", options: ["score(q, positive) > score(q, negative) — 대조 학습", "다음 토큰 예측", "IDF 최대화", "문서 길이 정규화"], answer: 0, explain: "== 정답: contrastive training" },
  { kind: "mc", id: "irf-q-bd-3", concept: "rag-failures-bm25-dense", q: "BM25에서 같은 단어가 반복될 때의 효과는?", options: ["도움이 되지만 포화된다", "선형으로 계속 증가한다", "점수를 낮춘다", "영향이 없다"], answer: 0, explain: "== 정답: saturate" },
  { kind: "mc", id: "irf-q-bd-4", concept: "rag-failures-bm25-dense", q: "밀집 검색이 놓칠 수 있는 것으로 슬라이드에 나온 것이 아닌 것은?", options: ["바꿔 말한 표현(paraphrase)", "정확한 코드·방 번호", "부정·미묘한 차이", "긴 구절 안의 여러 사실"], answer: 0, explain: "== 정답: paraphrase ✗ — 오히려 밀집 검색이 강하다" },
  { kind: "ox", id: "irf-q-bd-5", concept: "rag-failures-bm25-dense", q: "RAG에서는 검색과 생성을 따로 평가해야 하며 한 척도로는 부족하다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "irf-q-bd-6", concept: "rag-failures-bm25-dense", q: "벡터가 L2 정규화되어 있으면 코사인 유사도는 내적과 같다.", answer: true, explain: "== 정답: O" },

  // bi-cross-encoder
  { kind: "mc", id: "irf-q-bc-1", concept: "bi-cross-encoder", q: "The defining property of a bi-encoder is:", options: ["independent encoding of query and document", "joint self-attention over query and passage", "token-level MaxSim", "BM25 scoring"], answer: 0, explain: "== 정답: 독립 인코딩 (가중치는 공유해도 됨)" },
  { kind: "mc", id: "irf-q-bc-2", concept: "bi-cross-encoder", q: "크로스 인코더를 수백만 문서의 1단계 검색에 쓰기 어려운 이유는?", options: ["쌍마다 계산해야 해서 재사용할 문서 벡터가 없다", "정확도가 낮아서", "토큰을 무시해서", "질의를 인코딩하지 못해서"], answer: 0, explain: "== 정답: no reusable passage-only vector" },
  { kind: "mc", id: "irf-q-bc-3", concept: "bi-cross-encoder", q: "2단계 검색의 일반적 흐름은?", options: ["바이 인코더로 상위 20~100개 → 크로스 인코더로 재순위화 → 3~5개를 생성기로", "크로스 인코더로 전체 검색 → 바이 인코더로 재순위화", "BM25만 사용", "LLM이 전체 코퍼스를 읽음"], answer: 0, explain: "== 정답: retrieve & rerank" },
  { kind: "ox", id: "irf-q-bc-4", concept: "bi-cross-encoder", q: "크로스 인코더 재순위화는 후보 집합의 재현율이 높을 때 대체로 효과가 있다.", answer: true, explain: "== 정답: O" },

  // hybrid-rrf
  { kind: "mc", id: "irf-q-hr-1", concept: "hybrid-rrf", q: "RRF의 식은?", options: ["Σ 1 / (60 + rank)", "Σ score", "max(score)", "Σ rank / 60"], answer: 0, explain: "== 정답: RRF(d) = Σ 1/(60 + rank)" },
  { kind: "mc", id: "irf-q-hr-2", concept: "hybrid-rrf", q: "RRF가 원점수 대신 순위를 쓰는 이유는?", options: ["BM25와 밀집 검색의 점수 척도가 달라 보정 없이 합치려고", "순위가 더 정확해서", "계산이 불가능해서", "LLM이 요구해서"], answer: 0, explain: "== 정답: score calibration 불필요" },
  { kind: "short", id: "irf-q-hr-3", concept: "hybrid-rrf", q: "어떤 문서가 BM25에서 1위, 밀집 검색에서 3위일 때 RRF 식은? (예: 1/61 + 1/62)", answers: ["1/61 + 1/63", "1/61+1/63"], explain: "== 정답: 1/61 + 1/63" },
  { kind: "ox", id: "irf-q-hr-4", concept: "hybrid-rrf", q: "하이브리드 검색은 항상 성능 향상을 보장한다.", answer: false, explain: "== 정답: X\nRecall@k와 지연 시간으로 검증해야 한다." },

  // colbert
  { kind: "mc", id: "irf-q-cb-1", concept: "colbert", q: "ColBERT의 MaxSim 점수는?", options: ["Σ_i max_j sim(q_i, d_j)", "max_i Σ_j sim(q_i, d_j)", "cos(q, d)", "Σ_i Σ_j sim(q_i, d_j)"], answer: 0, explain: "== 정답: 질의 토큰마다 최고 문서 토큰 유사도의 합" },
  { kind: "short", id: "irf-q-cb-2", concept: "colbert", q: "질의 토큰 행별 최댓값이 0.91, 0.85, 0.79일 때 MaxSim 점수는?", answers: ["2.55"], explain: "== 정답: 2.55" },
  { kind: "ox", id: "irf-q-cb-3", concept: "colbert", q: "ColBERT는 구절당 하나의 풀링된 벡터만 저장한다.", answer: false, explain: "== 정답: X\n여러 문서 토큰 임베딩을 보존한다(지연 상호작용)." },
  { kind: "ox", id: "irf-q-cb-4", concept: "colbert", q: "MaxSim 합은 확률이 아니다.", answer: true, explain: "== 정답: O" },

  // ann-hnsw
  { kind: "mc", id: "irf-q-ah-1", concept: "ann-hnsw", q: "HNSW 검색 절차의 첫 단계는?", options: ["최상위 층에서 진입", "최하위 층 L0에서 전수 비교", "모든 벡터를 정렬", "질의를 BM25로 변환"], answer: 0, explain: "== 정답: 최상위 층 진입 → 가까운 노드로 이동 → 층 하강 → L0에서 후보 확장" },
  { kind: "mc", id: "irf-q-ah-2", concept: "ann-hnsw", q: "ANN 검색이 정확한 K-NNS와 비교해 감수하는 것은?", options: ["색인 메모리와 놓칠 수 있는 이웃", "100% 재현율", "느린 속도", "토큰화 오류"], answer: 0, explain: "== 정답: index memory, possible missed neighbors" },
  { kind: "ox", id: "irf-q-ah-3", concept: "ann-hnsw", q: "HNSW에서 더 많이 탐색하면 재현율은 오르지만 질의 시간이 길어진다.", answer: true, explain: "== 정답: O" },

  // rag-evaluation
  { kind: "short", id: "irf-q-re2-1", concept: "rag-evaluation", q: "두 질의의 첫 적합 결과 순위가 1과 3일 때 MRR은? (분수)", answers: ["2/3"], explain: "== 정답: 2/3 = (1 + 1/3)/2" },
  { kind: "short", id: "irf-q-re2-2", concept: "rag-evaluation", q: "사실 주장 4개 중 3개가 증거로 뒷받침될 때 충실도(claim-support ratio)는? (소수)", answers: ["0.75", ".75"], explain: "== 정답: 0.75" },
  { kind: "mc", id: "irf-q-re2-3", concept: "rag-evaluation", q: "nDCG@k의 정의는?", options: ["DCG@k / IDCG@k", "DCG@k × k", "Recall@k / k", "1 / rank"], answer: 0, explain: "== 정답: 이상적 순위의 DCG로 정규화" },
  { kind: "mc", id: "irf-q-re2-4", concept: "rag-evaluation", q: "DCG@k에서 순위 i의 할인 분모는?", options: ["log₂(i + 1)", "i", "i²", "2^i"], answer: 0, explain: "== 정답: log₂(i + 1), 분자는 2^rel_i − 1" },
  { kind: "mc", id: "irf-q-re2-5", concept: "rag-evaluation", q: "RAG의 미래 방향 중 '계획·질의 재구성·재검색'을 하는 것은?", options: ["Agentic RAG", "GraphRAG", "Multimodal RAG", "BM25"], answer: 0, explain: "== 정답: Agentic RAG\nGraphRAG = 개체·관계, Multimodal = 표·이미지·영상" },
  { kind: "ox", id: "irf-q-re2-6", concept: "rag-evaluation", q: "임베딩 품질이 좋으면 전체 RAG 시스템 품질도 반드시 좋다.", answer: false, explain: "== 정답: X\nEmbedding quality ≠ whole-system quality" },
  { kind: "short", id: "irf-q-re2-7", concept: "rag-evaluation", q: "정답 구절 1개가 상위 3개 안에 들어왔다. Recall@3은?", answers: ["1"], explain: "== 정답: 1" },
];
