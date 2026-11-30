/** 개념 카드마다 강의 PDF 어디(쪽 범위)에서 왔는가 — 슬라이드 제목과 본문을 대조해 정했다. */
import type { PdfRef } from "@/lib/types";

const F = [
  "Lecture 7. Functional Dependencies and Normalization",
  "Lecture 8. Disk Storage and File Structure",
  "Lecture 9. Indexing Structures for Data Files",
  "Lecture 10. Query Processing and Optimization",
  "Practice. Ubuntu on VirtualBox → MySQL",
  "Ch03. SQL 기초 ① (12주차 실습)",
] as const;

export const PDFS: string[] = [...F];

const r = (f: number, from: number, to = from): PdfRef => ({ file: F[f], from, to });

export const SOURCES: Record<string, PdfRef[]> = {
  "design-guidelines": [r(0, 3, 5)],
  "update-anomalies": [r(0, 7, 8)],
  "null-spurious": [r(0, 9, 10)],
  "functional-dependency": [r(0, 12, 15)],
  "armstrong": [r(0, 16, 19)],
  "trivial-fd": [r(0, 20)],
  "normalization-overview": [r(0, 22)],
  "first-nf": [r(0, 23, 26)],
  "second-nf": [r(0, 27, 28)],
  "third-nf": [r(0, 29, 31)],
  "bcnf": [r(0, 32, 33), r(0, 37)],
  "decomposition-properties": [r(0, 34, 36)],
  "mvd-4nf": [r(0, 39, 43)],
  "nf-summary": [r(0, 44)],
  "physical-db-challenge": [r(1, 3, 6)],
  "hdd-ssd": [r(1, 7, 10)],
  "block-io-buffering": [r(1, 12, 13)],
  "buffer-manager": [r(1, 14, 15)],
  "record-length": [r(1, 16, 18)],
  "blocking-factor": [r(1, 19)],
  "spanned-unspanned": [r(1, 20, 21)],
  "file-organization": [r(1, 23, 28)],
  "indexing": [r(2, 3, 4)],
  "clustered-index": [r(2, 5, 7)],
  "secondary-index": [r(2, 8, 11)],
  "multilevel-index": [r(2, 12, 15)],
  "btree-structure": [r(2, 17, 19)],
  "btree-height-search": [r(2, 20, 24)],
  "btree-insert": [r(2, 25, 34)],
  "btree-delete": [r(2, 35, 42)],
  "query-processing-steps": [r(3, 3, 5)],
  "external-sorting": [r(3, 6, 19)],
  "select-algorithms": [r(3, 21, 26)],
  "join-algorithms": [r(3, 27, 40)],
  "project-set-aggregate": [r(3, 41, 44)],
  "query-tree": [r(3, 46, 49)],
  "heuristic-rules": [r(3, 50, 55)],
  "cost-based-optimization": [r(3, 56, 57)],
  "mysql-ubuntu": [r(4, 2, 10)],
  "mysql-errors": [r(4, 11)],
  "sql-overview-order": [r(5, 8, 11), r(5, 22)],
  "sql-where": [r(5, 12, 17)],
  "sql-orderby": [r(5, 18)],
  "sql-aggregate": [r(5, 19)],
  "sql-groupby-having": [r(5, 20, 21)],
};
