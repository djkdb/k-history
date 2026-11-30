import type { Course } from "@/lib/types";
import { withSources } from "@/lib/sources";
import { balanceMc } from "@/lib/balance";
import { PDFS, SOURCES } from "./sources";
import { CHAPTERS } from "./chapters";
import { CONCEPTS_1 } from "./concepts-1";
import { CONCEPTS_2 } from "./concepts-2";
import { CONCEPTS_3 } from "./concepts-3";
import { CONCEPTS_4 } from "./concepts-4";
import { CONCEPTS_5 } from "./concepts-5";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";
import { QUESTIONS_3 } from "./questions-3";
import { QUESTIONS_4 } from "./questions-4";
import { QUESTIONS_5 } from "./questions-5";

/**
 * 컴퓨터시스템개론 (5118003-02) — 최경주 교수님 · 기말
 *
 * 받은 자료: CS 04-4 동기화, 05-1 ~ 05-4 네트워크·인터넷·WWW·인터넷 프로토콜,
 * 06-1 · 06-2 자료구조, 07 알고리즘, 08 프로그래밍언어, 09 소프트웨어공학, 10 데이터베이스.
 * 기말 날짜는 자료에 없어 비워 둔다.
 */
const course: Course = {
  id: "cs",
  name: "컴퓨터시스템개론",
  short: "컴시개",
  code: "5118003-02",
  professor: "최경주 교수님",
  examNote: "기말고사 날짜는 받은 자료에 없어요 — 설정에서 직접 정할 수 있어요. 범위: 04-4 동기화 · 05 네트워크·인터넷·WWW·TCP/IP · 06 자료구조 · 07 알고리즘 · 08 프로그래밍 언어 · 09 소프트웨어공학 · 10 데이터베이스.",
  englishExam: false,
  color: "#f59e0b",
  symbol: "🖥️",
  chapters: CHAPTERS,
  concepts: withSources([...CONCEPTS_1, ...CONCEPTS_2, ...CONCEPTS_3, ...CONCEPTS_4, ...CONCEPTS_5], SOURCES),
  pdfs: PDFS,
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3, ...QUESTIONS_4, ...QUESTIONS_5]),
};

export default course;
