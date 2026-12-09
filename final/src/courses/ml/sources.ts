/** 개념 카드마다 강의 PDF 어디(쪽 범위)에서 왔는가 — PDF 뷰어의 쪽 번호 기준, 슬라이드 제목과 대조해 정했다. */
import type { PdfRef } from "@/lib/types";

const F = [
  "ML-9 딥러닝 - RNN models",
  "ML-10 컴퓨터비전-1",
  "ML-10 컴퓨터비전-2",
  "ML-10 컴퓨터비전-3",
  "ML-10 컴퓨터비전-4",
  "ML-11 Transformer",
  "ML-12 Large Language Model",
  "ML-12 Multimodal Model과 Diffusion Model",
] as const;

export const PDFS: string[] = [...F];

const r = (f: number, from: number, to = from): PdfRef => ({ file: F[f], from, to });

export const SOURCES: Record<string, PdfRef[]> = {
  // rnn
  "sequence-data": [r(0, 3, 4)],
  "rnn-structure": [r(0, 5, 7)],
  "rnn-io-types": [r(0, 8)],
  "bptt": [r(0, 9, 13)],
  "rnn-gradient": [r(0, 14, 19)],
  "lstm": [r(0, 20, 22)],
  "gru": [r(0, 23, 24)],
  "bilstm": [r(0, 25)],
  "ssm-mamba": [r(0, 26, 29)],
  // cv1
  "cv-vs-ip": [r(1, 3), r(1, 8, 9)],
  "cv-tasks": [r(1, 4, 5)],
  "invariance-equivariance": [r(1, 6, 7)],
  "sampling-smoothing": [r(1, 10, 11), r(1, 14)],
  "histogram-color": [r(1, 12, 13)],
  "convolution-filter": [r(1, 15, 16)],
  "conv-output-size": [r(1, 17)],
  "geometric-transform": [r(1, 18), r(1, 20)],
  "otsu-morphology": [r(1, 19), r(1, 21, 22)],
  "pyramid-integral": [r(1, 23, 24)],
  "edge-detection": [r(1, 25, 27)],
  "preprocess-augment": [r(1, 28, 29)],
  // cv2
  "keypoint-harris": [r(2, 3, 5)],
  "feature-descriptor": [r(2, 6)],
  "sift": [r(2, 7, 12)],
  "hog": [r(2, 13, 16)],
  "homography-ransac": [r(2, 17, 20)],
  "bovw-classic-limits": [r(2, 21, 23)],
  // cv3
  "detector-output-anchor": [r(3, 3)],
  "iou-family": [r(3, 4, 6)],
  "nms": [r(3, 7, 9)],
  "multiscale-fpn": [r(3, 10, 11)],
  "two-stage": [r(3, 12, 13)],
  "faster-rcnn": [r(3, 14, 17)],
  "one-stage": [r(3, 18, 22)],
  // cv4
  "yolo-overview": [r(4, 3, 5), r(4, 47, 48)],
  "yolo-backbone": [r(4, 6, 16)],
  "yolo-neck": [r(4, 17, 21)],
  "yolo-design": [r(4, 22, 30)],
  "yolo-versions": [r(4, 31)],
  "yolov1": [r(4, 32, 39)],
  "detection-metrics": [r(4, 43, 46)],
  // tf
  "seq2seq-limits": [r(5, 3, 5)],
  "bahdanau-attention": [r(5, 6)],
  "attention-qkv": [r(5, 7, 9)],
  "scaled-dot-product": [r(5, 20, 23)],
  "self-attention": [r(5, 10, 19), r(5, 22, 24)],
  "multi-head": [r(5, 25, 30)],
  "cross-attention": [r(5, 31, 33)],
  "transformer-block": [r(5, 34, 37)],
  "positional-encoding": [r(5, 38, 40)],
  "attention-cost": [r(5, 42)],
  "transformer-types": [r(5, 43, 51)],
  "vit-multimodal": [r(5, 52, 54)],
  "tokenize-decode": [r(5, 55, 57)],
  // llm
  "lm-llm": [r(6, 3, 4), r(6, 6, 7)],
  "llm-stages": [r(6, 5), r(6, 26, 27), r(6, 31)],
  "lm-history": [r(6, 8, 10)],
  "autoregressive": [r(6, 11, 12)],
  "tokenization": [r(6, 13, 15)],
  "tokenizer-variants": [r(6, 16, 19)],
  "embedding-softmax": [r(6, 20, 23)],
  "ce-perplexity": [r(6, 24, 25)],
  "causal-masked-lm": [r(6, 28, 30)],
  "rl-basics": [r(6, 32, 35)],
  "sft-reward": [r(6, 36, 37)],
  "alignment-methods": [r(6, 38, 42)],
  "peft-lora": [r(6, 43, 47)],
  "llm-decoding": [r(6, 48, 50)],
  // mmdm — ML-12 Multimodal Model과 Diffusion Model
  "multimodal-llm": [r(7, 3)],
  "clip": [r(7, 4, 5)],
  "next-gpt": [r(7, 6, 7)],
  "diffusion-model": [r(7, 8)],
  "diffusion-process": [r(7, 9, 11)],
  "ddpm": [r(7, 12)],
};
