import type { Concept, PdfRef } from "./types";

/**
 * 개념에 강의 PDF 쪽 범위를 붙인다.
 * 없는 개념 id 를 적으면 빌드가 멈춘다 — 오타로 조용히 빠지는 일이 없게.
 */
export function withSources(concepts: Concept[], src: Record<string, PdfRef[]>): Concept[] {
  const ids = new Set(concepts.map((c) => c.id));
  for (const k of Object.keys(src)) if (!ids.has(k)) throw new Error(`PDF 출처: 없는 개념 id "${k}"`);
  return concepts.map((c) => (src[c.id]?.length ? { ...c, sources: src[c.id] } : c));
}

/** "p.12–15" */
export function pageLabel(r: PdfRef): string {
  return r.from === r.to ? `p.${r.from}` : `p.${r.from}–${r.to}`;
}

/** 쪽 범위의 각 쪽 번호 (요약본의 쪽 칩) */
export function pagesOf(r: PdfRef): number[] {
  return Array.from({ length: r.to - r.from + 1 }, (_, i) => r.from + i);
}

/** 한 PDF에 나오는 개념들 — 그 PDF의 쪽 순서대로 */
export function pdfConcepts(concepts: Concept[], file: string): { c: Concept; ref: PdfRef }[] {
  const out: { c: Concept; ref: PdfRef }[] = [];
  for (const c of concepts) {
    const ref = c.sources?.find((r) => r.file === file);
    if (ref) out.push({ c, ref });
  }
  return out.sort((a, b) => a.ref.from - b.ref.from || a.ref.to - b.ref.to);
}

/** 시험 범위에서 빠져 감춘 PDF 가 아닌가 (Course.hiddenPdfs) */
export function shownPdf(file: string, hidden?: string[]) {
  return !hidden?.includes(file);
}

/** i(0부터)에서 d(+1/-1) 방향으로 감추지 않은 다음 PDF 의 번호 — 없으면 -1 */
export function stepPdf(pdfs: string[], hidden: string[] | undefined, i: number, d: number) {
  for (let j = i + d; j >= 0 && j < pdfs.length; j += d) if (shownPdf(pdfs[j], hidden)) return j;
  return -1;
}

/** 앱 안 필기 화면(/ink)으로 여는 종류인가 */
export function inkKind(kind: "notes" | "korean" | "slides" | undefined) {
  return kind === "korean" || kind === "slides";
}

/** 한글 PDF 버튼에 쓸 문구 — 필기본인지, 한국어판 슬라이드인지에 따라 다르다 */
export function notesPdfCopy(kind: "notes" | "korean" | "slides" | undefined) {
  if (kind === "slides")
    return {
      intro: " ✏️ 버튼은 강의 슬라이드 PDF예요 — 앱 안에서 보며 Apple Pencil로 필기할 수 있어요.",
      open: "강의 PDF 보며 필기하기",
      sub: "강의 슬라이드 그대로 · Apple Pencil로 바로 필기",
      chip: "필기",
      chipTitle: "강의 슬라이드를 이 쪽에서 열어 필기",
      home: "강의 자료 PDF 필기",
      homeSub: "강의 슬라이드 그대로 · Apple Pencil 필기",
    };
  return kind === "korean"
    ? {
        intro: " ✏️ 버튼은 강의 슬라이드를 한국어로 옮긴 한국어판 PDF예요 — 앱 안에서 보며 Apple Pencil로 필기할 수 있어요.",
        open: "한국어판 보며 필기하기",
        sub: "같은 슬라이드를 한국어로 · Apple Pencil로 바로 필기 · 쪽 번호 원본과 같음",
        chip: "한국어판",
        chipTitle: "한국어판 슬라이드를 이 쪽에서 열어 필기",
        home: "강의 자료 한국어판 PDF",
        homeSub: "같은 슬라이드를 한국어로 · Apple Pencil 필기 · 쪽 번호 원본과 같음",
      }
    : {
        intro: " ✍ 버튼은 원본 슬라이드에 한글 번역과 필기를 붙인 PDF예요.",
        open: "한글 번역 + 필기 PDF 열기",
        sub: "원본 슬라이드 옆에 번역 · ★시험 포인트 · ⚠️헷갈리는 것 · 풀이 (쪽 번호 원본과 같음)",
        chip: "한글 필기",
        chipTitle: "원본 슬라이드 + 한글 번역 + 필기 PDF, 이 쪽으로 열기",
        home: "강의 자료 한글 번역 PDF",
        homeSub: "원본 슬라이드 + 한글 번역 + 필기 · 쪽 번호 원본과 같음",
      };
}

/** 한글 필기 PDF 주소 — 없으면 null */
export function notesPdfUrl(notes: Record<string, string> | undefined, file: string, base: string): string | null {
  const f = notes?.[file];
  return f ? `${base}/${f}` : null;
}
