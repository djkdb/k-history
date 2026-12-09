import type { Chapter } from "@/lib/types";

export const CHAPTERS: Chapter[] = [
  { id: "rnn", title: "RNN 모델", en: "Recurrent Neural Networks", source: "ML-9 딥러닝 - RNN models", blurb: "서열 데이터, RNN의 구조와 입출력 대응 형태, BPTT, 기울기 소실·폭발, LSTM·GRU의 게이트, 양방향 LSTM, 상태공간 모델과 Mamba" },
  { id: "cv1", title: "컴퓨터 비전 I — 영상 처리 기초", en: "Computer Vision I", source: "ML-10 컴퓨터비전-1", blurb: "컴퓨터 비전 vs 영상 처리, 주요 과제, 불변성·등변성, 에일리어싱·가우시안 평활화, 히스토그램 평활화, 색상 공간, 컨볼루션과 출력 크기, 기하 변환·보간, 오츠 이진화, 형태학, 피라미드, 적분 영상, Sobel·Canny, 전처리·데이터 증강" },
  { id: "cv2", title: "컴퓨터 비전 II — 고전적 특징", en: "Computer Vision II", source: "ML-10 컴퓨터비전-2", blurb: "특징점과 해리스 코너, 특징 기술자, SIFT(128차원)·HOG, 호모그래피와 RANSAC, BoVW·공간 피라미드, 고전적 파이프라인의 한계" },
  { id: "cv3", title: "컴퓨터 비전 III — 객체 탐지", en: "Computer Vision III", source: "ML-10 컴퓨터비전-3", blurb: "탐지기의 출력·앵커, IoU·GIoU·DIoU·CIoU, NMS, 다중 스케일·FPN, 2단계 탐지(R-CNN·Fast·Faster R-CNN, RPN, RoI 풀링/Align), 1단계 탐지(SSD·RetinaNet·focal loss)" },
  { id: "cv4", title: "컴퓨터 비전 IV — YOLO", en: "Computer Vision IV", source: "ML-10 컴퓨터비전-4", blurb: "백본·넥·헤드, CSPNet·ELAN·GELAN·SPPF·C2PSA, FPN·PAN, 앵커 기반/프리, NMS 프리, YOLO 버전별 특징, YOLOv1 출력 7×7×30, IoU·확신도·AP" },
  { id: "tf", title: "트랜스포머", en: "Transformer", source: "ML-11 Transformer", blurb: "시퀀스 변환과 RNN·Seq2Seq의 한계, 어텐션(Q·K·V), 스케일드 내적 어텐션, 멀티헤드·셀프·교차 어텐션, FFN·잔차·정규화, 위치 인코딩·RoPE, 인코더형·디코더형·인코더-디코더형, ViT, 토큰화·디코딩" },
  { id: "llm", title: "거대 언어 모델", en: "Large Language Models", source: "ML-12 Large Language Model", blurb: "언어 모델과 창발적 능력, 사전학습·정렬, n-그램→신경망→트랜스포머, 자기회귀 분해, BPE·WordPiece·SentencePiece, 소프트맥스·교차 엔트로피·퍼플렉시티, 강화학습·MDP, SFT·보상 모델·RLHF·DPO, PEFT·LoRA, 디코딩(온도·top-k·top-p)" },
  { id: "mmdm", title: "멀티모달 모델과 확산 모델", en: "Multimodal Models & Diffusion Models", source: "ML-12 Multimodal Model과 Diffusion Model", blurb: "멀티모달 LLM(인코더·커넥터·생성기), CLIP과 대조 학습, Next-GPT(projection·특정 토큰), 확산 모델, 전방향 확산·역방향 잡음제거, DDPM(잡음 추정)" },
];
