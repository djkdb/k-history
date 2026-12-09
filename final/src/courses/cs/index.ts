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
import { QUESTIONS_6 } from "./questions-6";

/**
 * 컴퓨터시스템개론 (5118003-02) — 최경주 교수님 · 기말
 *
 * 받은 자료: CS 04-4 동기화, 05-1 ~ 05-4 네트워크·인터넷·WWW·인터넷 프로토콜,
 * 06-1 · 06-2 자료구조, 07 알고리즘, 08 프로그래밍언어, 09 소프트웨어공학, 10 데이터베이스.
 * 기말 날짜는 자료에 없어 비워 둔다.
 */
/**
 * 시험에 안 나온다고 하신 부분 — 06-1 배열 · 구조체와 포인터 · 리스트,
 * 07 Part 2 반복 구조 · 순차 검색 · 정렬된 데이터에서의 순차 검색, 07 Part 3 팩토리얼(27~29쪽) · 재귀로 표현한 이진 검색(35쪽).
 * 12/09 교수님 공지(시험 12/10 19:30~20:30, 104호, 범위 운영체제 Part4~ 수업 시간에 배운 내용)를 따른다.
 * 개념·문제·듣기에서 뺀다.
 */
const OUT = new Set(["array", "struct-pointer", "list", "loop-structure", "sequential-search"]);
/** 남은 개념 안에서 빠진 부분만 묻는 문제 */
const OUT_Q = new Set(["cs-q-bs-6", "cs-q-rc2-2", "cs-q-rc2-3"]); // 재귀 이진 검색 · 팩토리얼
const CONCEPTS = withSources([...CONCEPTS_1, ...CONCEPTS_2, ...CONCEPTS_3, ...CONCEPTS_4, ...CONCEPTS_5], SOURCES).filter((c) => !OUT.has(c.id));

const course: Course = {
  id: "cs",
  name: "컴퓨터시스템개론",
  short: "컴시개",
  code: "5118003-02",
  professor: "최경주 교수님",
  examDate: "2026-12-10",
  // 교수님 시험 형식 (체감): 약 50문제 — 객관식 60%(7지선다 '모두 고르시오' 포함) · 단답식 30% · 서술형 10%, 시험 시간 1시간
  examFormat: {
    mc: 24,
    multi: 6,
    short: 15,
    open: 5,
    minutes: 60,
    note: "실제 시험처럼 50문제 — 객관식 60%(7지선다 '모두 고르시오' 포함) · 단답식 30% · 서술형 10%, 1시간(12/10 19:30~20:30과 같은 길이).",
  },
  examNote: "교수님 공지(12/09): 12월 10일(목) 오후 7:30~8:30, 104호 — 7:20까지 입실. 휴대폰·스마트워치·이어폰은 전원을 끄고 가방은 교실 밖에, 버튼 없는 옷. 범위: 운영체제 Part4(04-4 동기화)부터 수업 시간에 배운 내용 — 05 네트워크·인터넷·WWW·TCP/IP · 06 자료구조 · 07 알고리즘 · 08 프로그래밍 언어 · 09 소프트웨어공학 · 10 데이터베이스. (제외: 06 배열·구조체와 포인터·리스트, 07 순차 검색·팩토리얼·반복 구조·재귀로 표현한 이진 검색)",
  englishExam: false,
  color: "#f59e0b",
  symbol: "🖥️",
  chapters: CHAPTERS,
  concepts: CONCEPTS,
  pdfs: PDFS,
  // 강의 슬라이드가 이미 한국어라 원본 그대로 앱 안에서 필기한다 (애니메이션 겹침 쪽 없음)
  notesPdf: {
    "CS 04-4. 프로세스 간 자원경쟁과 동기화": "cs-1.pdf",
    "CS 05-1. 네트워크 기초와 통신 원리": "cs-2.pdf",
    "CS 05-2. 인터넷": "cs-3.pdf",
    "CS 05-3. WWW": "cs-4.pdf",
    "CS 05-4. 인터넷 프로토콜": "cs-5.pdf",
    "CS 06-1. 기본 자료구조와 저장 방식": "cs-6.pdf",
    "CS 06-2. 자료구조의 설계와 추상화": "cs-7.pdf",
    "CS 07. 알고리즘": "cs-8.pdf",
    "CS 08. 프로그래밍언어": "cs-9.pdf",
    "CS 09. 소프트웨어공학": "cs-10.pdf",
    "CS10. 데이터베이스": "cs-11.pdf",
  },
  notesPdfKind: "slides",
  // 필기 화면에서 시험 범위 밖 쪽을 감춘다 (원래 쪽 번호 그대로 — 파트 표지·정리 쪽은 둔다)
  notesPdfSkip: {
    "CS 06-1. 기본 자료구조와 저장 방식": [5, 6, 7, 8, 9, 10, 11, 12], // 배열 · 구조체 · 포인터 · 리스트
    "CS 07. 알고리즘": [12, 13, 14, 15, 16, 17, 27, 28, 29, 35], // 반복 구조 · 순차 검색 · 팩토리얼 · 재귀로 표현한 이진 검색
  },
  questions: balanceMc([...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3, ...QUESTIONS_4, ...QUESTIONS_5, ...QUESTIONS_6].filter((q) => !OUT.has(q.concept) && !OUT_Q.has(q.id))),
  skipListen: ["배열과 연결 리스트", "배열과 주소 계산", "2차원 배열과 행 우선", "구조체, 패딩, 포인터, 노드", "연속형 리스트와 연결 리스트", "순차 검색"],
};

export default course;
