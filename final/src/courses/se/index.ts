import type { Course } from "@/lib/types";
import { withSources } from "@/lib/sources";
import { balanceMc } from "@/lib/balance";
import { PDFS, SOURCES } from "./sources";
import { CHAPTERS } from "./chapters";
import { CONCEPTS_1 } from "./concepts-1";
import { CONCEPTS_2 } from "./concepts-2";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";

/**
 * 소프트웨어공학 (5120004-01) — 이의종 교수님 · 기말
 *
 * 받은 자료: #4 Ch4 Requirement Engineering, #5 Ch5 System Modeling,
 * #6 Ch6 Architectural Design, #7 Ch7 Software Testing.
 * 한국어판 슬라이드(Ch4~Ch7)를 따로 받아 assets/se/ko-4~7.pdf 로 붙였다.
 *   앱 안 필기 화면(/ink)에서 Apple Pencil 로 필기할 수 있다.
 * 기말 날짜는 자료에 없어 비워 둔다.
 */
const course: Course = {
  id: "se",
  name: "소프트웨어공학",
  short: "SW공학",
  code: "5120004-01",
  professor: "이의종 교수님",
  examNote: "기말고사 날짜는 받은 자료에 없어요 — 설정에서 직접 정할 수 있어요. 범위: Ch4 요구공학 · Ch5 시스템 모델링 · Ch6 아키텍처 설계 · Ch7 소프트웨어 테스팅.",
  englishExam: false,
  color: "#10b981",
  symbol: "🛠️",
  chapters: CHAPTERS,
  concepts: withSources([...CONCEPTS_1, ...CONCEPTS_2], SOURCES),
  pdfs: PDFS,
  // 받은 한국어판 슬라이드 (Ch4~Ch7) — 영어 원본과 쪽 번호가 같다
  notesPdf: {
    "#4 Ch4 Requirement Engineering": "ko-4.pdf",
    "#5 Ch5 System Modeling": "ko-5.pdf",
    "#6 Ch6 Architectural Design": "ko-6.pdf",
    "#7 Ch7 Software Testing": "ko-7.pdf",
  },
  notesPdfKind: "korean",
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2]),
};

export default course;
