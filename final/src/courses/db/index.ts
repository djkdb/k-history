import type { Course } from "@/lib/types";
import { withSources } from "@/lib/sources";
import { balanceMc } from "@/lib/balance";
import { PDFS, SOURCES } from "./sources";
import { CHAPTERS } from "./chapters";
import { withEasy } from "@/lib/easy";
import { EASY } from "./easy";
import { CONCEPTS_1 } from "./concepts-1";
import { CONCEPTS_2 } from "./concepts-2";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";

/**
 * 데이터베이스시스템 (5118026-02) — Yoon Suk Kang 교수님 · 기말
 *
 * 받은 자료: Lecture 7 FD & Normalization, Lecture 8 Disk Storage & File Structure,
 * Lecture 9 Indexing, Lecture 10 Query Processing & Optimization,
 * Practice Ubuntu + MySQL, 12주차 실습 Ch03 SQL 기초 ①(SELECT·집계·GROUP BY).
 * 기말 날짜는 자료에 없어 비워 둔다 (지어내지 않는다).
 */
const course: Course = {
  id: "db",
  name: "데이터베이스시스템",
  short: "DB",
  code: "5118026-02",
  professor: "Yoon Suk Kang 교수님",
  examNote: "기말고사 날짜는 받은 자료에 없어요 — 설정에서 직접 정할 수 있어요. (중간 때처럼 시험지는 영어일 수 있어 영어 용어를 함께 둡니다.)",
  englishExam: true,
  color: "#0ea5e9",
  symbol: "🗄️",
  chapters: CHAPTERS,
  concepts: withSources(withEasy([...CONCEPTS_1, ...CONCEPTS_2], EASY), SOURCES),
  pdfs: PDFS,
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2]),
};

export default course;
