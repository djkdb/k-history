import type { Concept } from "@/lib/types";

/* ML-12 Large Language Model */
export const CONCEPTS_4: Concept[] = [
  {
    id: "lm-llm",
    chapter: "llm",
    title: "언어 모델과 거대 언어 모델",
    en: "Language Model, LLM, Emergent Ability",
    importance: "must",
    summary:
      "**언어모델**은 이전 토큰들에 대해 **다음 토큰의 발생 확률분포**를 계산하고 그 분포로부터 다음 토큰을 생성하는 모델로, **생성형 AI의 기반**이다. **LLM**은 **수십억~수천억 개의 매개변수**를 가지며 인터넷 규모의 **말뭉치**로 학습된 언어모델이다.",
    points: [
      "**매개변수(parameter)**: 학습으로 값이 조정되는 신경망 내부 수치(가중치) / **말뭉치(corpus)**: 학습에 쓰는 대량의 텍스트 집합",
      "**창발적 능력(emergent ability)**: 모델 크기와 데이터 양이 늘면서 작은 모델에서는 뚜렷하지 않던 능력이 새롭게 관찰되는 현상",
      "한계·과제: 편향, 사실성, 이해의 한계 / AI 윤리, 안전성",
      "**파운데이션 모델**: 방대한 데이터로 미리 학습되어 다양한 하위 과업의 **공통 기반**이 되는 범용 모델 — 기존엔 과업마다 별도 모델, LLM은 하나의 사전학습 모델을 다양한 과업에 **적응(adaptation)**",
      "개발 자원: 수조~수십조 토큰의 데이터, 수천~수만 장 GPU를 몇 달, 전력·냉각, 수백 명 인력 (예: Llama 3 최대 모델 H100 약 1만 6천 장, 54일 사전학습 중 400회 이상 중단 → 자동 복구·검사점 복귀) → 처음부터 만드는 조직은 소수",
    ],
    exam: "언어모델의 정의, 창발적 능력, 파운데이션 모델.",
  },
  {
    id: "llm-stages",
    chapter: "llm",
    title: "LLM의 학습 단계 — 사전학습과 정렬",
    en: "Pre-training, Alignment, Instruction Tuning, Preference Alignment",
    importance: "must",
    summary:
      "1단계 **사전학습(pre-training)**: **레이블 없는** 대규모 텍스트에서 **다음 토큰 예측**을 반복해 문법적 규칙성, 사실 지식, 추론 패턴 등 일반적 언어 능력을 습득한다. 2단계 **정렬(alignment)**: 응답이 **사람의 의도·선호**에 맞도록 행동 특성을 조정한다.",
    points: [
      "정렬 방법 ① **지시 튜닝(instruction tuning) = SFT**: 사람이 작성한 질문과 **모범 응답**으로 지시를 따르도록 학습",
      "정렬 방법 ② **선호 정렬(preference alignment)**: 여러 응답에 대한 **사람의 선호 정보**로 더 바람직한 응답 — **RLHF, DPO** 등",
      "사전학습 데이터 전처리: 데이터 수집 → **필터링** → **중복성 제거** → **프라이버시 처리** → 토큰화 → 학습 데이터(정수 인코딩)",
    ],
    flow: ["데이터 수집", "필터링", "중복성 제거", "프라이버시 처리", "토큰화", "학습 데이터 (정수 인코딩)"],
  },
  {
    id: "lm-history",
    chapter: "llm",
    title: "언어 모델의 발전 — n-그램에서 트랜스포머까지",
    en: "Statistical LM, n-gram, Neural LM, Word Embedding",
    importance: "must",
    summary:
      "**통계적 언어모델**은 말뭉치에서 단어들이 함께 나타난 **빈도**를 세어 확률을 추정한다. **n-그램**은 바로 앞의 **n−1개 단어**만으로 다음 단어 확률을 추정한다.",
    points: [
      "통계적 LM의 한계: 멀리 떨어진 단어 관계를 포착 못 함(창 밖 문맥 무시), 학습 말뭉치에 없는 나열의 확률을 0으로 취급하는 **데이터 희소성**",
      "**신경망 언어모델**: **단어 임베딩** — 의미가 반영된 연속 실수 벡터, 비슷한 단어가 가까이 → 보지 못한 표현도 일반화 → **데이터 희소성 완화**",
      "**RNN**: 내부 상태로 문맥을 축적하지만 **순차 처리만 가능**(병렬화 어려움), **장거리 의존** 약화",
      "**트랜스포머**: 셀프 어텐션으로 모든 단어가 서로를 직접 참조 → **거리에 무관**하게 의존 관계 포착, 순차 제약이 작아 **대규모 병렬 학습**",
    ],
  },
  {
    id: "autoregressive",
    chapter: "llm",
    title: "자기회귀 분해와 다음 토큰 예측",
    en: "Chain Rule, Autoregressive Generation",
    importance: "must",
    summary:
      "언어모델의 목표는 결합확률 P(w₁, …, w_T)의 추정이다. **확률의 연쇄법칙**으로 **P(w₁…w_T) = Π_t p(w_t | w₁, …, w_{t−1})** 처럼 조건부 확률의 곱으로 **정확히** 분해된다. **자기회귀** 방식은 앞선 토큰들로부터 다음 토큰을 예측하며 GPT 계열이 따른다.",
    points: [
      "생성: 각 위치에서 다음 토큰 분포 계산 → 토큰 하나 선택 → 입력에 이어 붙임 → 문장이 끝날 때까지 반복",
      "학습: 조건부 확률 p(w_t | w₁…w_{t−1})을 잘 근사하는 함수를 신경망으로 학습",
    ],
  },
  {
    id: "tokenization",
    chapter: "llm",
    title: "토큰화 — 단어·글자·부분단어, BPE",
    en: "Vocabulary, OOV, Subword, Byte Pair Encoding",
    importance: "must",
    summary:
      "**토큰화**는 텍스트를 정해진 단위로 잘라 **정수 번호**로 바꾸는 것이다(신경망은 문자열을 직접 처리 못 함). **어휘(vocabulary)**는 사용할 수 있는 토큰 전체의 집합이다.",
    points: [
      "**단어 단위**: 어휘가 지나치게 커짐, **미등록어(OOV)** — 학습 때 못 본 새 단어 표현 불가",
      "**글자 단위**: 나열이 너무 길어져 비효율",
      "**부분단어(subword)**: 두 방식의 절충 — 자주 등장하는 문자열 조각을 하나의 토큰으로 — **BPE · WordPiece · SentencePiece**",
      "**BPE**: 처음엔 글자 단위 → **가장 빈번하게 인접한 두 기호 쌍**을 반복적으로 병합 → 흔한 단어는 한 토큰, 드문 단어는 조각들의 결합 → **OOV 완화**",
      "BPE 예: {low: 5, lower: 2, newest: 6, widest: 3} → 병합1 (e, s) 9회 → 병합2 (es, t) 9회 → 병합3 (l, o) 7회 → 병합4 (lo, w) 7회 → [low] [low, e, r] [n, e, w, est] [w, i, d, est]",
      "적용: 새 단어를 글자로 분해 후 **병합 규칙을 같은 순서로** 적용 — 학습에 없던 lowest → **[low, est]**",
    ],
    exam: "BPE 병합 과정 따라가기, 새 단어의 토큰화 결과.",
  },
  {
    id: "tokenizer-variants",
    chapter: "llm",
    title: "WordPiece · Unigram · SentencePiece, 한국어 토큰",
    en: "WordPiece, Unigram, SentencePiece, Korean Tokens",
    importance: "high",
    summary:
      "**WordPiece**는 BPE와 비슷하게 병합하되, 단순 빈도가 아니라 **병합이 말뭉치의 가능도(likelihood)를 얼마나 높이는가**로 병합 대상을 고른다. **Unigram**은 큰 후보 어휘를 먼저 만든 뒤 문장을 가장 높은 확률로 설명하는 조합을 찾고 **불필요한 토큰을 반복 제거**한다. **SentencePiece**는 **공백까지 하나의 기호**로 취급해 언어에 무관하게 원문에서 바로 토큰화를 학습한다.",
    points: [
      "WordPiece 예: Count(the)=1000, apple=100, 'the apple'=50 / un=25, happy=25, unhappy=20 → Score(t₁, t₂) = Count(t₁t₂) / (Count(t₁) × Count(t₂)) → the apple = 50 / 100,000 = **0.0005**, unhappy = 20 / 625 = **0.032** → 빈도는 작아도 unhappy를 **우선 병합**",
      "WordPiece(BERT)는 이어 붙는 부분 단어에 **##** 표시: 'playing' → [play] [##ing]",
      "한국어가 토큰을 많이 쓰는 이유: 말뭉치 비중이 작아 음절 이하 조각으로 남고 어휘에 없으면 **바이트 폴백**(음절당 최대 3토큰) / **교착어**(어간 + 조사·어미) / 어절이 김 → 영어보다 **2~3배** 토큰 (요금·지연 ↑, 컨텍스트 창 활용 ↓)",
      "예: 'Hello, how are you?' 6토큰 vs '안녕하세요, 잘 지내세요?' 9토큰",
      "대안: 한국어 비중을 높인 토크나이저 재학습, 형태소 인지 BPE, 어휘 확장, 한국어 특화 모델 — 토크나이저는 **사전학습 전에 고정**되는 부품",
    ],
  },
  {
    id: "embedding-softmax",
    chapter: "llm",
    title: "임베딩, 로짓과 소프트맥스, 가중치 공유",
    en: "Embedding Matrix, Logit, Softmax, Weight Tying",
    importance: "must",
    summary:
      "**임베딩**은 각 토큰을 고정 길이 실수 벡터에 대응시키며, 어휘 크기 V, 차원 d이면 임베딩 행렬은 **V × d**(각 행 = 한 토큰). 처음엔 무작위, 학습으로 조정되어 의미가 가까운 토큰끼리 가까워진다. 마지막 은닉 벡터는 어휘 전체 점수인 **로짓**이 되고, **소프트맥스** softmax(z_i) = exp(z_i) / Σ_j exp(z_j)로 확률 분포가 된다.",
    points: [
      "softmax 예: 로짓 (2, 1, 0) → 약 **(0.67, 0.24, 0.09)** — 큰 점수가 큰 확률, 나머지도 0은 아님",
      "**미분 가능한 최댓값 선택**: argmax와 달리 모든 로짓에 매끄러운 기울기 → 출력층·어텐션·MoE 라우터에 쓰임",
      "확률 비율 = exp(z_i − z_j): 로짓 1점 차이 = 확률 e ≈ 2.7배 / 모든 로짓에 같은 수를 더해도 분포 불변 → 최댓값을 먼저 빼는 오버플로 안정화의 근거 / 로짓을 키우면 최댓값 쪽으로 쏠림 → 온도·√d_k 스케일링의 원리",
      "**가중치 공유(weight tying)**: 입력 임베딩 행렬과 출력 로짓 행렬이 둘 다 V × d → 하나로 공유 → **매개변수 절감 + 학습 안정화**, 입력·출력 표현의 일관성",
    ],
  },
  {
    id: "ce-perplexity",
    chapter: "llm",
    title: "교차 엔트로피 손실과 퍼플렉시티",
    en: "Cross-Entropy, MLE, Perplexity, Bits-per-Token",
    importance: "must",
    summary:
      "**교차 엔트로피 손실**은 정답 토큰에 부여한 확률의 **음의 로그값**을 문장 전체에 평균한 것이다: L = −(1/T) Σ_t log P(w_t | w₁…w_{t−1}). **손실 최소화 = 정답 확률 최대화 = 최대 가능도 추정(MLE)**. **퍼플렉시티**는 교차 엔트로피 손실에 **지수를 취한 값** exp(L)이다.",
    points: [
      "밑이 2인 로그로 계산하면 **토큰당 비트 수(bits-per-token)**: 다음 토큰 하나를 표현하는 데 평균적으로 필요한 정보량 → 압축과 예측의 연결",
      "교차 엔트로피·퍼플렉시티·bits-per-token → 서로 다른 언어모델 성능을 **공정하게 비교**",
      "퍼플렉시티가 **낮을수록** 좋은 모델",
    ],
    trap: "퍼플렉시티 = exp(교차 엔트로피). 낮을수록 좋다.",
  },
  {
    id: "causal-masked-lm",
    chapter: "llm",
    title: "인과적 언어 모델링과 마스킹 언어 모델링",
    en: "Causal LM, Masked LM",
    importance: "must",
    summary:
      "**인과적 LM**은 현재 위치보다 **앞에 있는 토큰들만** 이용해 다음 토큰을 예측한다('한국의 가을 하늘은 → ?'). 목적함수는 음의 로그가능도 L = −Σ_t log P_θ(w_t | w₁…w_{t−1}). **마스킹 LM**은 일부 토큰을 **[MASK]**로 가리고 **좌우 문맥**으로 원래 토큰을 복원한다('한국의 가을 [MASK]은 맑다.'). 손실은 마스킹된 위치 집합 M에 대해 −Σ_{t∈M} log P_θ(w_t | w\\M).",
    points: [],
    trap: "인과적 LM = GPT(앞만), 마스킹 LM = BERT(좌우).",
  },
  {
    id: "rl-basics",
    chapter: "llm",
    title: "강화학습의 기초와 LLM",
    en: "RL, Policy, MDP, Value Function",
    importance: "must",
    summary:
      "**강화학습**은 에이전트가 환경과 상호작용하며 **누적 보상을 최대화하는 정책**을 학습하는 과정이다. **정책(policy)**은 각 상태에서 취할 행동을 정해 놓은 것이고, 기본 구조는 **상태, 행동, 보상**이다. 문제는 보통 **MDP ⟨S, A, P, R, γ⟩**로 모델링한다.",
    points: [
      "MDP 구성: 상태 집합 S, 행동 집합 A, **상태 전이 확률** P(s′|s, a), 보상함수 R(s, a), **할인율 γ**(0 ≤ γ < 1, 미래 보상의 중요도)",
      "**에피소드** = 상태·행동·보상의 연속 (s₀, a₀, r₁, s₁, …, s_T)",
      "누적 보상(리턴) G_t = Σ_k γ^k r_{t+k+1} / **마르코프 성질**: 다음 상태와 보상은 **현재 상태와 행동에만** 의존",
      "**가치 함수**: 현재 상태(또는 상태-행동)가 얼마나 좋은지 수치화(누적 보상) / **정책 개선**: 더 큰 가치를 주는 행동을 선택하도록 정책 변경",
      "**LLM의 강화학습**: 에이전트 = LLM, 상태 = 현재 컨텍스트, 가치함수 = 현재 문맥이 미래에 받을 누적 보상의 기대값, **정책 = 주어진 컨텍스트에서 다음 토큰 분포**",
    ],
    exam: "MDP 요소, LLM에서 정책·상태가 무엇인지.",
  },
  {
    id: "sft-reward",
    chapter: "llm",
    title: "지시 튜닝(SFT)과 보상 모델",
    en: "Supervised Fine-Tuning, Preference Data, Reward Model",
    importance: "must",
    summary:
      "**SFT(지도 미세조정) = 지시 튜닝**은 사람이 작성한 **지시와 모범 응답의 쌍**으로 모델을 추가 학습한다 — 지시 x가 주어졌을 때 모범 응답 y가 높은 확률로 생성되도록: L_SFT = −Σ_t log π_θ(y_t | x, y_{<t}). **보상 모델**은 **선호 데이터**(선호 응답 y_w, 비선호 응답 y_l)로 각 응답의 품질을 **하나의 실수 값**으로 평가한다.",
    points: [
      "SFT 데이터 형태: { instruction, input, output } — '다음 문장을 정중한 표현으로 바꾸어라' / '내일 회의 취소해.' / '죄송하지만 내일 회의를 취소해 주실 수 있을까요?'",
      "선호 데이터: { prompt, chosen, rejected }",
      "보상 모델 손실 L_RM = −log σ(r_φ(x, y_w) − r_φ(x, y_l)) — σ는 시그모이드, 선호 응답 점수가 비선호보다 높아지도록",
    ],
  },
  {
    id: "alignment-methods",
    chapter: "llm",
    title: "정렬 학습 — RLHF · RLAIF · DPO · KTO",
    en: "Alignment Tuning, Alignment Tax, PPO",
    importance: "must",
    summary:
      "**정렬 학습**은 **환각**, 부정확한 답변, 악의적·편향적·선동적 답변을 막기 위해 **인간의 피드백**을 반영해 미세 조정하는 학습이다. 정렬 학습은 모델의 성능을 저하시키기도 하는데 이를 **alignment tax**라 한다.",
    points: [
      "피드백 수집 형태: **등급(ranking) 기반**(같은 질문의 답변들에 레이블러가 등급), **질문 기반**(피드백 문항 선택), **규칙 기반**",
      "**RLHF**: 인간 피드백으로 **보상 모델** 학습 → **PPO** 기반 정책 최적화 — 정책 모델(π_θ, 응답 생성), **참조 모델**(π_ref = SFT가 끝난 기준 정책, **KL 벌점**), 보상 모델(r_φ), 가치 모델(V)",
      "RLHF 단계: 사전학습 LM → SFT → 선호 데이터 수집 → 보상 모델 학습 → PPO 정책 최적화 → 정렬된 어시스턴트",
      "**RLAIF**: 사람 대신 **AI(다른 LLM)**가 피드백",
      "**DPO**: 선호 답변의 확률이 높아지도록 직접 학습 — **보상 모델 불필요**",
      "**KTO**: 답변이 바람직한지 아닌지 **여부만** 필요 → 단순한 피드백, 데이터 확보 용이",
    ],
    exam: "방법별 특징(보상 모델 필요 여부, 피드백 주체), alignment tax.",
    trap: "DPO는 **보상 모델이 필요 없다**. RLAIF는 피드백을 **AI가** 준다.",
  },
  {
    id: "peft-lora",
    chapter: "llm",
    title: "미세조정과 PEFT — LoRA · MoRA · Adapter · Prefix",
    en: "Parameter-Efficient Fine-Tuning",
    importance: "must",
    summary:
      "**전형적 미세학습**은 사전학습 모델의 **전체 파라미터**를 조정한다. **PEFT**는 비교적 **적은 개수의 파라미터**만 갱신하거나 추가한다 — LoRA, MoRA, Adapter Tuning, Prefix Tuning, Prompt Tuning.",
    points: [
      "**LoRA**(2021): 사전학습 가중치 W₀(d×d)는 **고정**하고, 저랭크 행렬 B, A(랭크 r)만 학습 — W₀ + ΔW = W₀ + BA, h = W₀x + BAx (A는 정규분포 초기화, B = 0으로 시작)",
      "**MoRA**(2024): 차원 축소 → 학습 대상 **정방행렬** → 차원 복원",
      "**Adapter Tuning**: 멀티헤드 어텐션 블록과 FFN 블록 다음에 **adapter layer** 추가 — **병목(bottleneck)** 구조(중간층 노드 수를 줄였다가 원래 차원으로 확대)",
      "**Prefix Tuning**: LLM은 고정하고 **입력 앞에 학습 가능한 파라미터** 추가",
    ],
    easy: "LoRA는 두꺼운 책(원래 가중치)은 그대로 두고, 얇은 포스트잇(저랭크 행렬)만 붙여서 내용을 고치는 방법이에요.",
    exam: "LoRA 식, 각 PEFT 방법의 위치(어디에 무엇을 추가하나).",
  },
  {
    id: "llm-decoding",
    chapter: "llm",
    title: "LLM의 추론 — 디코딩 방식",
    en: "Greedy, Temperature, Top-k, Top-p (Nucleus)",
    importance: "must",
    summary:
      "자기회귀 모델은 매 단계 어휘 전체의 확률 분포를 출력하고, **디코딩**은 그 분포에서 **다음 토큰을 선택**하는 일이다.",
    points: [
      "**그리디 탐색**: 확률이 가장 큰 토큰 선택",
      "**샘플링**: 확률 분포에 따라 선택",
      "**온도(temperature)**: **높으면** 더 무작위적·창의적, 다양한 답변 / **낮으면** 더 확신 있고 일관된 답변",
      "**top-k**: 확률이 가장 높은 **k개** 후보만 고려해 그 분포에 따라 선택",
      "**top-p(Nucleus)**: 출력 확률의 **누적 합이 p 이내**인 후보 중에서 선택 — 분포 모양에 따라 후보 수가 달라짐",
      "top-k의 문제: 평평한 분포에서는 k가 너무 적고(not enough), 뾰족한 분포에서는 너무 많음(too many) → top-p가 보완",
    ],
    exam: "온도 높/낮의 효과, top-k vs top-p 차이.",
    trap: "top-p는 개수가 아니라 **누적 확률** 기준. 온도가 **낮을수록** 일관적.",
  },
];
