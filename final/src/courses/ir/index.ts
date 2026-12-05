import type { Course } from "@/lib/types";
import { withSources } from "@/lib/sources";
import { balanceMc } from "@/lib/balance";
import { withEasy } from "@/lib/easy";
import { EASY } from "./easy";
import { PDFS, SOURCES } from "./sources";
import { CHAPTERS } from "./chapters";
import { CONCEPTS_1 } from "./concepts-1";
import { CONCEPTS_2 } from "./concepts-2";
import { CONCEPTS_3 } from "./concepts-3";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";
import { QUESTIONS_3 } from "./questions-3";
import { KO_PAGES } from "./ko-pages";

/**
 * 정보검색 (5119006-01) — 기말
 *
 * 받은 자료: IIR 8 평가, IIR 9 적합성 피드백·질의 확장, IIR 19·21 광고·PageRank(묶음),
 * IIR 13·14·15 분류(묶음), IIR 16·17 군집화(묶음), 13. RAG.
 * 기말 날짜는 자료에 없어 비워 둔다.
 * 강의 PDF는 슬라이드 글을 그 자리에서 한국어로 옮기고, 겹치는 애니메이션(빌드업) 쪽을 뺀 판(ko-*.pdf)을
 * 싣고 /ink 에서 필기한다 — 개념 카드의 원본 쪽 번호는 KO_PAGES 로 한국어판 쪽으로 옮긴다.
 */
const course: Course = {
  id: "ir",
  name: "정보검색",
  short: "정보검색",
  code: "5119006-01",
  examNote: "기말고사 날짜는 받은 자료에 없어요 — 설정에서 직접 정할 수 있어요. 범위: IIR 8 평가 · IIR 9 적합성 피드백·질의 확장 · 웹 광고·PageRank · 텍스트 분류(NB·Rocchio·kNN·SVM) · 군집화(K-means·HAC) · RAG.",
  englishExam: true,
  color: "#f43f5e",
  symbol: "🔎",
  chapters: CHAPTERS,
  concepts: withSources(withEasy([...CONCEPTS_1, ...CONCEPTS_2, ...CONCEPTS_3], EASY), SOURCES),
  pdfs: PDFS,
  notesPdf: {
    "IIR 8. Evaluation & Result Summaries (08eval)": "ko-8.pdf",
    "IIR 9. Relevance Feedback & Query Expansion (09expand)": "ko-9.pdf",
    "IIR 19 · 21. Ads & PageRank (10-Merged)": "ko-10.pdf",
    "IIR 13 · 14 · 15. Classification (11-Merged)": "ko-11.pdf",
    "IIR 16 · 17. Clustering (12-Merged)": "ko-12.pdf",
    "13. RAG": "ko-13.pdf",
  },
  notesPdfKind: "korean",
  notesPdfPages: KO_PAGES,
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3]),
};

export default course;
