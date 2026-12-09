import type { Question } from "@/lib/types";

/* ML-12 Multimodal Model과 Diffusion Model — ⚠️ id 는 기록 열쇠다. 바꾸지 말 것. */
export const QUESTIONS_5: Question[] = [
  // multimodal-llm
  { kind: "mc", id: "mlf-q5-mm-1", concept: "multimodal-llm", q: "멀티모달 LLM 구조에서 이미지·오디오·비디오를 벡터로 바꾸는 부분은?", options: ["Modality Encoder", "Connector", "Generator", "Tokenizer"], answer: 0, explain: "== 정답: Modality Encoder\n인코더가 벡터를 만들고, Connector가 그 벡터를 LLM이 받을 수 있는 형식으로 바꿔요." },
  { kind: "mc", id: "mlf-q5-mm-2", concept: "multimodal-llm", q: "멀티모달 LLM에서 텍스트가 아닌 형식(이미지·오디오·비디오)을 출력할 때 쓰는 부분은?", options: ["Generator", "Modality Encoder", "Connector", "Text Encoder"], answer: 0, explain: "== 정답: Generator\nLLM 출력 뒤에 붙어 이미지·오디오·비디오를 만들어요." },
  { kind: "ox", id: "mlf-q5-mm-3", concept: "multimodal-llm", q: "모달리티(modality)는 텍스트·이미지·오디오처럼 데이터의 종류를 뜻한다.", answer: true, explain: "== 정답: O" },
  { kind: "short", id: "mlf-q5-mm-4", concept: "multimodal-llm", q: "멀티모달 LLM에서 Modality Encoder가 만든 벡터를 LLM이 받을 수 있는 형식으로 바꿔 주는 부분의 이름은?", answers: ["Connector", "connector", "커넥터"], hint: "영어 한 단어", explain: "== 정답: Connector" },

  // clip
  { kind: "mc", id: "mlf-q5-cl-1", concept: "clip", q: "CLIP에서 대응되는 (image, text) 쌍의 유사도는 크게, 대응되지 않는 쌍의 유사도는 작게 학습하는 방식은?", options: ["대조 학습(contrastive learning)", "강화 학습", "자기회귀 학습", "마스크 언어 모델링"], answer: 0, explain: "== 정답: 대조 학습" },
  { kind: "mc", id: "mlf-q5-cl-2", concept: "clip", q: "CLIP의 N×N 유사도 표(I_i · T_j)에서 값이 커지도록 학습하는 칸은?", options: ["대각선 칸 (i = j)", "첫 번째 행", "첫 번째 열", "대각선이 아닌 모든 칸"], answer: 0, explain: "== 정답: 대각선 (i = j)\n이미지 i와 그 설명 i가 짝이에요. 나머지 칸은 작아지도록 학습해요." },
  { kind: "mc", id: "mlf-q5-cl-3", concept: "clip", q: "CLIP에서 멀티모달 텍스트 임베딩과 멀티모달 이미지 임베딩을 비교하는 점수는?", options: ["코사인 유사도", "유클리드 거리의 제곱", "교차 엔트로피", "IoU"], answer: 0, explain: "== 정답: 코사인 유사도 (Cosine similarity score)" },
  { kind: "mc", id: "mlf-q5-cl-4", concept: "clip", q: "강의 그림에서 CLIP의 이미지 인코더로 쓰인 것은?", options: ["Vision Transformer(ViT-L) — 336×336 이미지를 14×14 패치로 분할", "GPT-2", "U-Net", "YOLO"], answer: 0, explain: "== 정답: ViT-L\n텍스트 인코더가 GPT-2예요." },
  { kind: "ox", id: "mlf-q5-cl-5", concept: "clip", q: "CLIP은 텍스트와 이미지를 서로 다른 임베딩 공간에 따로 매핑한다.", answer: false, explain: "== 정답: X\n**동일한** 임베딩 공간에 매핑해요. 그래서 text-to-image, image-to-text가 가능해요." },
  { kind: "ox", id: "mlf-q5-cl-6", concept: "clip", q: "CLIP의 손실 함수는 텍스트→이미지 방향과 이미지→텍스트 방향 두 가지가 있다.", answer: true, explain: "== 정답: O\nL_contrastive:txt2im 과 L_contrastive:im2txt." },

  // next-gpt
  { kind: "mc", id: "mlf-q5-ng-1", concept: "next-gpt", q: "Next-GPT의 특징으로 맞는 것은?", options: ["텍스트·이미지·비디오·오디오 입력을 다양한 출력 형식으로 변환할 수 있다", "텍스트만 입력받아 텍스트만 출력한다", "이미지 분류만 한다", "음성 인식 전용 모델이다"], answer: 0, explain: "== 정답: 다양한 입력 → 다양한 출력" },
  { kind: "mc", id: "mlf-q5-ng-2", concept: "next-gpt", q: "Next-GPT가 LLM 출력에서 텍스트가 아닌 양식을 생성하라고 지정하는 방법은?", options: ["특정 토큰을 지정한다", "출력 길이를 늘린다", "온도를 높인다", "프롬프트를 영어로 바꾼다"], answer: 0, explain: "== 정답: 특정 토큰\n이미지 신호 토큰·오디오 신호 토큰이 Output Projection을 거쳐 해당 양식의 Diffusion으로 가요." },
  { kind: "ox", id: "mlf-q5-ng-3", concept: "next-gpt", q: "Next-GPT는 각 양식의 임베딩 벡터를 LLM의 언어 처리 기능과 호환되는 형식으로 바꾸는 projection 방법을 학습한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q5-ng-4", concept: "next-gpt", q: "Next-GPT 그림에서 이미지·오디오·비디오를 실제로 만들어 내는 출력 쪽 모듈은?", options: ["Diffusion", "Encoder", "Input Projection", "Tokenizer"], answer: 0, explain: "== 정답: Diffusion (Image/Audio/Video Diffusion)" },

  // diffusion-model
  { kind: "mc", id: "mlf-q5-dm-1", concept: "diffusion-model", q: "확산 모델에 대한 설명으로 맞는 것은?", options: ["초기 데이터 상태를 점진적으로 변경해 목표 상태로 변환하는 과정에서 데이터의 구조적 특징을 학습하는 확률적 모델", "한 번의 계산으로 이미지를 바로 만드는 결정론적 모델", "규칙을 사람이 직접 적어 넣는 시스템", "텍스트만 다룰 수 있는 모델"], answer: 0, explain: "== 정답: 점진적 변환 + 확률적 모델" },
  { kind: "ox", id: "mlf-q5-dm-2", concept: "diffusion-model", q: "확산 모델은 이미지뿐 아니라 텍스트·오디오·비디오 등 다양한 데이터 타입에도 적용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q5-dm-3", concept: "diffusion-model", q: "강의에서 든 확산 모델의 적용 분야가 아닌 것은?", options: ["객체 탐지의 앵커 박스 설계", "새로운 이미지 생성", "이미지 복원 및 편집", "스타일 변환"], answer: 0, explain: "== 정답: 앵커 박스 설계\n이미지 생성, 복원·편집, 스타일 변환이 강의에 나온 적용 분야예요." },

  // diffusion-process
  { kind: "mc", id: "mlf-q5-dp-1", concept: "diffusion-process", q: "전방향 확산 과정(forward diffusion process)에서 일어나는 일은?", options: ["입력에 가우시안 잡음을 점진적으로 추가", "잡음을 점진적으로 제거해 데이터 생성", "텍스트를 이미지로 번역", "이미지를 패치로 분할"], answer: 0, explain: "== 정답: 잡음을 점진적으로 추가 (x₀ → x_T)" },
  { kind: "mc", id: "mlf-q5-dp-2", concept: "diffusion-process", q: "확산 모델에서 신경망을 학습하는 쪽은?", options: ["역방향 잡음제거 과정 — μ_θ(x_t, t)", "전방향 확산 과정 — q(x_t | x_{t−1})", "두 과정 모두 학습하지 않는다", "전방향의 β_t만 학습한다"], answer: 0, explain: "== 정답: 역방향\n전방향은 **고정(fixed)**, 역방향(generative)의 평균 μ_θ가 학습하는 신경망(U-Net, Denoising Autoencoder)이에요." },
  { kind: "mc", id: "mlf-q5-dp-3", concept: "diffusion-process", q: "전방향 한 단계 q(x_t | x_{t−1})의 평균은?", options: ["√(1 − β_t) · x_{t−1}", "β_t · x_{t−1}", "x_{t−1} + β_t", "0"], answer: 0, explain: "== 정답: √(1 − β_t) x_{t−1}\nq(x_t | x_{t−1}) = N(x_t; √(1 − β_t) x_{t−1}, β_t I) — 분산은 β_t I." },
  { kind: "mc", id: "mlf-q5-dp-4", concept: "diffusion-process", q: "역방향 잡음제거 과정의 시작점 p(x_T)는?", options: ["N(x_T; 0, I) — 표준 가우시안 잡음", "원본 데이터 x₀", "모든 값이 0인 이미지", "학습 데이터의 평균 이미지"], answer: 0, explain: "== 정답: N(0, I)\n순수 잡음에서 출발해 x₀까지 잡음을 걷어 내요." },
  { kind: "ox", id: "mlf-q5-dp-5", concept: "diffusion-process", q: "전방향 확산의 결합 분포 q(x_{1:T} | x₀)는 각 단계 q(x_t | x_{t−1})의 곱이다.", answer: true, explain: "== 정답: O\nq(x_{1:T} | x₀) = Π_{t=1}^{T} q(x_t | x_{t−1})" },
  { kind: "short", id: "mlf-q5-dp-6", concept: "diffusion-process", q: "역방향 잡음제거 과정에서 μ_θ(x_t, t)로 쓰는 학습 신경망으로 강의에 나온 것 하나는? (U로 시작)", answers: ["U-Net", "UNet", "U-net", "unet", "u-net"], hint: "영어", explain: "== 정답: U-Net (또는 Denoising Autoencoder)" },

  // ddpm
  { kind: "mc", id: "mlf-q5-dd-1", concept: "ddpm", q: "DDPM이 역방향 과정의 매 단계에서 추정하는 것은?", options: ["해당 시점에 추가되었던 잡음", "이미지의 평균벡터", "다음 토큰의 확률", "객체의 경계 상자"], answer: 0, explain: "== 정답: 추가되었던 잡음\n평균벡터를 매번 계산하는 대신 잡음을 추정해 빼요." },
  { kind: "ox", id: "mlf-q5-dd-2", concept: "ddpm", q: "DDPM은 현재 이미지에서 예측한 잡음을 빼는 일을 여러 단계 반복해 이미지를 만든다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q5-dd-3", concept: "ddpm", q: "DDPM의 풀네임은?", options: ["Denoising Diffusion Probabilistic Model", "Deep Diffusion Prediction Model", "Dual Denoising Pixel Model", "Diffusion Decoder Projection Model"], answer: 0, explain: "== 정답: Denoising Diffusion Probabilistic Model (2020)" },
];
