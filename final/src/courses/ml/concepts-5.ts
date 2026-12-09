import type { Concept } from "@/lib/types";

/* ML-12 Multimodal Model과 Diffusion Model (15쪽 — 3~7쪽 멀티모달 LLM, 8~12쪽 확산 모델, 13~14쪽 퀴즈) */
export const CONCEPTS_5: Concept[] = [
  {
    id: "multimodal-llm",
    chapter: "mmdm",
    title: "멀티모달 LLM",
    en: "Multimodal LLM, Modality, Modality Encoder, Connector",
    importance: "must",
    summary:
      "**멀티모달 LLM**은 텍스트뿐만 아니라 **이미지·비디오·오디오 등 다양한 데이터 형식**을 처리하고 이해하는 거대 언어 모델이다. 여러 종류(**modality**)의 데이터를 **동시에** 처리하도록 **통합된 모델 구조**를 써서 더 복합적이고 정교한 작업을 한다.",
    points: [
      "**모달리티(modality)** = 데이터의 종류 — 텍스트, 이미지, 오디오, 비디오 …",
      "구조: 이미지·오디오·비디오 → **Modality Encoder** → **Connector** → **LLM** → (텍스트는 바로 출력 / 다른 형식은 **Generator**로 생성)",
      "텍스트는 그대로 LLM에 들어가고, 다른 형식은 인코더로 벡터를 만든 뒤 커넥터가 LLM이 받을 수 있는 형식으로 바꿔 준다",
      "활용: 의료, 교육, 자율 주행, 챗봇, 추천 시스템",
    ],
    easy: "글만 읽던 사람이 사진·소리·영상까지 보고 듣고 이해하게 된 셈이에요. 사진은 '통역사(인코더·커넥터)'가 LLM이 알아듣는 말로 바꿔 줘요.",
    exam: "멀티모달 LLM이 처리하는 것(→ 다양한 종류의 데이터), 구조의 각 부분(인코더·커넥터·LLM·생성기).",
    trap: "퀴즈 '무엇을 처리하고 이해하려 하는가?'의 답은 텍스트·이미지·비디오 하나가 아니라 **다양한 종류의 데이터**.",
  },
  {
    id: "clip",
    chapter: "mmdm",
    title: "CLIP과 대조 학습",
    en: "CLIP (Contrastive Language-Image Pre-training, 2021), Contrastive Learning",
    importance: "must",
    summary:
      "**CLIP**은 **텍스트와 이미지를 동일한 임베딩 공간에 매핑**하는 모델이다. 이 공간의 표현으로 **text-to-image, image-to-text** 작업을 지원한다. N개의 (image, text) 쌍에서 **대응되는 쌍의 유사도는 크게, 대응되지 않는 쌍의 유사도는 작게** 학습한다 — **대조 학습(contrastive learning)**.",
    points: [
      "텍스트 인코더(GPT-2) → 텍스트 임베딩 × **언어 투영 행렬 W_t** → 멀티모달 텍스트 임베딩",
      "이미지 인코더(**Vision Transformer, ViT-L**: 336×336 이미지를 **14×14 크기 패치**로 분할) → 이미지 임베딩 × **비전 투영 행렬 W_v** → 멀티모달 이미지 임베딩",
      "두 멀티모달 임베딩의 **코사인 유사도** 점수로 비교",
      "학습: N×N 유사도 표(I_i · T_j)에서 **대각선(I_i·T_i, 짝이 맞는 쌍)은 크게, 나머지는 작게**",
      "손실 함수 두 개: **텍스트→이미지**(L_contrastive:txt2im)와 **이미지→텍스트**(L_contrastive:im2txt) — 짝의 유사도를 모든 후보에 대한 softmax로 나눈 값의 −log 평균",
    ],
    example:
      "강아지 사진 3장, 설명 3개 → 3×3 유사도 표\n대각선 3칸(사진 i ↔ 설명 i): 크게\n나머지 6칸: 작게",
    easy: "사진과 설명 카드를 섞어 놓고 짝 맞추기 게임을 시키는 거예요. 맞는 짝은 가깝게, 틀린 짝은 멀게 놓도록 연습하다 보면 사진과 글이 같은 '지도' 위에 놓여요.",
    exam: "CLIP의 주된 목적(→ 텍스트와 이미지의 매핑), 대조 학습의 의미, 코사인 유사도.",
    trap: "CLIP은 텍스트 **생성**·비디오 분석·오디오 처리 모델이 아니다 — 텍스트와 이미지를 **같은 공간에 매핑**한다.",
  },
  {
    id: "next-gpt",
    chapter: "mmdm",
    title: "Next-GPT",
    en: "Next-GPT (2023), Input/Output Projection, Signal Tokens",
    importance: "high",
    summary:
      "**Next-GPT**는 다양한 형태(**텍스트·이미지·비디오·오디오**)의 입력을 **다양한 출력 형식으로 변환**할 수 있는 모델이다. 각 양식을 인코딩해 **projection**으로 LLM과 호환되는 형식으로 바꿔 LLM에 넣고, 출력에서는 **특정 토큰**으로 어떤 양식을 만들지 지정해 해당 양식의 데이터를 생성한다.",
    points: [
      "입력: 각 양식별 인코딩 방법으로 **임베딩 벡터 생성** ⇨ LLM의 언어 처리 기능과 **호환되는 형식으로 변환(projection 방법 학습)** ⇨ LLM에 입력",
      "출력: 텍스트가 아닌 양식은 **특정 토큰**(이미지 신호 토큰·오디오 신호 토큰 …)을 지정 ⇨ Output Projection ⇨ 해당 양식의 **Diffusion**으로 데이터 생성",
      "단계: Multimodal Input Encoding → LLM-centric Alignment → LLM-based Semantic Understanding → Instruction-following Alignment → Multimodal Output Generation",
      "그림에서 인코더·LLM·디퓨전은 고정(❄), **입력·출력 Projection**만 학습(🔥)",
    ],
    easy: "여러 나라 손님(이미지·소리·영상)의 말을 통역사(projection)가 LLM 말로 바꿔 주고, LLM이 '이건 그림으로!'라는 표시(특정 토큰)를 붙이면 화가(디퓨전)가 그림을 그려 줘요.",
    exam: "Next-GPT가 하는 일(다양한 입력 → 다양한 출력), projection과 특정 토큰의 역할.",
  },
  {
    id: "diffusion-model",
    chapter: "mmdm",
    title: "확산 모델이란",
    en: "Diffusion Model",
    importance: "must",
    summary:
      "**확산 모델(Diffusion Model)**은 이미지 생성 및 데이터 변환에 쓰이는 **일종의 확률적 모델**이다. **초기 데이터 상태를 점진적으로 변경해 목표 상태로 변환**하는 과정에서 데이터의 **구조적 특징을 학습**한다.",
    points: [
      "적용: 새로운 이미지 생성, 이미지 복원 및 편집, 스타일 변환",
      "텍스트·오디오·비디오 등 다양한 데이터 타입에도 적용 가능 → 다양한 생성형 AI 작업에 활용",
      "그림: 병 속 잉크 방울(초록)이 물 분자 사이로 점점 퍼져 나가는 '확산'에서 이름을 땄다",
    ],
    easy: "물에 잉크 한 방울이 퍼지듯 그림에 잡음을 조금씩 퍼뜨렸다가, 그 과정을 거꾸로 되돌리는 법을 배워 잡음에서 그림을 만들어요.",
    exam: "확산 모델이 데이터를 생성하는 방법(→ 확률적 프로세스).",
    trap: "결정론적 알고리즘·휴리스틱·규칙 기반이 아니라 **확률적 프로세스**.",
  },
  {
    id: "diffusion-process",
    chapter: "mmdm",
    title: "전방향 확산과 역방향 잡음제거",
    en: "Forward Diffusion Process, Reverse Denoising Process",
    importance: "must",
    summary:
      "**확산 과정**은 점진적으로 **가우시안 잡음을 추가**하는 과정과 점진적으로 그 잡음을 **제거(denoising)**하는 과정이다. **전방향 확산 과정**(forward, 고정)은 입력에 잡음을 조금씩 더해 x₀(데이터) → x_T(잡음)로 가고, **역방향 잡음제거 과정**(reverse, 생성)은 잡음을 조금씩 걷어 x_T → x₀로 **데이터를 생성**한다.",
    points: [
      "전방향(고정): **q(x_t | x_{t−1}) = N(x_t; √(1 − β_t) x_{t−1}, β_t I)** — 가우시안 분포로 잡음 추가",
      "전방향 결합: **q(x_{1:T} | x₀) = Π_{t=1}^{T} q(x_t | x_{t−1})**",
      "역방향 모델: **p_θ(x_{t−1} | x_t) = N(x_{t−1}; μ_θ(x_t, t), σ_t² I)**, 시작점 **p(x_T) = N(x_T; 0, I)**",
      "역방향 결합: **p_θ(x_{0:T}) = p(x_T) Π_{t=1}^{T} p_θ(x_{t−1} | x_t)**",
      "μ_θ(x_t, t)가 **학습하는 신경망**(Trainable network) — **U-Net, Denoising Autoencoder**",
    ],
    flow: ["x₀ 데이터", "잡음 조금씩 추가 (전방향, 고정)", "x_T 순수 잡음", "잡음 조금씩 제거 (역방향, 학습한 신경망)", "x₀ 새 데이터 생성"],
    easy: "사진을 조금씩 지지직 TV 화면으로 만드는 건 정해진 규칙(전방향)이고, 지지직 화면에서 조금씩 사진을 되살리는 법(역방향)을 신경망이 배워요.",
    exam: "전방향·역방향의 방향과 역할, 어느 쪽이 학습 대상인지, 역방향의 주된 목적(→ 가우시안 잡음을 점진적으로 제거해 데이터 생성).",
    trap: "**전방향은 고정**(학습 없음), **역방향이 생성 과정**이고 신경망(μ_θ)을 학습한다. 전방향 q, 역방향 p_θ — 기호를 헷갈리지 말 것.",
  },
  {
    id: "ddpm",
    chapter: "mmdm",
    title: "DDPM",
    en: "DDPM (Denoising Diffusion Probabilistic Model, 2020)",
    importance: "must",
    summary:
      "**DDPM**은 역방향 잡음제거 과정에서 매번 이미지의 **평균벡터를 계산하는 대신**, 해당 시점에 **추가되었던 잡음을 추정하여 제거**한다.",
    points: [
      "각 단계: 현재 이미지 − **예측한 잡음**(Predicted noise) → 조금 더 깨끗한 이미지",
      "잡음만 있는 이미지에서 시작해 단계(Step 1 → 2 → 3 → 4)를 거듭하면 고양이 그림이 나타난다",
      "학습 데이터는 **전방향 확산 과정에서 생성** — 깨끗한 이미지에 잡음을 더하면 '잡음 섞인 이미지 ↔ 더한 잡음' 짝이 저절로 생긴다",
    ],
    easy: "흐린 사진에서 '여기 낀 먼지가 이만큼'이라고 먼지만 알아맞혀 닦아 내는 식이에요. 깨끗한 사진을 직접 그리는 것보다 먼지를 맞히는 게 쉬워요.",
    exam: "DDPM이 추정하는 것(→ 추가되었던 잡음), 학습 데이터가 생성되는 곳(→ 전방향 확산 과정).",
    trap: "DDPM의 학습 데이터는 역방향이 아니라 **전방향** 확산 과정에서 만든다.",
  },
];
