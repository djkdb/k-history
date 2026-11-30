import type { Question } from "@/lib/types";

/* rnn · cv1 */
export const QUESTIONS_1: Question[] = [
  // sequence-data
  { kind: "mc", id: "mlf-q-sd-1", concept: "sequence-data", q: "서열 데이터의 예가 아닌 것은?", options: ["한 장의 증명사진", "음성", "자연어 문장", "주가 변동"], answer: 0, explain: "== 정답: 한 장의 증명사진\n순서가 있는 구성요소의 나열이 아니에요." },
  { kind: "ox", id: "mlf-q-sd-2", concept: "sequence-data", q: "서열 데이터에서는 이전 값들이 현재 값에 영향을 줄 수 있다.", answer: true, explain: "== 정답: O" },

  // rnn-structure
  { kind: "mc", id: "mlf-q-rs-1", concept: "rnn-structure", q: "RNN 식 s_t = U·x_t + W·h_{t−1} + b에서 W의 역할은?", options: ["이전 은닉 상태를 현재 계산에 반영하는 가중치", "입력을 은닉층으로 보내는 가중치", "은닉 상태를 출력으로 보내는 가중치", "출력층의 편향"], answer: 0, explain: "== 정답: 은닉→은닉 가중치\nU는 입력→은닉, V는 은닉→출력." },
  { kind: "ox", id: "mlf-q-rs-2", concept: "rnn-structure", q: "RNN을 시간에 따라 펼치면 시점마다 서로 다른 가중치 U, W, V를 사용한다.", answer: false, explain: "== 정답: X\n모든 시점이 같은 U, W, V를 공유한다." },
  { kind: "mc", id: "mlf-q-rs-3", concept: "rnn-structure", q: "RNN의 기본 구성으로 옳은 것은?", options: ["은닉층 한 개와 출력층, 은닉층 값을 다음 입력의 일부로 사용", "컨볼루션층과 풀링층", "인코더와 디코더만", "여러 개의 독립된 퍼셉트론"], answer: 0, explain: "== 정답: 은닉층 + 출력층 + 순환 연결" },

  // rnn-io-types
  { kind: "mc", id: "mlf-q-io-1", concept: "rnn-io-types", q: "'이 책은 내용이 알차게 구성되어 있다' → '긍정적'처럼 서열 입력 후 마지막에 결과 하나를 내는 응용은?", options: ["감성 분석", "품사 태깅", "영상 주석달기", "언어모델"], answer: 0, explain: "== 정답: 감성 분석 (c 형태)" },
  { kind: "mc", id: "mlf-q-io-2", concept: "rnn-io-types", q: "하나의 입력(영상)에 대해 일련의 출력(문장)이 나오는 응용은?", options: ["영상 주석달기", "감성 분석", "품사 태깅", "기계 번역"], answer: 0, explain: "== 정답: 영상 주석달기 (d 형태)" },
  { kind: "mc", id: "mlf-q-io-3", concept: "rnn-io-types", q: "각 시점의 입력마다 출력이 학습 데이터에 지정되는 응용은?", options: ["품사 태깅", "감성 분석", "영상 주석달기", "문서 분류"], answer: 0, explain: "== 정답: 품사 태깅 (언어모델도 해당)" },
  { kind: "mc", id: "mlf-q-io-4", concept: "rnn-io-types", q: "앞 시점에 입력이 끝나면서 출력 서열이 주어지는 대표 응용은?", options: ["기계 번역", "품사 태깅", "감성 분석", "주가 하나 예측"], answer: 0, explain: "== 정답: 기계 번역 (b 형태)" },

  // bptt
  { kind: "mc", id: "mlf-q-bp-1", concept: "bptt", q: "문자열 'hello'의 RNN 학습 데이터 형태로 옳은 것은?", options: ["h→e, e→l, l→l, l→o", "hello → 1", "h, e, l, l, o 각각 독립 분류", "o→l, l→l, l→e, e→h"], answer: 0, explain: "== 정답: h→e, e→l, l→l, l→o (다음 문자 예측)" },
  { kind: "ox", id: "mlf-q-bp-2", concept: "bptt", q: "BPTT에서는 각 시점의 그레디언트를 구한 뒤 그 평균을 해당 가중치의 그레디언트로 사용한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q-bp-3", concept: "bptt", q: "RNN으로 분류 문제를 학습할 때 사용하는 오차 함수는?", options: ["교차 엔트로피", "IoU", "Smooth L1", "퍼플렉시티"], answer: 0, explain: "== 정답: 교차 엔트로피 (회귀는 제곱 오차)" },

  // rnn-gradient
  { kind: "mc", id: "mlf-q-rg-1", concept: "rnn-gradient", q: "가중치 행렬 W의 고유값 절댓값이 1보다 작을 때 RNN에서 일어나는 현상은?", options: ["기울기 소실", "기울기 폭발", "과적합", "모드 붕괴"], answer: 0, explain: "== 정답: 기울기 소실\n|고유값| > 1이면 폭발." },
  { kind: "ox", id: "mlf-q-rg-2", concept: "rnn-gradient", q: "기울기 소실은 일부 가중치 성분에서만 발생할 수 있어 문제 발생을 파악하기 어렵다.", answer: true, explain: "== 정답: O\n기울기 폭발은 다른 성분에 바로 파급되어 확인이 쉽다." },
  { kind: "ox", id: "mlf-q-rg-3", concept: "rnn-gradient", q: "기울기 폭발은 일부 성분에서만 조용히 일어나서 확인하기 매우 어렵다.", answer: false, explain: "== 정답: X\n폭발은 다른 성분에 바로 파급되어 확인이 용이하다." },
  { kind: "mc", id: "mlf-q-rg-4", concept: "rnn-gradient", q: "일반 RNN에서 시간이 지날수록 과거 입력의 영향이 줄어드는 이유는?", options: ["새로운 입력이 계속 은닉 상태에 반영되기 때문", "가중치가 시점마다 초기화되기 때문", "출력층이 없기 때문", "입력이 고정 길이라서"], answer: 0, explain: "== 정답: 새 입력이 은닉 상태에 계속 반영 → 과거 기억이 점차 사라짐" },

  // lstm
  { kind: "mc", id: "mlf-q-ls-1", concept: "lstm", q: "LSTM의 게이트가 아닌 것은?", options: ["리셋 게이트", "입력 게이트", "출력 게이트", "망각 게이트"], answer: 0, explain: "== 정답: 리셋 게이트 → GRU의 게이트" },
  { kind: "mc", id: "mlf-q-ls-2", concept: "lstm", q: "LSTM의 셀 상태 갱신식으로 옳은 것은?", options: ["c_t = i_t ∘ a_t + f_t ∘ c_{t−1}", "c_t = o_t ∘ tanh(h_t)", "c_t = z_t ∘ c_{t−1} − a_t", "c_t = W·c_{t−1}"], answer: 0, explain: "== 정답: c_t = i_t ∘ a_t + f_t ∘ c_{t−1}" },
  { kind: "mc", id: "mlf-q-ls-3", concept: "lstm", q: "LSTM의 은닉 상태 h_t를 구하는 식은?", options: ["h_t = o_t ∘ tanh(c_t)", "h_t = f_t ∘ c_t", "h_t = i_t + c_t", "h_t = σ(c_t)"], answer: 0, explain: "== 정답: h_t = o_t ∘ tanh(c_t)" },
  { kind: "ox", id: "mlf-q-ls-4", concept: "lstm", q: "LSTM의 게이트 동작은 사람이 규칙으로 정해 주며 학습되지 않는다.", answer: false, explain: "== 정답: X\n게이트 동작은 학습을 통해 결정된다." },

  // gru
  { kind: "mc", id: "mlf-q-gr-1", concept: "gru", q: "GRU의 최종 은닉 상태 식은?", options: ["h_t = z_t ∘ h_{t−1} + (1 − z_t) ∘ h̃_t", "h_t = o_t ∘ tanh(c_t)", "h_t = r_t ∘ h_{t−1}", "h_t = i_t ∘ a_t + f_t ∘ c_{t−1}"], answer: 0, explain: "== 정답: z_t ∘ h_{t−1} + (1 − z_t) ∘ h̃_t (z_t: 갱신 게이트)" },
  { kind: "short", id: "mlf-q-gr-2", concept: "gru", q: "GRU가 가진 게이트의 개수는? (숫자만)", answers: ["2"], explain: "== 정답: 2 (리셋 · 갱신)" },
  { kind: "ox", id: "mlf-q-gr-3", concept: "gru", q: "GRU는 LSTM보다 게이트가 많다.", answer: false, explain: "== 정답: X\nGRU 2개, LSTM 3개." },

  // bilstm
  { kind: "ox", id: "mlf-q-bl-1", concept: "bilstm", q: "양방향 LSTM은 순방향과 역방향 두 LSTM의 은닉 상태를 결합하여 출력한다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q-bl-2", concept: "bilstm", q: "양방향 LSTM의 역방향 LSTM이 데이터를 처리하는 순서는?", options: ["뒤에서 앞으로(시간 역순)", "앞에서 뒤로", "무작위", "가운데에서 양끝으로"], answer: 0, explain: "== 정답: 뒤에서 앞으로" },

  // ssm-mamba
  { kind: "mc", id: "mlf-q-ss-1", concept: "ssm-mamba", q: "상태공간 모델 h_t = A·h_{t−1} + B·x_t에서 행렬 A의 역할은?", options: ["이전 상태의 정보가 다음 시점으로 어떻게 전달되는지 결정", "입력이 상태에 미치는 영향", "상태로부터 출력 생성", "입력을 그대로 출력"], answer: 0, explain: "== 정답: 이전 상태 → 다음 시점 전달\nB: 입력의 영향, C·D: 출력 생성." },
  { kind: "mc", id: "mlf-q-ss-2", concept: "ssm-mamba", q: "Mamba를 '선택적' 상태공간 모델이라 부르는 이유는?", options: ["일부 파라미터를 입력에 따라 동적으로 결정해 중요한 입력은 강하게, 아닌 입력은 약하게 반영하므로", "입력 중 일부만 무작위로 고르므로", "어텐션 헤드를 선택하므로", "학습 데이터를 선택적으로 버리므로"], answer: 0, explain: "== 정답: 입력에 따른 동적 파라미터(Δ_t, B_t, C_t)" },
  { kind: "ox", id: "mlf-q-ss-3", concept: "ssm-mamba", q: "Mamba의 계산량은 입력 크기의 제곱에 비례해 증가한다.", answer: false, explain: "== 정답: X\n선형적으로 증가한다 — 그래서 긴 시퀀스에서 트랜스포머의 대안·보완으로 연구된다." },

  // cv-vs-ip
  { kind: "mc", id: "mlf-q-cv-1", concept: "cv-vs-ip", q: "영상 처리(image processing)에 해당하는 것은?", options: ["잡음 제거와 대비 향상", "물체의 부류 인식", "장면의 구조 추정", "사람의 관절 위치 추정"], answer: 0, explain: "== 정답: 잡음 제거·대비 향상(·압축)\n나머지는 의미 정보를 추출하는 컴퓨터 비전." },
  { kind: "mc", id: "mlf-q-cv-2", concept: "cv-vs-ip", q: "데이비드 마(David Marr)의 시각 정보처리 분석의 세 수준이 아닌 것은?", options: ["데이터 수집", "계산 목표(계산 이론)", "표현과 알고리즘", "물리적 구현"], answer: 0, explain: "== 정답: 데이터 수집 ✗" },
  { kind: "mc", id: "mlf-q-cv-3", concept: "cv-vs-ip", q: "컴퓨터 비전 발전의 3단계(파운데이션 모델 기반)에 해당하는 모델이 아닌 것은?", options: ["HOG + SVM", "ViT", "CLIP", "SAM"], answer: 0, explain: "== 정답: HOG + SVM → 1단계(수작업 특징)" },
  { kind: "ox", id: "mlf-q-cv-4", concept: "cv-vs-ip", q: "딥러닝 기반 컴퓨터 비전은 특징 추출과 예측을 하나의 신경망으로 종단간 학습한다.", answer: true, explain: "== 정답: O (2012 AlexNet에서 본격화)" },

  // cv-tasks
  { kind: "mc", id: "mlf-q-ct-1", concept: "cv-tasks", q: "개별 객체의 부류를 식별하고 각 객체의 영역을 화소 단위로 분할하는 과제는?", options: ["인스턴스 분할", "영상 분류", "객체 탐지", "자세 추정"], answer: 0, explain: "== 정답: 인스턴스 분할" },
  { kind: "mc", id: "mlf-q-ct-2", concept: "cv-tasks", q: "물체의 부류와 위치를 함께 추정하고 위치를 경계 상자로 나타내는 과제는?", options: ["객체 탐지", "영상 분류", "영상 생성", "3차원 재구성"], answer: 0, explain: "== 정답: 객체 탐지" },
  { kind: "mc", id: "mlf-q-ct-3", concept: "cv-tasks", q: "여러 영상에서 장면의 공간 구조를 추정하는 과제는?", options: ["3차원 재구성", "객체 추적", "영상 분할", "영상 분류"], answer: 0, explain: "== 정답: 3차원 재구성" },

  // invariance-equivariance
  { kind: "mc", id: "mlf-q-ie-1", concept: "invariance-equivariance", q: "f(T(x)) = f(x)로 표현되는 성질과 그것이 주로 필요한 과제는?", options: ["불변성 — 영상 분류", "등변성 — 객체 탐지", "불변성 — 영상 분할", "등변성 — 영상 분류"], answer: 0, explain: "== 정답: 불변성 — 영상 분류" },
  { kind: "ox", id: "mlf-q-ie-2", concept: "invariance-equivariance", q: "객체 탐지와 영상 분할에는 입력 변환에 출력이 대응하여 변하는 등변성이 필요하다.", answer: true, explain: "== 정답: O — f(T(x)) = T′(f(x))" },
  { kind: "mc", id: "mlf-q-ie-3", concept: "invariance-equivariance", q: "같은 부류에 속하는 물체 사이에도 형태와 외관이 다른 것을 무엇이라 하는가?", options: ["부류 내 변이", "가림", "에일리어싱", "등변성"], answer: 0, explain: "== 정답: 부류 내 변이(intra-class variation)" },

  // sampling-smoothing
  { kind: "mc", id: "mlf-q-sm-1", concept: "sampling-smoothing", q: "다운샘플링 시 가는 무늬가 굵은 무늬로 나타나는 현상은?", options: ["에일리어싱", "히스테리시스", "양자화", "과적합"], answer: 0, explain: "== 정답: 에일리어싱 → 가우시안 평활화로 억제" },
  { kind: "mc", id: "mlf-q-sm-2", concept: "sampling-smoothing", q: "영상을 축소하기 전에 저역 통과 필터를 거는 이유는?", options: ["축소 후 표본화 주파수로 표현할 수 없는 고주파를 미리 억제하려고", "에지를 강조하려고", "색상 공간을 바꾸려고", "영상을 이진화하려고"], answer: 0, explain: "== 정답: 고주파 미리 억제 (에일리어싱 방지)" },
  { kind: "ox", id: "mlf-q-sm-3", concept: "sampling-smoothing", q: "미분 계열 필터는 저역 통과 필터에 해당한다.", answer: false, explain: "== 정답: X\n미분 필터 = 고역 통과(급격한 변화 강조), 가우시안 = 저역 통과." },

  // histogram-color
  { kind: "mc", id: "mlf-q-hc-1", concept: "histogram-color", q: "히스토그램 평활화가 밝기 값을 재배분할 때 사용하는 것은?", options: ["누적분포함수(CDF)", "푸리에 변환", "가우시안 커널", "호모그래피"], answer: 0, explain: "== 정답: CDF → 좁게 몰린 분포를 넓게" },
  { kind: "mc", id: "mlf-q-hc-2", concept: "histogram-color", q: "거리가 사람이 느끼는 색 차이에 비례하는 지각적 균일성을 가진 색상 공간은?", options: ["Lab", "RGB", "YCbCr", "HSV"], answer: 0, explain: "== 정답: Lab" },
  { kind: "mc", id: "mlf-q-hc-3", concept: "histogram-color", q: "영상 압축 효율 때문에 쓰이는 색상 공간은?", options: ["YCbCr", "Lab", "HSV", "RGB"], answer: 0, explain: "== 정답: YCbCr (밝기 Y + 색차 Cb, Cr)" },
  { kind: "ox", id: "mlf-q-hc-4", concept: "histogram-color", q: "HSV는 색상과 밝기를 분리하므로 조명 변화에 완전히 불변이다.", answer: false, explain: "== 정답: X\n직관적 조작은 쉽지만 조명 변화에 완전 불변은 아니다." },

  // convolution-filter
  { kind: "mc", id: "mlf-q-cf-1", concept: "convolution-filter", q: "소금-후추 잡음 제거에 효과적이며 에지를 잘 보존하는 비선형 필터는?", options: ["중앙값 필터", "평균 필터", "가우시안 필터", "Sobel 필터"], answer: 0, explain: "== 정답: 중앙값 필터" },
  { kind: "mc", id: "mlf-q-cf-2", concept: "convolution-filter", q: "딥러닝 라이브러리에서 '컨볼루션'이라 부르는 연산은 대부분 무엇인가?", options: ["커널을 뒤집지 않는 상호상관(cross-correlation)", "커널을 뒤집는 진짜 컨볼루션", "푸리에 변환", "최대 풀링"], answer: 0, explain: "== 정답: 상호상관" },
  { kind: "short", id: "mlf-q-cf-3", concept: "convolution-filter", q: "15×15 가우시안을 1D×1D로 분리하면 화소당 곱셈 횟수는? (숫자만)", answers: ["30"], explain: "== 정답: 30\n분리 전 15 × 15 = 225회 → 15 + 15 = 30회" },
  { kind: "ox", id: "mlf-q-cf-4", concept: "convolution-filter", q: "가우시안 커널은 중심에 큰 가중치를 둔다.", answer: true, explain: "== 정답: O" },

  // conv-output-size
  { kind: "short", id: "mlf-q-co-1", concept: "conv-output-size", q: "224×224 입력에 7×7 커널, 스트라이드 2, 패딩 3을 적용하면 출력 너비는? (숫자만)", answers: ["112"], explain: "== 정답: 112\n⌊(224 − 7 + 6)/2⌋ + 1 = 111 + 1" },
  { kind: "short", id: "mlf-q-co-2", concept: "conv-output-size", q: "32×32 입력에 3×3 커널, 스트라이드 1, 패딩 1을 적용하면 출력 너비는? (숫자만)", answers: ["32"], explain: "== 정답: 32\n(32 − 3 + 2)/1 + 1 = 32" },
  { kind: "short", id: "mlf-q-co-3", concept: "conv-output-size", q: "28×28 입력에 5×5 커널, 스트라이드 1, 패딩 0을 적용하면 출력 너비는? (숫자만)", answers: ["24"], explain: "== 정답: 24\n(28 − 5 + 0)/1 + 1 = 24" },

  // geometric-transform
  { kind: "mc", id: "mlf-q-gt-1", concept: "geometric-transform", q: "주변 4개 화소의 가중 평균을 쓰며 일반적인 기본값인 보간 방법은?", options: ["쌍선형 보간", "최근접 보간", "쌍삼차 보간", "중앙값 보간"], answer: 0, explain: "== 정답: 쌍선형(bilinear)\n쌍삼차는 16개, 최근접은 1개." },
  { kind: "mc", id: "mlf-q-gt-2", concept: "geometric-transform", q: "가장 빠르지만 계단 현상이 생기는 보간 방법은?", options: ["최근접 보간", "쌍선형 보간", "쌍삼차 보간", "라플라시안 보간"], answer: 0, explain: "== 정답: 최근접 보간" },
  { kind: "ox", id: "mlf-q-gt-3", concept: "geometric-transform", q: "기하 변환으로 계산된 좌표는 항상 정수 격자 위에 놓이므로 보간이 필요 없다.", answer: false, explain: "== 정답: X\n정수 격자에 놓이지 않아 보간이 필요하다." },
  { kind: "short", id: "mlf-q-gt-4", concept: "geometric-transform", q: "쌍삼차(bicubic) 보간이 사용하는 주변 화소 수는? (숫자만)", answers: ["16"], explain: "== 정답: 16" },

  // otsu-morphology
  { kind: "mc", id: "mlf-q-om-1", concept: "otsu-morphology", q: "오츠 이진화가 임계값을 고르는 기준은?", options: ["부류 간 분산이 최대가 되는 값", "부류 간 분산이 최소가 되는 값", "평균 밝기", "가장 빈도가 높은 밝기"], answer: 0, explain: "== 정답: 부류 간 분산 최대" },
  { kind: "mc", id: "mlf-q-om-2", concept: "otsu-morphology", q: "열림(opening) 연산의 순서는?", options: ["침식 → 팽창", "팽창 → 침식", "침식 → 침식", "팽창 → 팽창"], answer: 0, explain: "== 정답: 침식 → 팽창 (돌출 잡음 제거)" },
  { kind: "mc", id: "mlf-q-om-3", concept: "otsu-morphology", q: "작은 틈·구멍을 메우는 데 쓰는 연산은?", options: ["닫힘(팽창 → 침식)", "열림(침식 → 팽창)", "침식", "오츠 이진화"], answer: 0, explain: "== 정답: 닫힘" },
  { kind: "ox", id: "mlf-q-om-4", concept: "otsu-morphology", q: "침식(erosion)은 전경을 확장해 작은 구멍을 메운다.", answer: false, explain: "== 정답: X\n그것은 팽창. 침식은 전경을 축소해 작은 돌출 잡음을 제거한다." },

  // pyramid-integral
  { kind: "mc", id: "mlf-q-pi-1", concept: "pyramid-integral", q: "임의의 직사각형 영역의 화소 합을 신속히 계산하기 위해 각 위치에 좌상단부터의 누적합을 저장한 것은?", options: ["적분 영상", "가우시안 피라미드", "히스토그램", "특징 맵"], answer: 0, explain: "== 정답: 적분 영상(summed-area table)" },
  { kind: "mc", id: "mlf-q-pi-2", concept: "pyramid-integral", q: "가우시안 피라미드를 만드는 과정은?", options: ["흐리게 한 뒤 절반으로 축소를 반복", "인접 층의 차를 구함", "에지만 남김", "화소를 무작위로 버림"], answer: 0, explain: "== 정답: 흐리게 → 절반 축소 반복\n인접 층의 차는 라플라시안 피라미드." },
  { kind: "ox", id: "mlf-q-pi-3", concept: "pyramid-integral", q: "라플라시안 피라미드는 인접 층의 차로 만들어 영상 혼합·압축에 쓰인다.", answer: true, explain: "== 정답: O" },

  // edge-detection
  { kind: "mc", id: "mlf-q-ed-1", concept: "edge-detection", q: "Canny 에지 검출의 단계 순서로 옳은 것은?", options: ["가우시안 평활화 → 기울기 계산 → 비최대 억제 → 이중 임계값 → 히스테리시스", "기울기 계산 → 가우시안 평활화 → 히스테리시스 → 비최대 억제", "이중 임계값 → 가우시안 평활화 → 기울기 계산 → 비최대 억제", "비최대 억제 → 기울기 계산 → 가우시안 평활화 → 히스테리시스"], answer: 0, explain: "== 정답: 평활화 → 기울기 → 비최대 억제 → 이중 임계값 → 히스테리시스" },
  { kind: "mc", id: "mlf-q-ed-2", concept: "edge-detection", q: "Canny에서 약한 에지를 강한 에지와 연결될 때만 유지하는 단계는?", options: ["히스테리시스", "비최대 억제", "가우시안 평활화", "기울기 계산"], answer: 0, explain: "== 정답: 히스테리시스" },
  { kind: "mc", id: "mlf-q-ed-3", concept: "edge-detection", q: "Sobel 커널이 중앙 행(열)에 두 배 가중치를 두는 이유는?", options: ["미분과 함께 직교 방향 평활화를 겸해 잡음 증폭을 줄이려고", "계산을 빠르게 하려고", "색상 정보를 보존하려고", "출력 크기를 늘리려고"], answer: 0, explain: "== 정답: 미분 + 평활화 (미분은 잡음을 증폭하므로)" },
  { kind: "ox", id: "mlf-q-ed-4", concept: "edge-detection", q: "가우시안의 σ를 작게 하면 세밀한 에지까지 검출되지만 잡음도 함께 증가한다.", answer: true, explain: "== 정답: O\nσ를 크게 하면 잡음에 강하지만 큰 구조의 에지만 남는다." },
  { kind: "mc", id: "mlf-q-ed-5", concept: "edge-detection", q: "Canny의 비최대 억제가 하는 일은?", options: ["기울기 방향을 따라 이웃과 비교해 최댓값만 남겨 에지를 얇게 만든다", "약한 에지를 모두 제거한다", "잡음을 평활화한다", "임계값 두 개를 정한다"], answer: 0, explain: "== 정답: 방향을 따라 최댓값만 유지 → 얇은 에지" },

  // preprocess-augment
  { kind: "mc", id: "mlf-q-pa-1", concept: "preprocess-augment", q: "Mixup·CutMix 증강의 효과는?", options: ["두 영상을 혼합해 결정 경계를 부드럽게 한다", "가림을 모사한다", "조명 변화를 모사한다", "영상 크기를 줄인다"], answer: 0, explain: "== 정답: 결정 경계를 부드럽게\nCutout이 가림 모사, 색상 변형이 조명 모사." },
  { kind: "ox", id: "mlf-q-pa-2", concept: "preprocess-augment", q: "학습할 때와 추론할 때 정규화 통계와 크기 조정 방식을 다르게 해도 성능에는 영향이 없다.", answer: false, explain: "== 정답: X\n동일하게 적용해야 한다. 보간·종횡비 처리 차이만으로도 성능이 달라질 수 있다." },
  { kind: "mc", id: "mlf-q-pa-3", concept: "preprocess-augment", q: "데이터 증강의 전제로 옳은 것은?", options: ["정답이 유지되는 변환 — 불변성에 대한 가설", "정답을 바꾸는 변환", "학습 데이터를 줄이는 방법", "추론 속도를 높이는 방법"], answer: 0, explain: "== 정답: 정답 유지 변환 = 불변성 가설" },
  { kind: "mc", id: "mlf-q-pa-4", concept: "preprocess-augment", q: "여러 증강을 무작위로 조합하는 방법은?", options: ["RandAugment", "Cutout", "Mixup", "히스토그램 평활화"], answer: 0, explain: "== 정답: RandAugment" },
  { kind: "mc", id: "mlf-q-pa-5", concept: "preprocess-augment", q: "채널별 평균을 빼고 표준편차로 나누는 전처리의 목적은?", options: ["학습 안정화", "영상 압축", "에지 검출", "색상 공간 변환"], answer: 0, explain: "== 정답: 학습 안정화(정규화)" },
];
