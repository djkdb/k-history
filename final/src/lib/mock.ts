import { KEY } from "./course-id";
import { COURSE, questionsOfChapter } from "./course";
import type { Response } from "./grade";
import { pickMock, seededShuffle } from "./quiz";
import type { Question } from "./types";
import { inSet, type QSet } from "./qset";

/**
 * 풀고 있는 모의고사 한 판.
 *
 * 화면을 새로고침하거나 잠깐 다른 앱에 다녀와도 답안이 사라지지 않게
 * 이 기기에 적어 둔다. 제출하면 기록(store)으로 옮기고 지운다.
 */
export interface MockRun {
  startedAt: number;
  qids: string[];
  responses: Record<string, Response>;
  finished?: boolean;
  /** 기말 형식 시험 연습 — 제한 시간(분)이 있고, 서술형은 제출 뒤 스스로 채점한다 */
  format?: "final";
  minutes?: number;
  /** 문제마다 바로 채점·해설 (퀴즈처럼) — 시간 제한 없음, 서술형은 그 자리에서 스스로 채점 */
  instant?: boolean;
}

const K = `${KEY}:mock-run`;

export function readMock(): MockRun | null {
  try {
    const raw = localStorage.getItem(K);
    return raw ? (JSON.parse(raw) as MockRun) : null;
  } catch {
    return null;
  }
}

export function writeMock(run: MockRun) {
  try {
    localStorage.setItem(K, JSON.stringify(run));
  } catch {
    /* 못 적어도 이번 화면에서는 이어진다 */
  }
}

export function clearMock() {
  try {
    localStorage.removeItem(K);
  } catch {
    /* 무시 */
  }
}

/**
 * 새 모의고사. 서술·계산(스스로 채점) 문항은 넣지 않는다 — 시험지처럼 한꺼번에 채점해야 해서.
 * set 을 주면 그 모음(강의 PDF 퀴즈 등)에서만 뽑는다.
 */
/**
 * 기말 형식 시험 연습 (COURSE.examFormat) — 종류별 문항 수를 맞추고, 종류마다 장별로 고루 뽑는다.
 * 시험지처럼 객관식(한 개·모두 고르기 섞어서) → 단답식 → 서술형 순서로 낸다.
 */
export function newFinalExam(instant = false): MockRun | null {
  const f = COURSE.examFormat;
  if (!f) return null;
  const startedAt = Date.now();
  const seed = startedAt % 2147483647;
  const pick = (kind: Question["kind"], n: number, s: number) =>
    pickMock(COURSE.chapters.map((c) => questionsOfChapter(c.id).filter((q) => q.kind === kind)), n, s);
  const objective = seededShuffle([...pick("mc", f.mc, seed), ...pick("multi", f.multi, seed + 11)], seed + 23);
  const qs = [...objective, ...pick("short", f.short, seed + 37), ...pick("open", f.open, seed + 53)];
  const run: MockRun = { startedAt, qids: qs.map((q) => q.id), responses: {}, format: "final", ...(instant ? { instant: true } : { minutes: f.minutes }) };
  writeMock(run);
  return run;
}

export function newMock(size: number, set: QSet = "all"): MockRun {
  const startedAt = Date.now();
  const byCh = COURSE.chapters.map((c) => questionsOfChapter(c.id).filter((q) => q.kind !== "open" && inSet(q, set)));
  const qs = pickMock(byCh, size, startedAt % 2147483647);
  const run = { startedAt, qids: qs.map((q) => q.id), responses: {} };
  writeMock(run);
  return run;
}
