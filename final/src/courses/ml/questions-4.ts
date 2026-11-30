import type { Question } from "@/lib/types";

/* llm */
export const QUESTIONS_4: Question[] = [
  // lm-llm
  { kind: "mc", id: "mlf-q4-lm-1", concept: "lm-llm", q: "언어모델의 정의로 옳은 것은?", options: ["이전 토큰들에 대해 다음 토큰의 발생 확률분포를 계산하고 그로부터 다음 토큰을 생성하는 모델", "영상에서 물체를 찾는 모델", "문서를 군집화하는 모델", "보상만으로 행동을 학습하는 모델"], answer: 0, explain: "== 정답: 다음 토큰 확률분포 모델" },
  { kind: "mc", id: "mlf-q4-lm-2", concept: "lm-llm", q: "모델 크기와 데이터 양이 증가하면서 작은 모델에서는 뚜렷하지 않던 능력이 새롭게 관찰되는 현상은?", options: ["창발적 능력", "과적합", "환각", "alignment tax"], answer: 0, explain: "== 정답: 창발적 능력(emergent ability)" },
  { kind: "mc", id: "mlf-q4-lm-3", concept: "lm-llm", q: "방대한 데이터로 미리 학습되어 다양한 하위 과업의 공통 기반이 되는 범용 모델은?", options: ["파운데이션 모델", "보상 모델", "참조 모델", "n-그램 모델"], answer: 0, explain: "== 정답: 파운데이션 모델" },
  { kind: "ox", id: "mlf-q4-lm-4", concept: "lm-llm", q: "LLM 시대에도 과업마다 별도의 모델을 처음부터 설계·학습하는 것이 일반적이다.", answer: false, explain: "== 정답: X\n하나의 사전학습 모델을 다양한 과업에 적응시켜 사용한다." },

  // llm-stages
  { kind: "mc", id: "mlf-q4-st-1", concept: "llm-stages", q: "LLM 사전학습의 학습 방식은?", options: ["레이블 없는 대규모 텍스트에서 다음 토큰 예측", "사람이 쓴 모범 응답 모방", "사람의 선호로 보상 학습", "이미지-텍스트 쌍 분류"], answer: 0, explain: "== 정답: 레이블 없는 텍스트, 다음 토큰 예측" },
  { kind: "mc", id: "mlf-q4-st-2", concept: "llm-stages", q: "응답이 사람의 의도·선호에 부합하도록 행동 특성을 조정하는 단계는?", options: ["정렬(alignment)", "사전학습", "토큰화", "임베딩"], answer: 0, explain: "== 정답: 정렬 (지시 튜닝 + 선호 정렬)" },
  { kind: "mc", id: "mlf-q4-st-3", concept: "llm-stages", q: "사전학습 데이터 전처리 순서로 옳은 것은?", options: ["수집 → 필터링 → 중복성 제거 → 프라이버시 처리 → 토큰화", "토큰화 → 수집 → 필터링 → 중복성 제거", "필터링 → 토큰화 → 수집 → 프라이버시 처리", "중복성 제거 → 수집 → 토큰화 → 필터링"], answer: 0, explain: "== 정답: 수집 → 필터링 → 중복 제거 → 프라이버시 → 토큰화 → 정수 인코딩" },
  { kind: "ox", id: "mlf-q4-st-4", concept: "llm-stages", q: "선호 정렬의 대표 방법으로 RLHF와 DPO가 있다.", answer: true, explain: "== 정답: O" },

  // lm-history
  { kind: "mc", id: "mlf-q4-lh-1", concept: "lm-history", q: "n-그램 모델이 다음 단어 확률을 추정할 때 쓰는 정보는?", options: ["바로 앞의 n−1개 단어", "문장 전체", "다음 n개 단어", "단어 임베딩"], answer: 0, explain: "== 정답: 앞의 n−1개 단어" },
  { kind: "mc", id: "mlf-q4-lh-2", concept: "lm-history", q: "학습 말뭉치에 등장하지 않은 나열의 확률을 0으로 취급하는 문제는?", options: ["데이터 희소성", "기울기 폭발", "과소적합", "환각"], answer: 0, explain: "== 정답: 데이터 희소성 → 단어 임베딩으로 완화" },
  { kind: "ox", id: "mlf-q4-lh-3", concept: "lm-history", q: "신경망 언어모델은 단어 임베딩으로 의미가 비슷한 단어를 가까이 두어 보지 못한 표현도 일반화할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q4-lh-4", concept: "lm-history", q: "통계적 언어모델은 멀리 떨어진 단어 사이의 관계를 잘 포착한다.", answer: false, explain: "== 정답: X\n창 밖의 문맥은 무시한다." },

  // autoregressive
  { kind: "mc", id: "mlf-q4-ar-1", concept: "autoregressive", q: "P(w₁, …, w_T)를 조건부 확률의 곱으로 정확히 분해하는 근거는?", options: ["확률의 연쇄법칙", "베이즈 정리의 근사", "중심극한정리", "마르코프 가정"], answer: 0, explain: "== 정답: 연쇄법칙 (근사가 아니라 정확한 분해)" },
  { kind: "ox", id: "mlf-q4-ar-2", concept: "autoregressive", q: "자기회귀 생성에서는 선택한 토큰을 입력 끝에 이어 붙여 다음 토큰을 예측하는 과정을 반복한다.", answer: true, explain: "== 정답: O" },

  // tokenization
  { kind: "mc", id: "mlf-q4-tk-1", concept: "tokenization", q: "BPE가 매 단계 병합하는 것은?", options: ["가장 빈번하게 인접하여 나타나는 두 기호 쌍", "가능도를 가장 높이는 쌍", "가장 드문 쌍", "공백으로 나뉜 단어 전체"], answer: 0, explain: "== 정답: 가장 빈번한 인접 쌍\n가능도 기준은 WordPiece." },
  { kind: "mc", id: "mlf-q4-tk-2", concept: "tokenization", q: "{low: 5, lower: 2, newest: 6, widest: 3}에 BPE를 적용할 때 첫 번째 병합은?", options: ["(e, s) → es", "(l, o) → lo", "(w, e) → we", "(s, t) → st"], answer: 0, explain: "== 정답: (e, s) — newest 6 + widest 3 = 9회로 최다" },
  { kind: "mc", id: "mlf-q4-tk-3", concept: "tokenization", q: "위 예의 병합 규칙으로 학습에 없던 단어 'lowest'를 토큰화한 결과는?", options: ["[low, est]", "[l, o, w, e, s, t]", "[lowest]", "[lo, west]"], answer: 0, explain: "== 정답: [low, est]" },
  { kind: "mc", id: "mlf-q4-tk-4", concept: "tokenization", q: "단어 단위 토큰화의 문제가 아닌 것은?", options: ["나열이 너무 길어진다", "어휘가 지나치게 커진다", "미등록어(OOV)를 표현할 수 없다", "학습 때 못 본 새 단어 문제"], answer: 0, explain: "== 정답: 나열이 길어짐 → 글자 단위의 문제" },
  { kind: "short", id: "mlf-q4-tk-5", concept: "tokenization", q: "학습 때 보지 못한 새 단어를 표현할 수 없는 문제를 영어 약자로?", answers: ["OOV", "oov"], explain: "== 정답: OOV (out-of-vocabulary, 미등록어)" },

  // tokenizer-variants
  { kind: "mc", id: "mlf-q4-tv-1", concept: "tokenizer-variants", q: "공백까지 하나의 기호로 취급해 언어에 무관하게 원문에서 바로 토큰화를 학습하는 방법은?", options: ["SentencePiece", "BPE", "WordPiece", "n-그램"], answer: 0, explain: "== 정답: SentencePiece" },
  { kind: "mc", id: "mlf-q4-tv-2", concept: "tokenizer-variants", q: "WordPiece의 병합 점수 Score(t₁, t₂)는?", options: ["Count(t₁t₂) / (Count(t₁) × Count(t₂))", "Count(t₁t₂)", "Count(t₁) + Count(t₂)", "Count(t₁) × Count(t₂)"], answer: 0, explain: "== 정답: 쌍빈도 / 각 빈도의 곱" },
  { kind: "mc", id: "mlf-q4-tv-3", concept: "tokenizer-variants", q: "Count(the)=1000, Count(apple)=100, Count(the apple)=50, Count(un)=25, Count(happy)=25, Count(unhappy)=20일 때 WordPiece가 우선 병합하는 쌍은?", options: ["un + happy (점수 0.032)", "the + apple (점수 0.0005)", "둘의 점수가 같다", "병합하지 않는다"], answer: 0, explain: "== 정답: unhappy\n20 / 625 = 0.032 > 50 / 100,000 = 0.0005" },
  { kind: "mc", id: "mlf-q4-tv-4", concept: "tokenizer-variants", q: "큰 후보 어휘를 먼저 만들고 불필요한 토큰을 반복적으로 제거하는 방식은?", options: ["Unigram", "BPE", "WordPiece", "글자 단위"], answer: 0, explain: "== 정답: Unigram" },
  { kind: "mc", id: "mlf-q4-tv-5", concept: "tokenizer-variants", q: "한국어가 영어보다 토큰을 많이 쓰는 이유가 아닌 것은?", options: ["한국어 문장에는 공백이 전혀 없어서", "말뭉치에서 한국어 비중이 작아서", "교착어 특성(어간 + 조사·어미)", "어절 자체가 영어 단어보다 길어서"], answer: 0, explain: "== 정답: 공백이 없다 ✗" },
  { kind: "ox", id: "mlf-q4-tv-6", concept: "tokenizer-variants", q: "토크나이저는 사전학습 전에 고정되는 부품이라 그 선택이 운영 비용에 지속적으로 영향을 준다.", answer: true, explain: "== 정답: O" },

  // embedding-softmax
  { kind: "mc", id: "mlf-q4-es-1", concept: "embedding-softmax", q: "어휘 크기 V, 임베딩 차원 d일 때 임베딩 행렬의 크기는?", options: ["V × d", "d × d", "V × V", "1 × d"], answer: 0, explain: "== 정답: V × d (각 행 = 한 토큰)" },
  { kind: "mc", id: "mlf-q4-es-2", concept: "embedding-softmax", q: "로짓 (2, 1, 0)에 소프트맥스를 적용한 결과에 가장 가까운 것은?", options: ["(0.67, 0.24, 0.09)", "(1, 0, 0)", "(0.33, 0.33, 0.33)", "(0.5, 0.3, 0.2)"], answer: 0, explain: "== 정답: 약 (0.67, 0.24, 0.09)" },
  { kind: "mc", id: "mlf-q4-es-3", concept: "embedding-softmax", q: "입력 임베딩 행렬과 출력 로짓 행렬을 하나로 공유하는 기법은?", options: ["가중치 공유(weight tying)", "LoRA", "드롭아웃", "RoPE"], answer: 0, explain: "== 정답: weight tying — 파라미터 절감 + 안정화" },
  { kind: "ox", id: "mlf-q4-es-4", concept: "embedding-softmax", q: "모든 로짓에 같은 수를 더하면 소프트맥스 분포가 바뀐다.", answer: false, explain: "== 정답: X\n분포는 불변 — 그래서 최댓값을 먼저 빼서 오버플로를 막는다." },
  { kind: "mc", id: "mlf-q4-es-5", concept: "embedding-softmax", q: "로짓이 1 차이 날 때 두 토큰의 확률 비율은 약 몇 배인가?", options: ["약 2.7배 (e)", "2배", "10배", "1배"], answer: 0, explain: "== 정답: e ≈ 2.7배 — 확률 비율 = exp(z_i − z_j)" },

  // ce-perplexity
  { kind: "mc", id: "mlf-q4-cp-1", concept: "ce-perplexity", q: "퍼플렉시티의 정의는?", options: ["교차 엔트로피 손실에 지수를 취한 값", "교차 엔트로피에 로그를 취한 값", "정답 확률의 합", "토큰 수"], answer: 0, explain: "== 정답: exp(L)" },
  { kind: "ox", id: "mlf-q4-cp-2", concept: "ce-perplexity", q: "교차 엔트로피 손실을 최소화하는 것은 최대 가능도 추정(MLE)과 같다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q4-cp-3", concept: "ce-perplexity", q: "퍼플렉시티가 높을수록 더 좋은 언어 모델이다.", answer: false, explain: "== 정답: X\n낮을수록 좋다." },
  { kind: "mc", id: "mlf-q4-cp-4", concept: "ce-perplexity", q: "손실을 밑이 2인 로그로 계산했을 때의 해석은?", options: ["토큰당 비트 수(bits-per-token)", "토큰당 바이트 수", "어휘 크기", "정확도"], answer: 0, explain: "== 정답: bits-per-token" },

  // causal-masked-lm
  { kind: "mc", id: "mlf-q4-cm-1", concept: "causal-masked-lm", q: "'한국의 가을 [MASK]은 맑다.'처럼 좌우 문맥으로 가려진 토큰을 복원하는 학습은?", options: ["마스킹 언어 모델링", "인과적 언어 모델링", "지시 튜닝", "강화학습"], answer: 0, explain: "== 정답: Masked LM (BERT)" },
  { kind: "mc", id: "mlf-q4-cm-2", concept: "causal-masked-lm", q: "인과적 언어 모델링이 다음 토큰 예측에 쓰는 정보는?", options: ["현재 위치보다 앞에 있는 토큰들만", "좌우 문맥 전체", "뒤에 오는 토큰만", "정답 문장 전체"], answer: 0, explain: "== 정답: 앞 토큰들만" },
  { kind: "ox", id: "mlf-q4-cm-3", concept: "causal-masked-lm", q: "마스킹 언어 모델의 손실은 마스킹된 위치들에 대해서만 계산한다.", answer: true, explain: "== 정답: O — −Σ_{t∈M} log P(w_t | w\\M)" },

  // rl-basics
  { kind: "mc", id: "mlf-q4-rl-1", concept: "rl-basics", q: "LLM의 강화학습에서 '정책'에 해당하는 것은?", options: ["주어진 컨텍스트에서 다음 토큰 분포", "현재 컨텍스트", "누적 보상의 기대값", "보상 모델"], answer: 0, explain: "== 정답: 다음 토큰 분포\n상태 = 컨텍스트, 가치함수 = 누적 보상의 기대값" },
  { kind: "mc", id: "mlf-q4-rl-2", concept: "rl-basics", q: "MDP ⟨S, A, P, R, γ⟩에서 γ의 의미는?", options: ["미래 보상의 중요도를 조절하는 할인율", "상태 전이 확률", "보상함수", "행동 집합"], answer: 0, explain: "== 정답: 할인율 (0 ≤ γ < 1)" },
  { kind: "mc", id: "mlf-q4-rl-3", concept: "rl-basics", q: "마르코프 성질에 대한 설명으로 옳은 것은?", options: ["다음 상태와 보상은 현재 상태와 행동에만 의존한다", "모든 과거 상태에 의존한다", "보상은 항상 0이다", "행동은 무작위다"], answer: 0, explain: "== 정답: 현재 상태·행동에만 의존" },
  { kind: "ox", id: "mlf-q4-rl-4", concept: "rl-basics", q: "강화학습의 에이전트는 즉각적인 보상 하나만 최대화하도록 학습한다.", answer: false, explain: "== 정답: X\n누적 보상을 최대화하는 정책을 학습한다." },

  // sft-reward
  { kind: "mc", id: "mlf-q4-sr-1", concept: "sft-reward", q: "SFT(지시 튜닝)에 쓰는 데이터는?", options: ["사람이 작성한 지시와 모범 응답의 쌍", "선호 응답과 비선호 응답의 쌍", "레이블 없는 대규모 텍스트", "응답의 바람직 여부만"], answer: 0, explain: "== 정답: 지시 + 모범 응답" },
  { kind: "mc", id: "mlf-q4-sr-2", concept: "sft-reward", q: "보상 모델 손실 −log σ(r(x, y_w) − r(x, y_l))이 학습하는 것은?", options: ["선호 응답의 점수가 비선호 응답보다 높아지도록", "두 응답의 점수를 같게", "응답의 길이를 늘리도록", "다음 토큰을 맞히도록"], answer: 0, explain: "== 정답: r(y_w) > r(y_l)" },
  { kind: "ox", id: "mlf-q4-sr-3", concept: "sft-reward", q: "보상 모델은 각 응답의 품질을 하나의 실수 값으로 평가한다.", answer: true, explain: "== 정답: O" },

  // alignment-methods
  { kind: "mc", id: "mlf-q4-am-1", concept: "alignment-methods", q: "보상 모델 없이 선호 답변의 확률이 높아지도록 직접 학습하는 방법은?", options: ["DPO", "RLHF", "RLAIF", "PPO"], answer: 0, explain: "== 정답: DPO" },
  { kind: "mc", id: "mlf-q4-am-2", concept: "alignment-methods", q: "답변이 바람직한지 아닌지 여부만 있으면 되어 데이터 확보가 쉬운 방법은?", options: ["KTO", "DPO", "RLHF", "SFT"], answer: 0, explain: "== 정답: KTO" },
  { kind: "mc", id: "mlf-q4-am-3", concept: "alignment-methods", q: "사람 대신 다른 LLM이 피드백을 제공하는 강화학습 방법은?", options: ["RLAIF", "RLHF", "DPO", "LoRA"], answer: 0, explain: "== 정답: RLAIF" },
  { kind: "mc", id: "mlf-q4-am-4", concept: "alignment-methods", q: "정렬 학습으로 모델의 성능이 오히려 저하되는 현상은?", options: ["alignment tax", "창발적 능력", "환각", "데이터 희소성"], answer: 0, explain: "== 정답: alignment tax" },
  { kind: "mc", id: "mlf-q4-am-5", concept: "alignment-methods", q: "RLHF의 PPO 단계에서 KL 벌점을 주기 위해 쓰는 모델은?", options: ["참조 모델(SFT가 끝난 기준 정책)", "보상 모델", "가치 모델", "토크나이저"], answer: 0, explain: "== 정답: 참조 모델 π_ref" },
  { kind: "ox", id: "mlf-q4-am-6", concept: "alignment-methods", q: "RLHF는 인간 피드백으로 보상 모델을 학습한 뒤 PPO로 정책을 최적화한다.", answer: true, explain: "== 정답: O" },

  // peft-lora
  { kind: "mc", id: "mlf-q4-pf-1", concept: "peft-lora", q: "LoRA의 식으로 옳은 것은?", options: ["h = W₀x + BAx (W₀ 고정, 저랭크 B, A만 학습)", "h = (W₀ + I)x", "h = W₀x만 학습", "h = BAx만 사용"], answer: 0, explain: "== 정답: W₀ + ΔW = W₀ + BA" },
  { kind: "mc", id: "mlf-q4-pf-2", concept: "peft-lora", q: "멀티헤드 어텐션 블록과 FFN 블록 다음에 병목 구조의 층을 추가하는 PEFT 방법은?", options: ["Adapter Tuning", "Prefix Tuning", "LoRA", "MoRA"], answer: 0, explain: "== 정답: Adapter Tuning" },
  { kind: "mc", id: "mlf-q4-pf-3", concept: "peft-lora", q: "LLM은 고정하고 입력 앞에 학습 가능한 파라미터를 추가하는 방법은?", options: ["Prefix Tuning", "Adapter Tuning", "LoRA", "전체 미세조정"], answer: 0, explain: "== 정답: Prefix Tuning" },
  { kind: "ox", id: "mlf-q4-pf-4", concept: "peft-lora", q: "PEFT는 사전학습 모델의 전체 파라미터를 모두 조정하는 방법이다.", answer: false, explain: "== 정답: X\n적은 수의 파라미터만 갱신하거나 추가한다. 전체 조정은 전형적 미세학습." },
  { kind: "mc", id: "mlf-q4-pf-5", concept: "peft-lora", q: "MoRA의 구조는?", options: ["차원 축소 → 학습 대상 정방행렬 → 차원 복원", "저랭크 행렬 두 개의 곱", "입력 앞 프리픽스", "블록 뒤 어댑터"], answer: 0, explain: "== 정답: 축소 → 정방행렬 → 복원" },

  // llm-decoding
  { kind: "mc", id: "mlf-q4-dc-1", concept: "llm-decoding", q: "출력 확률의 누적 합이 p 이내인 후보 중에서 선택하는 디코딩은?", options: ["top-p(Nucleus) 샘플링", "top-k 샘플링", "그리디 탐색", "빔 탐색"], answer: 0, explain: "== 정답: top-p" },
  { kind: "mc", id: "mlf-q4-dc-2", concept: "llm-decoding", q: "온도(temperature)를 높이면?", options: ["더 무작위적이고 창의적인 답변", "더 확신 있고 일관된 답변", "항상 같은 답변", "답변 길이가 0"], answer: 0, explain: "== 정답: 다양·창의적\n낮추면 일관적." },
  { kind: "ox", id: "mlf-q4-dc-3", concept: "llm-decoding", q: "top-k 샘플링은 확률이 가장 높은 k개 후보만 고려해 그 분포에 따라 선택한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q4-dc-4", concept: "llm-decoding", q: "top-k의 단점을 top-p가 보완하는 점은?", options: ["분포 모양(평평/뾰족)에 따라 후보 수가 달라진다", "항상 후보를 1개만 고른다", "온도를 없앤다", "계산이 필요 없다"], answer: 0, explain: "== 정답: 분포에 맞춰 후보 수 조절" },
  { kind: "ox", id: "mlf-q4-dc-5", concept: "llm-decoding", q: "그리디 탐색은 확률 분포에 따라 토큰을 무작위로 뽑는다.", answer: false, explain: "== 정답: X\n그리디는 확률이 가장 큰 토큰을 고른다. 무작위 추출은 샘플링." },
];
