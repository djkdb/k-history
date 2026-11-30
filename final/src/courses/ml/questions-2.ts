import type { Question } from "@/lib/types";

/* cv2 · cv3 · cv4 */
export const QUESTIONS_2: Question[] = [
  // keypoint-harris
  { kind: "mc", id: "mlf-q2-kh-1", concept: "keypoint-harris", q: "작은 창을 어느 방향으로 움직여도 밝기 변화가 큰 지점은?", options: ["코너", "에지", "평탄한 영역", "배경"], answer: 0, explain: "== 정답: 코너 → 좋은 특징점" },
  { kind: "mc", id: "mlf-q2-kh-2", concept: "keypoint-harris", q: "해리스 응답 R이 음수일 때 해당 지점은?", options: ["에지", "코너", "평탄한 영역", "잡음"], answer: 0, explain: "== 정답: 에지 (고유값 하나만 큼)\n코너: 큰 양수, 평탄: 0 근처" },
  { kind: "mc", id: "mlf-q2-kh-3", concept: "keypoint-harris", q: "해리스 코너 응답 식은?", options: ["R = det(M) − k·(tr(M))²", "R = tr(M) − k·det(M)", "R = det(M) + tr(M)", "R = λ₁ − λ₂"], answer: 0, explain: "== 정답: R = det(M) − k(tr(M))², k ∈ 0.04~0.06" },
  { kind: "ox", id: "mlf-q2-kh-4", concept: "keypoint-harris", q: "2차 모멘트 행렬 M의 두 고유값이 모두 작으면 코너에 해당한다.", answer: false, explain: "== 정답: X\n둘 다 작으면 평탄, 둘 다 커야 코너." },

  // feature-descriptor
  { kind: "mc", id: "mlf-q2-fd-1", concept: "feature-descriptor", q: "검출기(detector)와 기술자(descriptor)의 역할을 옳게 짝지은 것은?", options: ["검출기 — 어디, 기술자 — 어떻게 생겼나", "검출기 — 어떻게 생겼나, 기술자 — 어디", "둘 다 분류기", "둘 다 영상 압축"], answer: 0, explain: "== 정답: 검출기 = 어디, 기술자 = 어떻게 생겼나" },
  { kind: "mc", id: "mlf-q2-fd-2", concept: "feature-descriptor", q: "특징 기술자에 원시 화소 값 대신 그레디언트 방향·크기 히스토그램을 쓰는 이유는?", options: ["원시 화소 값은 밝기·회전에 너무 민감해서", "계산이 더 느려져서", "색상 정보를 늘리려고", "차원을 무한히 늘리려고"], answer: 0, explain: "== 정답: 원시 화소 값은 밝기·회전에 민감" },
  { kind: "ox", id: "mlf-q2-fd-3", concept: "feature-descriptor", q: "좋은 특징 기술자는 서로 다른 지점을 구별되는 벡터로 표현하는 식별력을 가져야 한다.", answer: true, explain: "== 정답: O (반복성·강인성 + 식별력)" },

  // sift
  { kind: "short", id: "mlf-q2-sf-1", concept: "sift", q: "SIFT 특징 기술자의 차원은? (숫자만)", answers: ["128"], explain: "== 정답: 128 = 4 × 4 영역 × 8방향" },
  { kind: "mc", id: "mlf-q2-sf-2", concept: "sift", q: "SIFT가 크기 변화에 강인한 특징점을 검출하기 위해 쓰는 것은?", options: ["스케일 공간에서 DoG의 극값", "HOG 블록 정규화", "RANSAC", "적분 영상"], answer: 0, explain: "== 정답: 스케일 공간 + DoG(인접 스케일 간 차)의 극값" },
  { kind: "mc", id: "mlf-q2-sf-3", concept: "sift", q: "SIFT가 회전 변화에 강인한 이유는?", options: ["각 특징점의 주 방향을 정해 그 방향으로 정렬하므로", "영상을 흑백으로 바꾸므로", "스케일 공간을 쓰므로", "16×16 패치를 쓰므로"], answer: 0, explain: "== 정답: 주 방향(기준 방향) 정렬" },
  { kind: "ox", id: "mlf-q2-sf-4", concept: "sift", q: "SIFT의 128차원 벡터는 4×4 영역 각각에서 8방향 히스토그램을 만들어 이어 붙인 것이다.", answer: true, explain: "== 정답: O" },

  // hog
  { kind: "mc", id: "mlf-q2-hg-1", concept: "hog", q: "HOG의 셀 히스토그램 구성으로 옳은 것은?", options: ["8×8 픽셀 셀, 0°~180° 미만을 9개 구간", "16×16 셀, 0°~360°를 36개 구간", "4×4 셀, 8개 구간", "2×2 셀, 3개 구간"], answer: 0, explain: "== 정답: 8×8 픽셀, 0~180° 9구간" },
  { kind: "mc", id: "mlf-q2-hg-2", concept: "hog", q: "HOG 특징이 주로 쓰이는 대표 응용은?", options: ["보행자 검출", "기계 번역", "음성 인식", "영상 압축"], answer: 0, explain: "== 정답: 보행자 검출(물체 검출)" },
  { kind: "ox", id: "mlf-q2-hg-3", concept: "hog", q: "HOG의 블록은 2×2 셀로 구성되며 블록 단위로 정규화한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q2-hg-4", concept: "hog", q: "HOG는 조명 변화에 매우 민감하여 조명이 바뀌면 쓸 수 없다.", answer: false, explain: "== 정답: X\nHOG는 조명 변화와 작은 기하학적 변화에 강건하다." },

  // homography-ransac
  { kind: "mc", id: "mlf-q2-hr-1", concept: "homography-ransac", q: "RANSAC이 여러 가설 중 하나를 고르는 기준은?", options: ["허용 오차 내에 합의(정상치)가 가장 많은 가설", "오차가 가장 큰 가설", "가장 먼저 만든 가설", "모든 점의 평균"], answer: 0, explain: "== 정답: 합의(consensus)가 가장 많은 것" },
  { kind: "short", id: "mlf-q2-hr-2", concept: "homography-ransac", q: "호모그래피 행렬의 크기는? (예: 2×2)", answers: ["3×3", "3x3", "3*3"], explain: "== 정답: 3×3" },
  { kind: "mc", id: "mlf-q2-hr-3", concept: "homography-ransac", q: "RANSAC으로 호모그래피를 추정할 때 한 번에 무작위로 고르는 최소 대응점 수는?", options: ["4쌍", "2쌍", "1쌍", "16쌍"], answer: 0, explain: "== 정답: 4쌍" },
  { kind: "ox", id: "mlf-q2-hr-4", concept: "homography-ransac", q: "RANSAC은 이상치(outlier)에 매우 민감한 추정 방법이다.", answer: false, explain: "== 정답: X\n이상치에 강인하게 모형을 추정하는 방법이다." },

  // bovw-classic-limits
  { kind: "mc", id: "mlf-q2-bv-1", concept: "bovw-classic-limits", q: "BoVW에서 시각 단어 사전을 만드는 방법은?", options: ["국소 특징을 k-means로 군집화", "RANSAC", "NMS", "히스토그램 평활화"], answer: 0, explain: "== 정답: k-means 군집화" },
  { kind: "mc", id: "mlf-q2-bv-2", concept: "bovw-classic-limits", q: "2012년 AlexNet이 오류율을 크게 낮춘 개선 요인이 아닌 것은?", options: ["SIFT 특징의 정교한 수작업 설계", "대규모 데이터(ImageNet)", "GPU 병렬 연산", "개선된 학습 기법"], answer: 0, explain: "== 정답: 수작업 특징 설계 ✗" },
  { kind: "mc", id: "mlf-q2-bv-3", concept: "bovw-classic-limits", q: "공간 피라미드 매칭의 방법은?", options: ["영상을 1×1, 2×2, 4×4로 나눠 구역별 히스토그램을 연결", "영상을 흐리게 하고 절반으로 축소", "앵커를 여러 크기로 배치", "패치를 토큰으로 처리"], answer: 0, explain: "== 정답: 구역별 히스토그램 연결" },
  { kind: "ox", id: "mlf-q2-bv-4", concept: "bovw-classic-limits", q: "고전적 파이프라인에서는 특징이 분류 성능을 기준으로 학습되지 않는다.", answer: true, explain: "== 정답: O — 각 단계를 별도로 설계·최적화" },
  { kind: "short", id: "mlf-q2-bv-5", concept: "bovw-classic-limits", q: "고전적 방법이 정체했던 ILSVRC 오류율 수준은 약 몇 %인가? (숫자만)", answers: ["25"], explain: "== 정답: 25 → AlexNet이 16%대로" },

  // detector-output-anchor
  { kind: "mc", id: "mlf-q2-da-1", concept: "detector-output-anchor", q: "객체 탐지기의 각 탐지 결과에 포함되는 것은?", options: ["부류, 신뢰도, 경계 상자", "부류만", "화소별 마스크만", "다음 토큰 확률"], answer: 0, explain: "== 정답: (부류, 신뢰도, 경계 상자)" },
  { kind: "mc", id: "mlf-q2-da-2", concept: "detector-output-anchor", q: "특징 맵의 각 위치에 크기·종횡비가 다른 기준 상자를 여러 개 배치한 것은?", options: ["앵커", "커널", "토큰", "셀 상태"], answer: 0, explain: "== 정답: 앵커(anchor)" },
  { kind: "ox", id: "mlf-q2-da-3", concept: "detector-output-anchor", q: "경계 상자는 보통 중심 좌표 (x, y)와 너비·높이 (w, h)로 표현한다.", answer: true, explain: "== 정답: O" },

  // iou-family
  { kind: "mc", id: "mlf-q2-iu-1", concept: "iou-family", q: "IoU 손실의 문제점으로 옳은 것은?", options: ["두 상자가 겹치지 않으면 IoU가 항상 0이라 거리를 줄일 그레디언트가 없다", "IoU가 1을 넘을 수 있다", "계산이 매우 느리다", "부류를 구분하지 못한다"], answer: 0, explain: "== 정답: 겹치지 않으면 항상 0 → 그레디언트 부재" },
  { kind: "mc", id: "mlf-q2-iu-2", concept: "iou-family", q: "중심점 거리와 종횡비의 차이까지 반영한 IoU는?", options: ["CIoU", "GIoU", "DIoU", "mIoU"], answer: 0, explain: "== 정답: CIoU\nDIoU는 중심 거리, GIoU는 감싸는 상자." },
  { kind: "mc", id: "mlf-q2-iu-3", concept: "iou-family", q: "GIoU 계산에 쓰이는 C는?", options: ["두 상자를 감싸는 최소 경계 상자", "두 상자의 교집합", "두 상자의 중심 거리", "정답 상자"], answer: 0, explain: "== 정답: 둘을 감싸는 최소 상자" },
  { kind: "short", id: "mlf-q2-iu-4", concept: "iou-family", q: "교집합 넓이 20, 합집합 넓이 80인 두 상자의 IoU는? (소수로)", answers: ["0.25", ".25"], explain: "== 정답: 0.25 = 20 / 80" },
  { kind: "ox", id: "mlf-q2-iu-5", concept: "iou-family", q: "GIoU는 두 상자가 겹치지 않아도 멀어질수록 값이 줄어 위치 보정 신호를 준다.", answer: true, explain: "== 정답: O" },

  // nms
  { kind: "mc", id: "mlf-q2-nm-1", concept: "nms", q: "NMS에서 최고 점수 상자 M을 확정한 뒤 제거하는 상자는?", options: ["M과의 IoU가 임계값 이상인 상자", "M과의 IoU가 임계값 미만인 상자", "점수가 가장 높은 상자", "다른 부류의 모든 상자"], answer: 0, explain: "== 정답: IoU ≥ τ (많이 겹치는 중복 상자)" },
  { kind: "ox", id: "mlf-q2-nm-2", concept: "nms", q: "다중 부류 검출에서 NMS는 부류별로 따로 수행하며, 다른 부류의 상자는 억제하지 않는다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q2-nm-3", concept: "nms", q: "NMS의 첫 단계로 옳은 것은?", options: ["신뢰도 임계값 미만 상자 제거 후 점수 내림차순 정렬", "모든 상자를 합친다", "IoU가 가장 낮은 상자를 고른다", "무작위로 상자 하나를 고른다"], answer: 0, explain: "== 정답: 신뢰도로 거른 뒤 내림차순 정렬" },
  { kind: "short", id: "mlf-q2-nm-4", concept: "nms", q: "NMS의 영어 전체 이름은?", answers: ["Non-Maximum Suppression", "non-maximum suppression", "Non Maximum Suppression"], explain: "== 정답: Non-Maximum Suppression (비최대 억제)" },

  // multiscale-fpn
  { kind: "mc", id: "mlf-q2-fp-1", concept: "multiscale-fpn", q: "FPN이 여러 해상도의 특징 맵을 결합하는 방법은?", options: ["하향 경로와 측면 연결", "무작위 샘플링", "RoI 풀링", "NMS"], answer: 0, explain: "== 정답: 하향(top-down) 경로 + 측면(lateral) 연결" },
  { kind: "ox", id: "mlf-q2-fp-2", concept: "multiscale-fpn", q: "다중 스케일 처리는 크기가 다른 물체를 효과적으로 탐지하기 위한 것이다.", answer: true, explain: "== 정답: O" },

  // two-stage
  { kind: "mc", id: "mlf-q2-ts-1", concept: "two-stage", q: "후보마다 영상을 잘라 CNN을 각각 실행하여 극도로 느렸던 모델은?", options: ["R-CNN", "Fast R-CNN", "Faster R-CNN", "SSD"], answer: 0, explain: "== 정답: R-CNN (선택적 탐색 약 2,000개 + SVM)" },
  { kind: "mc", id: "mlf-q2-ts-2", concept: "two-stage", q: "Fast R-CNN의 개선점은?", options: ["영상 전체를 CNN에 한 번 통과시켜 공유 특징 맵을 쓰고 RoI 풀링을 도입", "RPN으로 후보 생성을 학습", "focal loss 도입", "앵커 프리 탐지"], answer: 0, explain: "== 정답: 공유 특징 맵 + RoI 풀링\n후보 생성은 여전히 선택적 탐색." },
  { kind: "mc", id: "mlf-q2-ts-3", concept: "two-stage", q: "Faster R-CNN에서 후보 영역을 생성하는 것은?", options: ["RPN(Region Proposal Network)", "선택적 탐색", "SVM", "NMS만"], answer: 0, explain: "== 정답: RPN" },
  { kind: "ox", id: "mlf-q2-ts-4", concept: "two-stage", q: "2단계 탐지기는 일반적으로 1단계 탐지기보다 빠르다.", answer: false, explain: "== 정답: X\n정확도·위치 정밀도는 높지만 계산 비용이 커서 느리다." },

  // faster-rcnn
  { kind: "mc", id: "mlf-q2-fr-1", concept: "faster-rcnn", q: "RoI Align이 RoI Pooling보다 정확한 이유는?", options: ["좌표를 양자화하지 않고 쌍선형 보간을 쓰므로", "최대 풀링을 두 번 하므로", "후보 수를 늘리므로", "SVM을 쓰므로"], answer: 0, explain: "== 정답: 양자화 없이 보간 → 정렬 오차 감소 (Mask R-CNN)" },
  { kind: "mc", id: "mlf-q2-fr-2", concept: "faster-rcnn", q: "Smooth L1 손실에서 |d| ≥ 1일 때의 값은?", options: ["|d| − 0.5", "0.5d²", "d²", "0"], answer: 0, explain: "== 정답: |d| − 0.5\n|d| < 1이면 0.5d²." },
  { kind: "mc", id: "mlf-q2-fr-3", concept: "faster-rcnn", q: "RPN에서 앵커가 k개일 때 객체성 점수와 상자 보정 출력 채널 수는?", options: ["2k와 4k", "k와 k", "4k와 2k", "1과 4"], answer: 0, explain: "== 정답: 2k(객체/배경), 4k(Δx, Δy, Δw, Δh)" },
  { kind: "ox", id: "mlf-q2-fr-4", concept: "faster-rcnn", q: "RPN은 검출기와 백본 특징을 공유하므로 고비용의 별도 후보 알고리즘이 필요 없다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "mlf-q2-fr-5", concept: "faster-rcnn", q: "RoI 풀링의 역할은?", options: ["크기가 다른 후보 영역을 고정 크기의 특징으로 변환", "후보 영역을 생성", "중복 상자 제거", "영상 해상도 증가"], answer: 0, explain: "== 정답: 가변 크기 RoI → 고정 크기 특징" },

  // one-stage
  { kind: "mc", id: "mlf-q2-os-1", concept: "one-stage", q: "focal loss의 목적은?", options: ["많은 쉬운 배경 앵커의 영향을 줄이고 어려운 사례에 학습을 집중", "상자 회귀를 안정화", "후보 영역을 생성", "모든 샘플에 같은 가중치"], answer: 0, explain: "== 정답: 쉬운 음성 억제, 어려운 사례 집중 (−α(1−p_t)^γ log p_t)" },
  { kind: "mc", id: "mlf-q2-os-2", concept: "one-stage", q: "SSD의 hard negative mining은?", options: ["배경 앵커 중 객체로 잘못 판단하기 쉬운 어려운 음성 샘플을 우선 선택해 학습", "양성 샘플만 학습", "모든 배경을 버림", "정답 상자를 늘림"], answer: 0, explain: "== 정답: 어려운 음성 샘플 선택" },
  { kind: "mc", id: "mlf-q2-os-3", concept: "one-stage", q: "focal loss를 사용한 1단계 객체 탐지 모델은?", options: ["RetinaNet", "R-CNN", "Fast R-CNN", "BERT"], answer: 0, explain: "== 정답: RetinaNet (2017)" },
  { kind: "ox", id: "mlf-q2-os-4", concept: "one-stage", q: "1단계 탐지는 특징 맵의 여러 위치에서 부류와 상자를 직접 예측하며 2단계보다 구조가 단순하다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q2-os-5", concept: "one-stage", q: "SSD는 하나의 해상도 특징 맵에서만 탐지한다.", answer: false, explain: "== 정답: X\n38×38, 19×19, 10×10, 5×5, 3×3, 1×1 여러 해상도에서 탐지한다." },

  // yolo-overview
  { kind: "mc", id: "mlf-q2-yo-1", concept: "yolo-overview", q: "YOLO의 구성 요소가 아닌 것은?", options: ["RPN", "백본", "넥", "검출 헤드"], answer: 0, explain: "== 정답: RPN → 2단계(Faster R-CNN)의 요소" },
  { kind: "mc", id: "mlf-q2-yo-2", concept: "yolo-overview", q: "YOLO를 커스텀 데이터에 학습시키는 방법으로 옳은 것은?", options: ["학습된 특징 추출부를 쓰고 출력 클래스 수에 맞게 후반부를 바꿔 학습(전이학습)", "처음부터 무작위 초기화로만 학습", "백본만 새로 학습하고 헤드는 고정", "학습 없이 그대로 사용"], answer: 0, explain: "== 정답: 전이학습" },
  { kind: "ox", id: "mlf-q2-yo-3", concept: "yolo-overview", q: "YOLO는 2단계 객체 탐지 모델이다.", answer: false, explain: "== 정답: X\n1단계 객체 탐지 모델이다." },

  // yolo-backbone
  { kind: "mc", id: "mlf-q2-yb-1", concept: "yolo-backbone", q: "채널을 분할해 일부만 연산하고 나머지는 우회한 뒤 결합하는 구조는?", options: ["CSPNet", "ELAN", "SPPF", "C2PSA"], answer: 0, explain: "== 정답: CSPNet" },
  { kind: "mc", id: "mlf-q2-yb-2", concept: "yolo-backbone", q: "YOLO11의 블록 중 셀프 어텐션으로 중요한 특징과 장거리 의존성을 학습하는 것은?", options: ["C2PSA", "SPPF", "C3k2", "Darknet"], answer: 0, explain: "== 정답: C2PSA (C2 + Partial Self Attention)" },
  { kind: "mc", id: "mlf-q2-yb-3", concept: "yolo-backbone", q: "SPPF의 역할은?", options: ["수용 영역 확장과 다중 스케일 문맥 정보 추출", "채널 분할", "앵커 생성", "NMS 수행"], answer: 0, explain: "== 정답: 수용 영역 확장, 다중 스케일 문맥" },
  { kind: "mc", id: "mlf-q2-yb-4", concept: "yolo-backbone", q: "서로 다른 깊이의 특징을 모아 결합하는 대표 블록은?", options: ["ELAN", "CSPNet", "RoI Align", "FPN"], answer: 0, explain: "== 정답: ELAN" },

  // yolo-neck
  { kind: "mc", id: "mlf-q2-yn-1", concept: "yolo-neck", q: "PAN(Path Aggregation Network)의 특징은?", options: ["상향식 경로 보강", "하향식 경로만", "앵커 생성", "셀프 어텐션"], answer: 0, explain: "== 정답: 상향식 경로 보강\nFPN-PAN = 하향 융합 + 상향 집계" },
  { kind: "ox", id: "mlf-q2-yn-2", concept: "yolo-neck", q: "넥은 백본에서 나온 여러 스케일의 특징을 융합하는 부분이다.", answer: true, explain: "== 정답: O" },

  // yolo-design
  { kind: "mc", id: "mlf-q2-yd-1", concept: "yolo-design", q: "앵커 프리(anchor-free) 탐지가 예측하는 것은?", options: ["기준점에서 상자의 네 변까지 거리", "미리 정의한 앵커 대비 보정량", "화소별 부류", "다음 토큰"], answer: 0, explain: "== 정답: 네 변까지 거리 (v8 이후 다수 채택)" },
  { kind: "mc", id: "mlf-q2-yd-2", concept: "yolo-design", q: "텍스트 프롬프트로 탐지할 대상을 지정하는 탐지 방식은?", options: ["Open-vocabulary 탐지", "Closed-set 탐지", "NMS 기반 탐지", "앵커 기반 탐지"], answer: 0, explain: "== 정답: Open-vocabulary (시각·언어 임베딩 정렬)" },
  { kind: "mc", id: "mlf-q2-yd-3", concept: "yolo-design", q: "DFL(Distribution Focal Loss)의 방식은?", options: ["상자 각 변의 거리를 이산 확률분포로 예측하고 기대값으로 연속 값 추정", "쉬운 배경 샘플 억제", "상자 중심 거리 반영", "두 영상 혼합"], answer: 0, explain: "== 정답: 이산 분포 → 기대값" },
  { kind: "ox", id: "mlf-q2-yd-4", concept: "yolo-design", q: "NMS 프리 탐지는 객체별로 중복 없는 예측을 하여 별도의 NMS 없이 결과를 낸다.", answer: true, explain: "== 정답: O" },

  // yolo-versions
  { kind: "mc", id: "mlf-q2-yv-1", concept: "yolo-versions", q: "앵커 크기를 k-means 군집으로 정하고 배치 정규화를 도입한 버전은?", options: ["YOLOv2", "YOLOv1", "YOLOv8", "YOLOv10"], answer: 0, explain: "== 정답: v2 (Darknet-19)" },
  { kind: "mc", id: "mlf-q2-yv-2", concept: "yolo-versions", q: "일대일+일대다 이중 배정으로 NMS 없는 종단간 추론을 한 버전은?", options: ["YOLOv10", "YOLOv3", "YOLOv5", "YOLOv2"], answer: 0, explain: "== 정답: v10" },
  { kind: "mc", id: "mlf-q2-yv-3", concept: "yolo-versions", q: "Darknet-53(잔차)으로 3개 스케일의 다중 스케일 탐지를 한 버전은?", options: ["YOLOv3", "YOLOv1", "YOLOv7", "YOLO11"], answer: 0, explain: "== 정답: v3" },
  { kind: "mc", id: "mlf-q2-yv-4", concept: "yolo-versions", q: "CIoU 손실과 모자이크 증강을 쓴 버전은?", options: ["YOLOv4", "YOLOv2", "YOLOv9", "YOLOX"], answer: 0, explain: "== 정답: v4 (CSPDarknet53 + SPP/PAN)" },
  { kind: "mc", id: "mlf-q2-yv-5", concept: "yolo-versions", q: "C2f + PAN, 앵커 프리, 탐지·분할·자세·OBB 멀티태스크를 지원한 버전은?", options: ["YOLOv8", "YOLOv5", "YOLOv3", "YOLOv1"], answer: 0, explain: "== 정답: v8 (2023)" },

  // yolov1
  { kind: "short", id: "mlf-q2-y1-1", concept: "yolov1", q: "YOLO v1의 셀 하나당 출력 차원은? (숫자만)", answers: ["30"], explain: "== 정답: 30 = 2 × (x, y, w, h, C) + 20개 부류" },
  { kind: "mc", id: "mlf-q2-y1-2", concept: "yolov1", q: "YOLO v1의 출력 텐서 크기는?", options: ["7×7×30", "7×7×1024", "13×13×125", "448×448×3"], answer: 0, explain: "== 정답: 7×7×30" },
  { kind: "mc", id: "mlf-q2-y1-3", concept: "yolov1", q: "YOLO v1에서 각 셀이 예측하는 경계상자 수는?", options: ["2개", "1개", "5개", "9개"], answer: 0, explain: "== 정답: 2개" },
  { kind: "ox", id: "mlf-q2-y1-4", concept: "yolov1", q: "YOLO v1의 손실함수는 위치, 신뢰도, 분류 오차를 함께 최소화한다.", answer: true, explain: "== 정답: O" },

  // detection-metrics
  { kind: "mc", id: "mlf-q2-dm-1", concept: "detection-metrics", q: "AP(average precision)의 정의는?", options: ["정밀도-재현율 곡선의 면적", "IoU의 평균", "확신도의 최댓값", "정답 상자의 개수"], answer: 0, explain: "== 정답: PR 곡선의 면적, [0, 1], 클수록 우수" },
  { kind: "mc", id: "mlf-q2-dm-2", concept: "detection-metrics", q: "AP를 계산할 때 예측들을 정렬하는 기준은?", options: ["확신도 내림차순", "IoU 오름차순", "상자 넓이", "부류 이름"], answer: 0, explain: "== 정답: 확신도 내림차순" },
  { kind: "ox", id: "mlf-q2-dm-3", concept: "detection-metrics", q: "일반적으로 IoU가 0.5 이상이면 바른 예측(TP)으로 평가한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "mlf-q2-dm-4", concept: "detection-metrics", q: "확신도 임계값을 바꿔도 정밀도와 재현율은 변하지 않는다.", answer: false, explain: "== 정답: X\n임계값에 따라 정밀도·재현율이 변한다." },
];
