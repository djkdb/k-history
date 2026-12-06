import type { Course } from "@/lib/types";
import { withSources } from "@/lib/sources";
import { balanceMc } from "@/lib/balance";
import { PDFS, SOURCES } from "./sources";
import { CHAPTERS } from "./chapters";
import { withEasy } from "@/lib/easy";
import { EASY } from "./easy";
import { CONCEPTS_1 } from "./concepts-1";
import { CONCEPTS_2 } from "./concepts-2";
import { CONCEPTS_3 } from "./concepts-3";
import { QUESTIONS_1 } from "./questions-1";
import { QUESTIONS_2 } from "./questions-2";
import { QUESTIONS_3 } from "./questions-3";

/**
 * 데이터베이스시스템 (5118026-02) — Yoon Suk Kang 교수님 · 기말
 *
 * 받은 자료: Lecture 7 FD & Normalization, Lecture 8 Disk Storage & File Structure,
 * Lecture 9 Indexing, Lecture 10 Query Processing & Optimization,
 * Practice Ubuntu + MySQL, 12주차 실습 Ch03 SQL 기초 ①(SELECT·집계·GROUP BY),
 * Lecture 11 Transactions, 14주차 실습 Lab #5·#6 DDL과 DML.
 * 강의 PDF(7~11강)는 슬라이드 글을 그 자리에서 한국어로 옮긴 판(ko-*.pdf)을 싣고 /ink 에서 필기한다.
 * 기말 날짜는 자료에 없어 비워 둔다 (지어내지 않는다).
 */
/**
 * 교수님이 기말은 이론 위주로 나온다고 하셔서 실습 내용(MySQL 실습·SQL 기초·DDL/DML)은 뺀다.
 * PDF 는 pdfs 에서 지우면 필기 문서 열쇠(k<n>)가 밀리므로 hiddenPdfs 로 감추기만 한다.
 */
const DROP_CHAPTERS = new Set(["lab", "ddl"]);
const CONCEPTS = withSources(withEasy([...CONCEPTS_1, ...CONCEPTS_2, ...CONCEPTS_3], EASY), SOURCES).filter((c) => !DROP_CHAPTERS.has(c.chapter));
const KEEP = new Set(CONCEPTS.map((c) => c.id));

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
  chapters: CHAPTERS.filter((c) => !DROP_CHAPTERS.has(c.id)),
  concepts: CONCEPTS,
  pdfs: PDFS,
  hiddenPdfs: ["Practice. Ubuntu on VirtualBox → MySQL", "Ch03. SQL 기초 ① (12주차 실습)", "Lab #5·#6. DDL과 DML (14주차 실습)"],
  notesPdf: {
    "Lecture 7. Functional Dependencies and Normalization": "ko-7.pdf",
    "Lecture 8. Disk Storage and File Structure": "ko-8.pdf",
    "Lecture 9. Indexing Structures for Data Files": "ko-9.pdf",
    "Lecture 10. Query Processing and Optimization": "ko-10.pdf",
    "Ch03. SQL 기초 ① (12주차 실습)": "lab-12.pdf",
    "Lecture 11. Transactions": "ko-11.pdf",
    "Lab #5·#6. DDL과 DML (14주차 실습)": "lab-14.pdf",
  },
  notesPdfKind: "korean",
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3].filter((q) => KEEP.has(q.concept))),
};

export default course;
