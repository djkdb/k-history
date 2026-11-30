import type { Question } from "@/lib/types";

/* tf */
export const QUESTIONS_3: Question[] = [
  // seq2seq-limits
  { kind: "mc", id: "mlf-q3-sq-1", concept: "seq2seq-limits", q: "시퀀스 변환의 어려움이 아닌 것은?", options: ["입력과 출력의 길이가 항상 같다", "가변 길이", "순서 의미성", "장거리 의존성"], answer: 0, explain: "== 정답: 길이가 항상 같다 ✗\n길이가 서로 다르고 미리 정해지지 않는다." },
  { kind: "ox", id: "mlf-q3-sq-2", concept: "seq2seq-limits", q: "LSTM·GRU의 게이트는 RNN의 기울기 문제를 근본적으로 해결한다.", answer: false, explain: "== 정답: X\n완화하지만 근본 해결은 아니다." },
  { kind: "mc", id: "mlf-q3-sq-3", concept: "seq2seq-limits", q: "RNN에서 x₁의 정보가 h_n에 닿으려면 몇 단계를 거쳐야 하는가?", options: ["n단계", "1단계", "log n단계", "n²단계"], answer: 0, explain: "== 정답: n단계 → 먼 관계 망각" },
  { kind: "ox", id: "mlf-q3-sq-4", concept: "seq2seq-limits", q: "Seq2Seq에서는 'I'를 생성할 때와 'student'를 생성할 때 같은 문맥 벡터 c를 참조한다.", answer: true, explain: "== 정답: O — 같은 요약을 반복 참조" },

  // bahdanau-attention
  { kind: "mc", id: "mlf-q3-ba-1", concept: "bahdanau-attention", q: "Bahdanau 어텐션에서 점수 e_{t,i}를 합이 1인 가중치로 바꾸는 함수는?", options: ["softmax", "ReLU", "tanh", "sigmoid"], answer: 0, explain: "== 정답: softmax" },
  { kind: "mc", id: "mlf-q3-ba-2", concept: "bahdanau-attention", q: "Bahdanau 어텐션의 문맥 벡터 c_t의 계산식은?", options: ["c_t = Σ_i α_{t,i} h_i", "c_t = h_n", "c_t = s_{t−1}", "c_t = Σ_i h_i / n"], answer: 0, explain: "== 정답: 인코더 상태의 가중합" },
  { kind: "ox", id: "mlf-q3-ba-3", concept: "bahdanau-attention", q: "어텐션은 디코더가 매 시점 인코더의 모든 상태를 다시 보게 하여 고정 벡터 병목을 해소한다.", answer: true, explain: "== 정답: O" },

  // attention-qkv
  { kind: "mc", id: "mlf-q3-qk-1", concept: "attention-qkv", q: "어텐션에서 '관련도 가중치에 따라 가중합되는, 실제로 참조되는 내용'은?", options: ["값(V)", "질의(Q)", "키(K)", "마스크"], answer: 0, explain: "== 정답: V\nQ: 무엇을 찾나, K: 색인" },
  { kind: "mc", id: "mlf-q3-qk-2", concept: "attention-qkv", q: "소프트 어텐션이 딕셔너리 조회(하드)와 달리 학습 가능한 이유는?", options: ["softmax 가중합이라 전 과정이 미분 가능해서", "키가 정확히 일치하는 값 하나만 반환해서", "순환 구조를 써서", "가중치가 없어서"], answer: 0, explain: "== 정답: 미분 가능 → 무엇을 볼지를 역전파로 학습" },
  { kind: "mc", id: "mlf-q3-qk-3", concept: "attention-qkv", q: "원 논문 트랜스포머의 헤드당 d_k는? (d_model = 512)", options: ["64", "512", "8", "2048"], answer: 0, explain: "== 정답: 64 = 512 / 8" },
  { kind: "ox", id: "mlf-q3-qk-4", concept: "attention-qkv", q: "Q, K, V는 같은 입력 X에 서로 다른 학습 행렬 W_Q, W_K, W_V를 곱해 만든다.", answer: true, explain: "== 정답: O (셀프 어텐션)" },

  // scaled-dot-product
  { kind: "mc", id: "mlf-q3-sd-1", concept: "scaled-dot-product", q: "스케일드 내적 어텐션의 식은?", options: ["softmax(QKᵀ / √d_k) V", "softmax(QKᵀ) / d_k", "softmax(QV / √d_k) K", "QKᵀV"], answer: 0, explain: "== 정답: softmax(QKᵀ/√d_k)V" },
  { kind: "mc", id: "mlf-q3-sd-2", concept: "scaled-dot-product", q: "√d_k로 나누지 않으면 생기는 문제는?", options: ["softmax가 한쪽으로 치우쳐 기울기가 0에 가까워지고 학습이 정체", "출력 크기가 달라짐", "병렬 처리가 불가능해짐", "위치 정보가 사라짐"], answer: 0, explain: "== 정답: softmax 포화 → 기울기 소실" },
  { kind: "short", id: "mlf-q3-sd-3", concept: "scaled-dot-product", q: "q₁ = (1, 0), k₂ = (0, 1)일 때 q₁ · k₂는? (숫자만)", answers: ["0"], explain: "== 정답: 0" },
  { kind: "mc", id: "mlf-q3-sd-4", concept: "scaled-dot-product", q: "가중치 (0.670, 0.330), v₁ = (1, 2), v₂ = (3, 0)일 때 어텐션 출력은?", options: ["(1.66, 1.34)", "(2, 1)", "(1, 2)", "(3, 0)"], answer: 0, explain: "== 정답: (1.66, 1.34)\n0.670·(1,2) + 0.330·(3,0) = (0.67 + 0.99, 1.34)" },

  // self-attention
  { kind: "mc", id: "mlf-q3-sa-1", concept: "self-attention", q: "셀프 어텐션의 계산량·메모리가 길이 n에 대해 증가하는 정도는?", options: ["n²에 비례", "n에 비례", "log n에 비례", "일정"], answer: 0, explain: "== 정답: O(n²)" },
  { kind: "ox", id: "mlf-q3-sa-2", concept: "self-attention", q: "'Attention Is All You Need'의 핵심 기여는 어텐션을 처음 발명한 것이다.", answer: false, explain: "== 정답: X\n순환 없이 어텐션만으로 구성한 것이 기여다(어텐션은 Bahdanau 2014)." },
  { kind: "ox", id: "mlf-q3-sa-3", concept: "self-attention", q: "셀프 어텐션은 멀리 떨어진 토큰 사이의 정보도 한 번의 연산으로 직접 연결한다.", answer: true, explain: "== 정답: O" },

  // multi-head
  { kind: "mc", id: "mlf-q3-mh-1", concept: "multi-head", q: "멀티헤드 어텐션을 쓰는 이유는?", options: ["하나의 어텐션은 여러 관계를 한 가지로 평균내는 경향이 있어, 여러 부분공간에서 다른 관계를 포착하려고", "계산량을 h배로 늘리려고", "위치 정보를 주입하려고", "미래 토큰을 가리려고"], answer: 0, explain: "== 정답: 서로 다른 부분공간에서 다른 관계 포착" },
  { kind: "ox", id: "mlf-q3-mh-2", concept: "multi-head", q: "64차원 헤드 8개의 계산량은 512차원 헤드 1개와 거의 같다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q3-mh-3", concept: "multi-head", q: "멀티헤드 어텐션에서 헤드별 결과를 합치는 방법은?", options: ["이어 붙인(Concat) 뒤 W_O로 선형 변환", "평균만 낸다", "가장 큰 헤드만 쓴다", "곱한다"], answer: 0, explain: "== 정답: Concat → W_O" },
  { kind: "short", id: "mlf-q3-mh-4", concept: "multi-head", q: "d_model = 768, h = 12일 때 헤드당 차원 d_k는? (숫자만)", answers: ["64"], explain: "== 정답: 64 = 768 / 12" },

  // cross-attention
  { kind: "mc", id: "mlf-q3-ca-1", concept: "cross-attention", q: "교차 어텐션에서 출력 길이 m, 입력 길이 n일 때 가중치 행렬 크기는?", options: ["m × n", "n × n", "m × m", "d × d"], answer: 0, explain: "== 정답: m × n (셀프는 n × n)" },
  { kind: "ox", id: "mlf-q3-ca-2", concept: "cross-attention", q: "셀프 어텐션과 교차 어텐션은 수식 자체가 서로 다르다.", answer: false, explain: "== 정답: X\n수식은 동일하고 Q, K, V를 어디서 가져오느냐만 다르다." },
  { kind: "mc", id: "mlf-q3-ca-3", concept: "cross-attention", q: "영상의 텍스트 캡션 생성에서 교차 어텐션의 키·값은?", options: ["영상 특징(패치)", "텍스트 토큰", "위치 인코딩", "정답 캡션"], answer: 0, explain: "== 정답: 영상 특징 (질의는 텍스트 토큰)" },

  // transformer-block
  { kind: "mc", id: "mlf-q3-tb-1", concept: "transformer-block", q: "트랜스포머 블록에서 각 토큰이 받아 온 정보를 독립적으로 가공하는 부분층은?", options: ["위치별 피드포워드 신경망(FFN)", "멀티헤드 셀프 어텐션", "위치 인코딩", "소프트맥스 출력층"], answer: 0, explain: "== 정답: FFN\nMHSA는 토큰 사이 정보 교환." },
  { kind: "mc", id: "mlf-q3-tb-2", concept: "transformer-block", q: "최근 대규모 언어 모델의 FFN에서 많이 쓰는 게이트형 활성화 함수는?", options: ["SwiGLU", "ReLU", "sigmoid", "step"], answer: 0, explain: "== 정답: SwiGLU (ReLU → GELU → SwiGLU)" },
  { kind: "mc", id: "mlf-q3-tb-3", concept: "transformer-block", q: "RMSNorm에 대한 설명으로 옳은 것은?", options: ["평균 빼기와 β를 생략한 LayerNorm으로 계산이 줄고 성능은 비슷하다", "배치 단위 정규화다", "잔차 연결을 없앤다", "어텐션 점수를 정규화한다"], answer: 0, explain: "== 정답: 평균 빼기·β 생략 LayerNorm" },
  { kind: "ox", id: "mlf-q3-tb-4", concept: "transformer-block", q: "트랜스포머 파라미터의 상당 부분은 FFN에 포함되어 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q3-tb-5", concept: "transformer-block", q: "Post-LN은 층이 깊어져도 워밍업 없이 안정적으로 학습된다.", answer: false, explain: "== 정답: X\n그것은 Pre-LN. Post-LN은 워밍업이 필수이고 깊어지면 불안정하다." },

  // positional-encoding
  { kind: "mc", id: "mlf-q3-pe-1", concept: "positional-encoding", q: "위치 인코딩이 필요한 이유는?", options: ["셀프 어텐션 자체는 토큰의 순서를 구분하지 못해서", "계산량을 줄이려고", "어휘 크기를 줄이려고", "미래 토큰을 가리려고"], answer: 0, explain: "== 정답: 어텐션은 순서를 모름" },
  { kind: "mc", id: "mlf-q3-pe-2", concept: "positional-encoding", q: "RoPE의 특징으로 옳은 것은?", options: ["Q, K를 위치에 따라 회전시켜 내적이 상대 거리에만 의존", "임베딩에 학습형 벡터를 더함", "입력 층에서 한 번만 덧셈", "절대 위치만 표현"], answer: 0, explain: "== 정답: 회전 → 상대 위치, 매 어텐션 층" },
  { kind: "mc", id: "mlf-q3-pe-3", concept: "positional-encoding", q: "BERT와 GPT 초기 모델이 쓴 위치 정보 방식은?", options: ["학습형 위치 임베딩", "RoPE", "사인/코사인", "위치 정보 없음"], answer: 0, explain: "== 정답: 학습형 위치 임베딩" },
  { kind: "ox", id: "mlf-q3-pe-4", concept: "positional-encoding", q: "공개 LLM의 다수는 RoPE를 사용한다.", answer: true, explain: "== 정답: O — 문맥 확장 시 Position Interpolation, YaRN" },

  // attention-cost
  { kind: "mc", id: "mlf-q3-ac-1", concept: "attention-cost", q: "길이 n이 충분히 클 때 트랜스포머 계산량을 지배하는 것은?", options: ["셀프 어텐션 O(n²d)", "FFN O(nd²)", "임베딩", "소프트맥스 출력층"], answer: 0, explain: "== 정답: 어텐션\nn < d이면 FFN이 지배적." },
  { kind: "mc", id: "mlf-q3-ac-2", concept: "attention-cost", q: "실무에서 긴 문맥 학습 시 먼저 부딪히는 한계와 이를 겨냥한 기법은?", options: ["n×n 어텐션 행렬 저장 메모리 — FlashAttention", "어휘 크기 — BPE", "위치 정보 — RoPE", "기울기 폭발 — LSTM"], answer: 0, explain: "== 정답: 메모리 병목 — FlashAttention" },

  // transformer-types
  { kind: "mc", id: "mlf-q3-tt-1", concept: "transformer-types", q: "번역·요약처럼 입력과 출력이 구분되는 변환 과제에 적합한 구조와 대표 모델은?", options: ["인코더-디코더형 — T5, BART", "인코더형 — BERT", "디코더형 — GPT", "CNN — ResNet"], answer: 0, explain: "== 정답: 인코더-디코더형" },
  { kind: "mc", id: "mlf-q3-tt-2", concept: "transformer-types", q: "디코더형 트랜스포머의 사전학습 목표는?", options: ["다음 토큰 예측", "마스크 토큰 복원", "스팬 복원", "영상 분류"], answer: 0, explain: "== 정답: 다음 토큰 예측" },
  { kind: "mc", id: "mlf-q3-tt-3", concept: "transformer-types", q: "인과적 마스크의 동작은?", options: ["미래 위치의 어텐션 점수에 −∞를 더해 softmax 후 가중치를 0으로", "입력 일부를 [MASK]로 가림", "패딩 위치를 1로", "모든 위치를 똑같이 봄"], answer: 0, explain: "== 정답: 미래 위치에 −∞" },
  { kind: "mc", id: "mlf-q3-tt-4", concept: "transformer-types", q: "GPT-3가 보인, 프롬프트 속 예시 몇 개로 새 과제를 푸는 능력은?", options: ["문맥 내 학습(in-context learning)", "미세조정", "RLHF", "마스크 언어 모델링"], answer: 0, explain: "== 정답: 문맥 내 학습" },
  { kind: "ox", id: "mlf-q3-tt-5", concept: "transformer-types", q: "인코더형 트랜스포머(BERT)는 각 토큰이 앞뒤의 모든 토큰을 참조하는 양방향 어텐션을 쓴다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q3-tt-6", concept: "transformer-types", q: "InstructGPT는 지시 미세조정 없이 사전학습만으로 대화형 어시스턴트가 되었다.", answer: false, explain: "== 정답: X\n지시 미세조정 + RLHF로 대화형 어시스턴트가 되었다." },

  // vit-multimodal
  { kind: "mc", id: "mlf-q3-vt-1", concept: "vit-multimodal", q: "ViT가 영상을 처리하는 방식은?", options: ["영상을 패치로 나눠 각 패치를 토큰처럼 처리", "화소 하나를 토큰 하나로", "컨볼루션만 반복", "영상을 문장으로 변환"], answer: 0, explain: "== 정답: 패치 토큰 (예: 16×16 패치)" },
  { kind: "ox", id: "mlf-q3-vt-2", concept: "vit-multimodal", q: "ViT는 구조적 가정이 적어 작은 데이터에서도 CNN보다 항상 유리하다.", answer: false, explain: "== 정답: X\n작은 데이터에서는 불리하고 대규모 데이터에서 강력하다." },
  { kind: "mc", id: "mlf-q3-vt-3", concept: "vit-multimodal", q: "ViT에서 분류에 사용하는 특수 토큰은?", options: ["CLS 토큰", "MASK 토큰", "EOS 토큰", "PAD 토큰"], answer: 0, explain: "== 정답: CLS 토큰" },

  // tokenize-decode
  { kind: "ox", id: "mlf-q3-td-1", concept: "tokenize-decode", q: "토큰 ID 100은 토큰 ID 50보다 두 배의 의미를 가진다.", answer: false, explain: "== 정답: X\n번호의 크기 자체에는 의미가 없다." },
  { kind: "mc", id: "mlf-q3-td-2", concept: "tokenize-decode", q: "탐욕적 디코딩의 특징은?", options: ["매번 최고 확률 토큰 — 일정하지만 단조·반복 위험", "분포에 따라 무작위 추출", "온도로 다양성 조절", "모든 토큰을 동시에 생성"], answer: 0, explain: "== 정답: 최고 확률 선택, 반복 위험" },
  { kind: "mc", id: "mlf-q3-td-3", concept: "tokenize-decode", q: "같은 단어 'bank'가 문맥에 따라 '은행' 또는 '강둑'의 다른 표현을 갖게 되는 이유는?", options: ["트랜스포머가 어텐션·FFN을 반복하며 문맥에 맞는 표현을 만들어서", "토큰 ID가 달라서", "토크나이저가 의미를 판단해서", "위치 인코딩이 없어서"], answer: 0, explain: "== 정답: 문맥에 따른 표현(contextual representation)" },
];
