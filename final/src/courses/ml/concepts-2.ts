import type { Concept } from "@/lib/types";

/* ML-10 컴퓨터비전-2 · 3 · 4 */
export const CONCEPTS_2: Concept[] = [
  // ── cv2 ─────────────────────────────────────────────
  {
    id: "keypoint-harris",
    chapter: "cv2",
    title: "특징점과 해리스 코너 검출기",
    en: "Keypoint, Harris Corner Detector",
    importance: "must",
    summary:
      "**특징점(keypoint)**은 다른 영상에서도 다시 찾을 수 있는 지점이다. 작은 창을 움직일 때 **평탄한 영역**은 어느 방향으로도 변화가 작아 위치를 특정할 수 없고, **에지**는 특정 방향으로만 변화가 커서 에지를 따라 미끄러지며, **코너**는 **모든 방향**으로 변화가 커서 좋은 특징점이다.",
    points: [
      "해리스: 각 화소에서 I_x, I_y를 구하고 국소 영역 w에서 **2차 모멘트 행렬** M = Σ[I_x²  I_xI_y; I_xI_y  I_y²]",
      "응답 **R = det(M) − k·tr(M)²**, k ∈ 0.04~0.06",
      "M의 두 고유값이 **둘 다 큼** → 코너(R 큰 양수) / **하나만 큼** → 에지(R 음수) / **둘 다 작음** → 평탄(R ≈ 0)",
    ],
    easy: "벽 한가운데(평탄)에 찍은 점은 어디로 옮겨도 똑같아 보이고, 벽 모서리 선(에지)은 선을 따라 옮기면 똑같아 보여요. 꼭짓점(코너)만 어디로 옮겨도 달라 보여서 찾기 쉬워요.",
    exam: "고유값/R 부호로 코너·에지·평탄 판정.",
    trap: "R이 **음수면 에지**, 0 근처면 평탄, 큰 양수면 코너.",
  },
  {
    id: "feature-descriptor",
    chapter: "cv2",
    title: "특징 기술자",
    en: "Feature Descriptor, Detector vs Descriptor",
    importance: "must",
    summary:
      "**특징 기술자**는 특징점 주변의 국소 정보를 담은 **수치 벡터**다. 요구 성질은 ① **반복성·강인성**(조명·크기·회전·시점이 바뀌어도 같은 지점이 검출되고 표현이 유사) ② **식별력**(서로 다른 지점은 구별되는 벡터)이다.",
    points: [
      "원시 화소 값 벡터는 밝기·회전에 너무 민감 → **그레디언트 방향·크기 분포의 히스토그램** 사용",
      "특징점 유사도 = **벡터 간 거리** → 영상 간 특징 매칭",
      "**검출기(detector)** = '어디' / **기술자(descriptor)** = '어떻게 생겼나'",
    ],
  },
  {
    id: "sift",
    chapter: "cv2",
    title: "SIFT",
    en: "Scale-Invariant Feature Transform",
    importance: "must",
    summary:
      "**SIFT**는 **크기와 회전 변화에 강인한** 특징점 검출·기술 방법이다. **스케일 공간**에서 특징점을 검출해 크기 변화에 대응하고, 각 특징점의 **기준(주) 방향**을 정해 회전 불변을 얻으며, 주변 그레디언트 방향 분포로 **128차원** 기술자를 만든다.",
    points: [
      "스케일 공간: 가우시안으로 여러 스케일(σ)에서 표현 → 인접 스케일 간의 차 **DoG**에서 공간-스케일 상의 **극값**을 찾아 특징점 검출",
      "방향 결정: 특징점 스케일의 평활 영상에서 그레디언트 크기·방향 계산 → 방향 히스토그램(36 bin, 10° 간격)에서 **가장 큰 방향** 선택",
      "기술자: 16×16 패치를 주 방향으로 정렬 → **4×4 영역** 각각 **8방향** 히스토그램 → **4 × 4 × 8 = 128차원**",
      "정규화: L2 정규화 → 큰 값 상한으로 절단 → 다시 L2 정규화 (조명·대비 변화에 강건)",
      "활용: 유사 영상 검색",
    ],
    exam: "128 = 4×4×8, DoG, 회전 불변의 원리.",
    trap: "128차원은 **4×4 영역 × 8방향**. 크기 불변은 **스케일 공간(DoG)**, 회전 불변은 **주 방향 정렬**.",
  },
  {
    id: "hog",
    chapter: "cv2",
    title: "HOG",
    en: "Histogram of Oriented Gradients",
    importance: "must",
    summary:
      "**HOG**는 국소 영역의 그레디언트 방향 분포로 **물체의 윤곽과 형태(실루엣)**를 표현하는 특징 기술자다. **조명 변화**와 **작은 기하학적 변화**에 강건하며 주로 **물체 검출**(예: **보행자 검출**)에 쓰인다.",
    points: [
      "**셀**: 8×8 픽셀 — **0° 이상 180° 미만** 방향을 **9개 구간** 히스토그램으로",
      "**블록**: 2×2 셀 — 슬라이딩 윈도우로 이동하며 4개 셀 히스토그램을 **연결**한 뒤 **블록 정규화**(L2) → 밝기 변화에 강인",
    ],
    exam: "셀 크기·방향 구간 수, 블록 구성, 대표 응용.",
    trap: "HOG 방향 범위는 0~180°(9 bin), SIFT는 0~360°(8 bin).",
  },
  {
    id: "homography-ransac",
    chapter: "cv2",
    title: "호모그래피와 RANSAC",
    en: "Homography, RANdom SAmple Consensus",
    importance: "must",
    summary:
      "**호모그래피**는 **3×3 행렬**로 한 평면의 점들을 다른 영상의 대응점으로 **사영 변환**하는 기법이다. **RANSAC**은 **이상치에 강인하게** 모형을 추정하는 방법으로, **무작위 최소 샘플**로 만든 가설 중 허용 오차 내 **합의(consensus)가 가장 많은** 것을 채택한다.",
    points: [
      "RANSAC 호모그래피 추정: ① 특징점 검출·매칭 → ② 무작위로 **4쌍**의 대응점 선택 → ③ 호모그래피 후보 H 계산 → ④ 재투영 오차 계산 → ⑤ 오차 < 임계값이면 **정상치(inlier)**, 아니면 **이상치(outlier)** → ⑥ 여러 번 반복 → ⑦ 정상치가 가장 많은 모델 선택 → ⑧ 정상치 전체로 H 재추정, 영상 정렬",
    ],
    flow: ["특징 매칭", "무작위 최소 샘플(4쌍)", "H 후보 계산", "오차로 정상치 판정", "반복", "정상치 최다 모델 → 재추정"],
    exam: "호모그래피 행렬 크기, RANSAC의 선택 기준, 최소 대응점 수.",
  },
  {
    id: "bovw-classic-limits",
    chapter: "cv2",
    title: "고전적 영상 인식 — BoVW와 한계",
    en: "Bag of Visual Words, Spatial Pyramid Matching",
    importance: "must",
    summary:
      "고전적 파이프라인은 **특징 추출 → 특징 집계 → 분류기**다. **시각 단어 가방(BoVW)**은 국소 특징(SIFT, HOG)을 **k-means 군집화**로 시각 단어 사전(크기 K)으로 만들고, 영상을 **K차원 빈도 히스토그램**(고정 길이 벡터)으로 표현해 표준 분류기(SVM)에 넣는다. **공간 피라미드 매칭**은 영상을 1×1, 2×2, 4×4로 잘게 나눠 구역별 히스토그램을 연결한다.",
    points: [
      "한계: 각 단계를 **별도로** 설계·최적화 → 특징이 분류 성능 기준으로 **학습되지 않음**",
      "SIFT·HOG는 주로 국소 그레디언트 통계 → **의미적 구조 표현에 한계**",
      "ILSVRC 오류율 **25%** 수준에서 정체 → **2012 AlexNet**이 **16%대**로 개선",
      "개선 요인: **대규모 데이터(ImageNet) + GPU 병렬 연산 + 개선된 학습 기법**",
    ],
    exam: "BoVW 단계, 고전적 방법의 한계와 AlexNet의 개선 요인.",
  },

  // ── cv3 ─────────────────────────────────────────────
  {
    id: "detector-output-anchor",
    chapter: "cv3",
    title: "객체 탐지의 출력과 앵커",
    en: "Detection Output, Bounding Box, Anchor",
    importance: "must",
    summary:
      "탐지기의 각 탐지는 **(부류, 신뢰도, 경계 상자)**이고, 경계 상자는 **중심 좌표 (x, y) + 너비·높이 (w, h)**로 표현한다. 분류는 영상당 한 부류, 탐지는 **물체 수만큼의 목록**을 낸다.",
    points: [
      "**앵커(anchor)**: 특징 맵의 각 위치에 **크기·종횡비가 다른 기준 상자**를 여러 개 배치",
      "앵커별로 ① 물체 여부·부류 **분류** ② 정답 상자까지의 **보정량 회귀**",
    ],
  },
  {
    id: "iou-family",
    chapter: "cv3",
    title: "IoU와 IoU 계열 손실",
    en: "IoU, GIoU, DIoU, CIoU",
    importance: "must",
    summary:
      "**IoU(A, B) = |A∩B| / |A∪B|** — 두 상자의 교집합 대비 합집합 비율. IoU 손실은 L_IoU = 1 − IoU. 문제: **겹치지 않으면 IoU는 항상 0** → 가까운지 먼지 구별 못 해 거리를 줄일 **그레디언트가 없다**.",
    points: [
      "**GIoU** = IoU − (|C| − |A∪B|) / |C|, C: 두 상자를 감싸는 **최소 경계 상자** → 둘째 항은 C 안의 빈 공간 비율 → 멀어질수록 GIoU가 줄어 **겹치지 않아도 위치 보정 신호**. L_GIoU = 1 − GIoU",
      "**DIoU**: 상자 사이의 **중심점 거리**도 고려",
      "**CIoU**: 중심점 거리 + **종횡비 차이**도 반영",
      "평가에서는 보통 **IoU ≥ 0.5**면 바른 예측",
    ],
    exam: "IoU 계산, 겹치지 않을 때 IoU 손실의 문제, GIoU·DIoU·CIoU가 추가로 고려하는 것.",
    trap: "GIoU는 **감싸는 상자**, DIoU는 **중심 거리**, CIoU는 **거리 + 종횡비**.",
  },
  {
    id: "nms",
    chapter: "cv3",
    title: "NMS — 비최대 억제",
    en: "Non-Maximum Suppression",
    importance: "must",
    summary: "**NMS**는 동일 물체에 대한 여러 경계 상자 중 **확률(신뢰도)이 가장 높은 상자만 남기고** 중복 상자를 제거한다.",
    points: [
      "① 신뢰도 임계값 미만 상자 제거(예: 0.25~0.5) ② 점수 내림차순 정렬 → 후보 목록 B ③ 최고 점수 상자 M을 최종 목록 D에 추가 ④ 남은 상자 b_i와 IoU(M, b_i) 계산 ⑤ **IoU ≥ τ**(보통 0.45~0.7)인 상자 제거 ⑥ B가 빌 때까지 반복",
      "다중 부류 검출은 **부류별로 따로** 수행 (다른 부류 상자는 억제하지 않음)",
    ],
    flow: ["신뢰도 임계값으로 거르기", "점수 내림차순 정렬", "최고 점수 상자 확정", "IoU ≥ τ인 상자 제거", "후보가 빌 때까지 반복"],
    trap: "제거 기준은 **IoU가 임계값 이상**(많이 겹침)인 상자다.",
  },
  {
    id: "multiscale-fpn",
    chapter: "cv3",
    title: "다중 스케일 처리와 FPN",
    en: "Multi-scale Processing, Feature Pyramid Network",
    importance: "high",
    summary:
      "크기가 다른 물체를 탐지하려면 **여러 해상도의 특징 맵**을 활용한다. **FPN**은 백본에서 추출한 여러 해상도의 특징 맵을 **하향 경로(top-down)와 측면 연결(lateral)**로 결합해 **의미 정보가 풍부한 특징 피라미드**를 만든다.",
    points: [],
  },
  {
    id: "two-stage",
    chapter: "cv3",
    title: "2단계 객체 탐지와 R-CNN 계열",
    en: "Two-stage Detector, R-CNN, Fast R-CNN, Faster R-CNN",
    importance: "must",
    summary:
      "**2단계 탐지기**는 1단계에서 물체가 있을 가능성이 높은 **후보 영역(region proposal)**을 추출하고, 2단계에서 **후보별 분류와 경계 상자 회귀**를 한다. 배경 대부분을 걸러 **높은 정확도와 위치 정밀도**를 얻지만 구조가 복잡하고 **1단계보다 느리다**.",
    points: [],
    table: {
      title: "R-CNN 계열 (ML-10-3 p.13)",
      headers: ["모델", "특징", "병목·의의"],
      rows: [
        ["**R-CNN** (2014)", "**선택적 탐색**으로 후보 약 2,000개, 후보마다 잘라 CNN 각각 실행, **SVM**으로 부류 판별", "후보마다 CNN 반복 → 극도로 느림"],
        ["**Fast R-CNN** (2015)", "영상 전체를 CNN에 **한 번** → 공유 특징 맵, **RoI 풀링**으로 고정 크기 특징, 분류·상자 회귀를 한 망에서", "후보 생성은 여전히 선택적 탐색"],
        ["**Faster R-CNN** (2015)", "**RPN**으로 후보 생성까지 학습 기반 통합, FPN과 결합", "고정밀 탐지의 대표 기준 모델"],
      ],
    },
    exam: "세 모델의 차이(후보 생성 방법, CNN 실행 횟수).",
  },
  {
    id: "faster-rcnn",
    chapter: "cv3",
    title: "Faster R-CNN — RPN, RoI 풀링/Align, 손실",
    en: "Region Proposal Network, RoI Pooling, RoI Align, Smooth L1",
    importance: "must",
    summary:
      "**RPN**은 공유 특징 맵의 각 위치에 **앵커**(k개)를 두고 **물체 여부와 상자 보정량**을 예측하는 작은 컨볼루션 망이다(3×3 Conv → 1×1 Conv로 2k 객체성 점수, 4k 상자 보정). 검출기와 **백본 특징을 공유**하므로 고비용 후보 알고리즘이 필요 없다. **RoI 풀링**은 크기가 다른 후보 영역을 **고정 크기 특징**으로 바꿔 탐지 헤드에 넘긴다.",
    points: [
      "**RoI Pooling**: 좌표를 정수로 **양자화** + 각 bin에서 **Max Pooling** → 정렬 오차 / Faster R-CNN",
      "**RoI Align**: 양자화 없이 연속 좌표 유지 + **쌍선형 보간** → 더 정확한 정렬 / **Mask R-CNN**",
      "전체 손실 = L_RPN_cls + L_RPN_reg + L_RoI_cls + L_RoI_reg",
      "회귀 손실 **Smooth L1**: |d| < 1이면 0.5d², 아니면 |d| − 0.5 — 작은 오차는 제곱, 큰 오차는 선형이라 이상치에 덜 민감",
      "RPN의 후보는 NMS로 중복 제거 후 상위 N개를 검출 헤드로",
    ],
    trap: "RoI Align은 **양자화를 하지 않고 보간**한다.",
  },
  {
    id: "one-stage",
    chapter: "cv3",
    title: "1단계 객체 탐지 — SSD와 RetinaNet",
    en: "SSD, Hard Negative Mining, RetinaNet, Focal Loss",
    importance: "must",
    summary:
      "**1단계 탐지**는 특징 맵의 여러 위치에서 **부류와 상자를 직접 예측**한다 — 2단계보다 구조가 단순하고 **추론이 빠르다**.",
    points: [
      "**SSD**(2016): 서로 다른 해상도의 특징 맵(**38×38, 19×19, 10×10, 5×5, 3×3, 1×1**)에서 다양한 크기의 물체를 직접 탐지",
      "SSD의 **hard negative mining**: 배경 앵커 중 모델이 객체로 **잘못 판단하기 쉬운** 어려운 음성 샘플만 골라 학습",
      "**RetinaNet**(2017): **focal loss**를 쓰는 1단계 모델 (FPN 기반)",
      "**focal loss** FL(p_t) = −α(1 − p_t)^γ log(p_t): 많은 수의 **쉬운 배경(음성)** 앵커의 영향을 줄이고 **어려운(오분류)** 사례에 학습 집중 — 전경-배경 **불균형** 문제 해결",
      "RetinaNet 상자 회귀: 매칭된 양성 앵커에 **smooth L1**",
    ],
    easy: "focal loss는 '이미 아는 쉬운 문제는 점수를 거의 안 주고, 자꾸 틀리는 어려운 문제에 집중하라'는 채점 방식이에요.",
    exam: "1단계 vs 2단계, focal loss의 목적.",
    trap: "focal loss는 **쉬운 샘플의 가중치를 낮춘다** (γ가 클수록 더).",
  },

  // ── cv4 ─────────────────────────────────────────────
  {
    id: "yolo-overview",
    chapter: "cv4",
    title: "YOLO의 구성 — 백본·넥·헤드",
    en: "You Only Look Once: Backbone, Neck, Detection Head",
    importance: "must",
    summary:
      "**YOLO**는 **백본(backbone), 넥(neck), 검출 헤드(detection head)**로 구성된 **1단계** 객체 탐지 모델이다. 백본은 입력 영상에서 물체의 형태·질감·위치·의미 정보를 추출하고, 넥은 여러 스케일의 특징을 융합하며, 헤드는 상자와 부류를 예측한다.",
    points: [
      "YOLOv1 손실: **위치, 신뢰도, 분류** 오차의 최소화",
      "응용(v8): 분류, 객체 감지, 영역 분할, 추적, 자세",
      "커스텀 학습 = **전이학습**: 학습된 모델의 특징 추출 부분 사용 → 응용 분야의 **출력 클래스 개수에 맞게** 구조 변경 → 변경된 후반부를 학습",
      "응용 사례: 포트홀, 화재·연기, 안전모, 주차공간, 장애물, 차량 충돌, 낙상 감지",
    ],
  },
  {
    id: "yolo-backbone",
    chapter: "cv4",
    title: "YOLO 백본 블록",
    en: "Darknet, CSPNet, C2f, ELAN, GELAN, SPPF, C2PSA",
    importance: "high",
    summary: "YOLO 버전들은 효율적인 특징 추출을 위해 다양한 백본 블록을 썼다.",
    points: [
      "**Darknet**: CNN 구조, 입력 448×448 → 출력 특징지도 **7×7×1024** (YOLOv1)",
      "**CSPNet**(Cross Stage Partial): 채널을 **분할**해 일부는 연산하고 나머지는 **우회**한 뒤 결합",
      "**C2f**: 채널 분할과 두 개의 컨볼루션을 쓰는 CSP Bottleneck의 빠른 구현",
      "**ELAN**: **서로 다른 깊이**의 특징을 모아 결합 / **E-ELAN**: ELAN 확장, 다중 경로 특징 집계 / **R-ELAN**: ELAN + 잔차 지름길 + 스케일링",
      "**GELAN**: CSPNet의 분기 구조 + ELAN의 다중 깊이 집계, 반복 블록을 임의의 계산 블록으로 **일반화**",
      "YOLO11: **C3k2**(특징 추출·효율적 융합), **SPPF**(Spatial Pyramid Pooling – Fast: **수용 영역 확장**, 다중 스케일 문맥), **C2PSA**(C2 + Partial Self Attention: **셀프 어텐션**으로 중요한 특징과 장거리 의존성)",
    ],
  },
  {
    id: "yolo-neck",
    chapter: "cv4",
    title: "YOLO 넥 — FPN과 PAN",
    en: "FPN, PAN, Rep-PAN, HyperACE",
    importance: "high",
    summary:
      "넥은 백본의 여러 스케일 특징을 융합한다. **FPN**은 하향식(top-down) 특징 융합, **PAN(Path Aggregation Network)**은 **상향식 경로 보강**이며, 둘을 결합한 **FPN-PAN**은 **하향 특징 융합 + 상향 경로 집계**다.",
    points: [
      "Rep-PAN, HyperACE(하이퍼그래프 기반 적응적 상관 강화: 다중 스케일 융합 + C3AH + DS-C3k) 등 변형",
    ],
    trap: "FPN = **하향**, PAN = **상향** 경로 보강.",
  },
  {
    id: "yolo-design",
    chapter: "cv4",
    title: "앵커 기반/프리, NMS 기반/프리, 기타 설계",
    en: "Anchor-based/free, NMS-free, Open-vocabulary, DFL",
    importance: "must",
    summary:
      "**앵커 기반**은 미리 정의한 상자 모양(앵커)을 기준으로 회귀하며 v2/v3 등 초기 계열의 대표 설계다. **앵커 프리**는 기준점에서 **상자의 네 변까지 거리**를 예측하며 **v8 이후** 여러 주요 YOLO가 채택했다. **NMS 기반**은 많은 후보를 예측한 뒤 중복을 제거하고, **NMS 프리**는 객체별로 중복 없는 예측을 해 **별도의 NMS 없이** 결과를 낸다.",
    points: [
      "**Open-vocabulary 탐지**: **텍스트 프롬프트**로 탐지 대상 지정, 시각·언어 임베딩 정렬 (↔ Closed-set)",
      "**MuSGD**: 특정 가중치는 Muon(직교화) 업데이트와 SGD를 가중 결합, 나머지는 SGD",
      "**STAL**: 작은 목표를 고려한 라벨 배정 / **Progressive Loss**: 훈련 단계별 손실 비중 조절",
      "**DFL(Distribution Focal Loss)**: 상자 각 변의 거리 (l, t, r, b)를 **이산 확률분포**로 예측하고 그 **기대값**으로 연속 값을 추정",
    ],
  },
  {
    id: "yolo-versions",
    chapter: "cv4",
    title: "YOLO 버전별 특징",
    en: "YOLOv1 ~ YOLO26",
    importance: "high",
    summary: "버전마다 백본·헤드·학습 방식이 바뀌었다.",
    points: [],
    table: {
      title: "YOLO 모델 (ML-10-4 p.31)",
      headers: ["모델", "백본·넥", "헤드·학습", "주요 특징"],
      rows: [
        ["v1 (2016)", "자체 CNN", "격자 기반 직접 회귀", "**7×7 격자**에서 상자와 부류 예측"],
        ["v2 (2017)", "Darknet-19", "앵커 기반 (**k-means** 군집)", "배치 정규화, 앵커 크기 군집화"],
        ["v3 (2018)", "Darknet-53 (잔차)", "**3개 스케일** 앵커", "다중 스케일, 독립 로지스틱 분류"],
        ["v4 (2020)", "CSPDarknet53 + SPP/PAN", "앵커, **CIoU 손실**", "**모자이크 증강**"],
        ["v5 (2020)", "CSP + PAN", "앵커 기반", "**PyTorch** 구현, 경량~대형"],
        ["YOLOX (2021)", "CSP + PAN", "**앵커 프리**, 분리형 헤드", "SimOTA 동적 라벨 배정"],
        ["v7 (2022)", "**E-ELAN**", "앵커 기반, 보조 학습 헤드", "계획된 재매개변수화"],
        ["v8 (2023)", "**C2f** + PAN", "앵커 프리, 분리형, TAL", "탐지·분할·자세·OBB 멀티태스크"],
        ["v9 (2024)", "**GELAN**", "PGI 기반 학습", "학습 과정 정보 전달 개선"],
        ["v10 (2024)", "효율화 CSP", "일대일+일대다 이중 배정", "**NMS 없는** 종단간 추론"],
        ["YOLO11 (2024)", "**C3k2** 등", "앵커 프리", "특징 추출·계산 효율 개선"],
        ["YOLO12 (2026)", "영역 어텐션", "어텐션 중심", "효율 고려 어텐션 도입"],
        ["YOLO26 (2026)", "경량·효율화", "종단간 예측", "NMS 없는 추론, 엣지 배포"],
      ],
    },
    exam: "버전 ↔ 핵심 특징(v2 k-means 앵커, v3 3스케일, v8 앵커 프리, v10 NMS 프리).",
  },
  {
    id: "yolov1",
    chapter: "cv4",
    title: "YOLO v1의 출력과 손실",
    en: "7×7×30 Output Tensor",
    importance: "must",
    summary:
      "입력 448×448 → Darknet 백본 → 특징지도 7×7×1024 → 출력 텐서 **7×7×30**. 입력 이미지를 **7×7 셀**로 나누고, 각 셀은 **2개의 경계상자**와 신뢰도, **20개 부류별 확률**을 가진다.",
    points: [
      "셀별 30차원 = **2 × (x, y, w, h, C) + 20** = 10 + 20",
      "(x, y): 중심점, (w, h): 너비·높이, C: **확신도(confidence)**",
      "경계상자의 신뢰도 = 부류별 확률 × 확신도 → **NMS**로 최종 결과",
      "손실: **위치(localization) 오류** + 상자의 **신뢰도** 오류(객체가 있는/없는 경우) + 각 셀의 **분류 오류**",
    ],
    exam: "7×7×30이 되는 계산.",
    trap: "30 = 상자 2개 × 5 + 부류 20.",
  },
  {
    id: "detection-metrics",
    chapter: "cv4",
    title: "객체 검출기 성능 평가 — IoU·확신도·AP",
    en: "IoU, Confidence Score, Average Precision",
    importance: "must",
    summary:
      "**IoU**는 위치 추정 정확도를 0~1로 평가하며 일반적으로 **0.5 이상**이면 바른 예측이다. **확신도(confidence score)**는 검출한 객체가 특정 범주에 속할 확률로, 임계값보다 작은 상자는 제거되며 **임계값에 따라 정밀도·재현율이 변한다**. **AP(average precision)**는 **정밀도-재현율 곡선의 면적**으로 [0, 1], 클수록 우수하다.",
    points: [
      "AP 계산: IoU ≥ 0.5 기준으로 예측을 **TP/FP 판정** → 확신도 **내림차순 정렬** → 순서대로 Precision·Recall 계산 → 곡선 생성, 면적 계산",
    ],
    flow: ["IoU ≥ 0.5로 TP/FP 판정", "확신도 내림차순 정렬", "누적 Precision·Recall 계산", "PR 곡선의 면적 = AP"],
  },
];
