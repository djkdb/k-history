/** 개념 카드마다 강의 PDF 어디(쪽 범위)에서 왔는가 — PDF 뷰어의 쪽 번호 기준. 점진적으로 쌓이는 슬라이드는 묶어서 범위로 적었다. */
import type { PdfRef } from "@/lib/types";

const F = [
  "IIR 8. Evaluation & Result Summaries (08eval)",
  "IIR 9. Relevance Feedback & Query Expansion (09expand)",
  "IIR 19 · 21. Ads & PageRank (10-Merged)",
  "IIR 13 · 14 · 15. Classification (11-Merged)",
  "IIR 16 · 17. Clustering (12-Merged)",
  "13. RAG",
] as const;

export const PDFS: string[] = [...F];

const r = (f: number, from: number, to = from): PdfRef => ({ file: F[f], from, to });

export const SOURCES: Record<string, PdfRef[]> = {
  // eval
  "user-happiness": [r(0, 15, 40)],
  "relevance-info-need": [r(0, 41, 62)],
  "precision-recall": [r(0, 64, 74)],
  "f-measure": [r(0, 75, 87), r(0, 101, 110)],
  "accuracy-useless": [r(0, 88, 100), r(0, 111)],
  "ranked-evaluation": [r(0, 113, 140)],
  "benchmarks": [r(0, 142, 171)],
  "kappa": [r(0, 172, 199)],
  "large-engine-eval": [r(0, 200, 225)],
  "result-summaries": [r(0, 227, 274)],
  "topk-tiered": [r(0, 6, 8)],
  // expand
  "improve-recall": [r(1, 21, 39)],
  "relevance-feedback": [r(1, 41, 66)],
  "rocchio-feedback": [r(1, 68, 110)],
  "rf-assumptions": [r(1, 111, 142)],
  "rf-problems-pseudo": [r(1, 143, 165)],
  "query-expansion": [r(1, 167, 209)],
  // web
  "search-ads-history": [r(2, 3, 7)],
  "ad-ranking-auction": [r(2, 8, 12)],
  "ads-win-win": [r(2, 13, 16)],
  "citation-analysis": [r(2, 19, 22)],
  "random-walk-markov": [r(2, 24, 28)],
  "teleport-ergodic": [r(2, 29, 35), r(2, 52)],
  "pagerank-power": [r(2, 36, 48), r(2, 53)],
  "pagerank-issues": [r(2, 49), r(2, 55)],
  // cls
  "text-classification": [r(3, 4, 8)],
  "classification-methods": [r(3, 9, 11)],
  "naive-bayes": [r(3, 13, 17)],
  "nb-estimation": [r(3, 18, 24)],
  "nb-example": [r(3, 25, 27)],
  "nb-complexity": [r(3, 28)],
  "micro-macro": [r(3, 30, 32)],
  "vector-space-classification": [r(3, 35, 39)],
  "rocchio-classification": [r(3, 41, 48)],
  "knn": [r(3, 50, 57)],
  "svm": [r(3, 60, 65)],
  // clu
  "clustering-def": [r(4, 4, 5), r(4, 9)],
  "cluster-hypothesis": [r(4, 7, 8)],
  "flat-hier-hard-soft": [r(4, 10, 12)],
  "kmeans": [r(4, 14, 41)],
  "kmeans-convergence": [r(4, 42, 47)],
  "cluster-evaluation": [r(4, 49, 55)],
  "hac": [r(4, 58, 64)],
  "cluster-similarity": [r(4, 65, 87)],
  // rag
  "rag-why": [r(5, 3, 5)],
  "rag-vs-ft-lc": [r(5, 6)],
  "rag-pipeline": [r(5, 7, 16)],
  "rag-failures-bm25-dense": [r(5, 17, 20)],
  "bi-cross-encoder": [r(5, 21, 23)],
  "hybrid-rrf": [r(5, 24)],
  "colbert": [r(5, 25, 27)],
  "ann-hnsw": [r(5, 28, 29)],
  "rag-evaluation": [r(5, 30, 32)],
};
