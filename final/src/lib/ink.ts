import { openDB, type IDBPDatabase } from "idb";
import { BASE } from "@/lib/base";
import { KEY } from "@/lib/course-id";
import type { Course } from "@/lib/types";

/**
 * 슬라이드 위 손글씨(Apple Pencil 등) 저장.
 *
 * 쪽마다 획 목록을 IndexedDB 에 둔다 — 열쇠 "<문서>#<쪽>" (문서 = "k<PDF 번호>"). 좌표는 쪽 너비·높이에
 * 대한 0~1 비율이라 화면 크기나 확대가 바뀌어도 같은 자리에 그려진다.
 * 기록 코드(다른 기기로 옮기기)에는 싣지 않는다 — 획은 커서 이 기기에만 남는다.
 *
 * ⚠️ 저장소 이름과 문서 열쇠("k<번호>")는 배포 뒤 바꾸지 말 것.
 *    바꾸면 써 둔 필기를 찾지 못한다.
 */

export type InkTool = "pen" | "hl";

export interface Stroke {
  /** 펜 · 형광펜 */
  t: InkTool;
  /** 색 (#rrggbb) */
  c: string;
  /** 굵기 — 쪽 너비의 천분율 */
  w: number;
  /** [x, y, 압력] — x·y 는 0~1 비율, 압력 0~1 */
  p: [number, number, number][];
}

const DB_NAME = `${KEY}-ink`;
const STORE = "pages";

let dbp: Promise<IDBPDatabase> | null = null;
function db() {
  dbp ??= openDB(DB_NAME, 1, {
    upgrade(d) {
      if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
    },
  });
  return dbp;
}

export async function loadInk(doc: string, page: number): Promise<Stroke[]> {
  try {
    return ((await (await db()).get(STORE, `${doc}#${page}`)) as Stroke[] | undefined) ?? [];
  } catch {
    return [];
  }
}

export async function saveInk(doc: string, page: number, strokes: Stroke[]): Promise<void> {
  try {
    const d = await db();
    if (strokes.length) await d.put(STORE, strokes, `${doc}#${page}`);
    else await d.delete(STORE, `${doc}#${page}`);
  } catch {
    /* 저장이 막힌 브라우저(사생활 보호 창 등) — 화면에는 남는다 */
  }
}

/** 이 문서에서 필기가 있는 쪽 번호들 */
export async function inkedPages(doc: string): Promise<number[]> {
  try {
    const keys = (await (await db()).getAllKeys(STORE)) as string[];
    return keys
      .filter((k) => k.startsWith(`${doc}#`))
      .map((k) => Number(k.slice(doc.length + 1)))
      .sort((a, b) => a - b);
  } catch {
    return [];
  }
}

/**
 * 필기할 수 있는 문서는 한글판 PDF(notesPdf) 뿐이다 — 영어 원본은 싣지 않는다.
 * n 은 COURSE.pdfs 의 1부터 센 번호. 문서 열쇠는 "k<번호>".
 */
export function inkDoc(n: number) {
  return `k${n}`;
}

/** 원본 PDF 쪽 번호 → 한국어판 쪽 번호 (빌드업 쪽을 뺀 판이면 옮긴다) */
export function inkPage(course: Course, file: string, page: number): number {
  return course.notesPdfPages?.[file]?.[page - 1] ?? page;
}

/** 필기 화면 주소 */
export function inkHref(n: number, page?: number) {
  return `/ink?d=${n}${page ? `&p=${page}` : ""}`;
}

/** 문서의 PDF 파일 주소 — 없으면 null */
export function inkFileUrl(course: Course, n: number): string | null {
  const file = course.pdfs?.[n - 1];
  const f = file ? course.notesPdf?.[file] : undefined;
  return f ? `${BASE}/${f}` : null;
}
