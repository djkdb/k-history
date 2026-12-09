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
import { CONCEPTS_4 } from "./concepts-4";
import { CONCEPTS_5 } from "./concepts-5";
import { QUESTIONS_PDF } from "./questions-pdf";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";
import { QUESTIONS_3 } from "./questions-3";
import { QUESTIONS_4 } from "./questions-4";
import { QUESTIONS_5 } from "./questions-5";

/**
 * 머신러닝 (5119015-01) — 이건명 교수님 · 기말
 *
 * 받은 자료: ML-9 RNN models, ML-10 컴퓨터비전 1~4, ML-11 Transformer(59쪽 판), ML-12 Large Language Model,
 * ML-12 Multimodal Model과 Diffusion Model(15쪽).
 * 기말 날짜는 자료에 없어 비워 둔다.
 */

// RNN · 멀티모달/확산 퀴즈는 원문의 보기 순서(①~④)를 그대로 두고, 서술형을 객관식으로 바꾼 Transformer 퀴즈와 추가 문제는 정답 위치를 섞는다
const fixedQuiz = (id: string) => id.startsWith("mlf-pdf-rnn") || id.startsWith("mlf-pdf-mm");
const PDF_FIXED = QUESTIONS_PDF.filter((q) => fixedQuiz(q.id));
const PDF_TF = QUESTIONS_PDF.filter((q) => !fixedQuiz(q.id));

const course: Course = {
  id: "ml",
  name: "머신러닝",
  short: "머신러닝",
  code: "5119015-01",
  professor: "이건명 교수님",
  examNote: "기말고사 날짜는 받은 자료에 없어요 — 설정에서 직접 정할 수 있어요. 범위: ML-9 RNN · ML-10 컴퓨터 비전 1~4 · ML-11 트랜스포머 · ML-12 거대 언어 모델 · ML-12 멀티모달 모델과 확산 모델.",
  englishExam: false,
  color: "#a855f7",
  symbol: "🤖",
  chapters: CHAPTERS,
  concepts: withSources(withEasy([...CONCEPTS_1, ...CONCEPTS_2, ...CONCEPTS_3, ...CONCEPTS_4, ...CONCEPTS_5], EASY), SOURCES),
  pdfs: PDFS,
  // 강의 슬라이드가 대부분 한국어라 원본 그대로 앱 안에서 필기한다.
  // Transformer 는 self-attention 그림이 한 칸씩 늘어나는 애니메이션 쪽(12~18쪽)을 빼고 완성된 19쪽만 남겼다.
  notesPdf: {
    "ML-9 딥러닝 - RNN models": "ml-1.pdf",
    "ML-10 컴퓨터비전-1": "ml-2.pdf",
    "ML-10 컴퓨터비전-2": "ml-3.pdf",
    "ML-10 컴퓨터비전-3": "ml-4.pdf",
    "ML-10 컴퓨터비전-4": "ml-5.pdf",
    "ML-11 Transformer": "ml-6.pdf",
    "ML-12 Large Language Model": "ml-7.pdf",
    "ML-12 Multimodal Model과 Diffusion Model": "ml-8.pdf",
  },
  notesPdfKind: "slides",
  // [원래 쪽 i(0부터) → 필기 PDF 쪽]
  notesPdfPages: {
    "ML-11 Transformer": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
  },
  questions: [...PDF_FIXED, ...balanceMc([...PDF_TF, ...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3, ...QUESTIONS_4, ...QUESTIONS_5])],
};

export default course;
