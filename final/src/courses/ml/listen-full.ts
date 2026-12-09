import type { ListenScript } from "@/lib/types";
import { FULL_1 } from "./listen-full-1";
import { FULL_2 } from "./listen-full-2";
import { FULL_3 } from "./listen-full-3";
import { EXTRA } from "./listen-full-4";
import { FULL_5 } from "./listen-full-5";

/** 레전드 듣기 — 완전판 (강의자료 순서대로 처음부터 끝까지, 강의별 연습 계산 포함) */
const BASE: ListenScript[] = [...FULL_1, ...FULL_2, ...FULL_3].map((s) => {
  const extra = EXTRA[s.pdf] ?? [];
  // 마지막 강의의 '마무리' 파트는 연습 계산 뒤로 보낸다
  const last = s.parts[s.parts.length - 1];
  if (extra.length && last?.t.includes("마무리")) return { ...s, parts: [...s.parts.slice(0, -1), ...extra, last] };
  return { ...s, parts: [...s.parts, ...extra] };
});

/** '머신러닝 기말 마무리'는 맨 마지막 강의(멀티모달·확산) 끝으로 옮긴다 */
const isWrap = (t: string) => t === "머신러닝 기말 마무리";
const WRAP = BASE.flatMap((s) => s.parts).filter((p) => isWrap(p.t));
export const LISTEN_FULL: ListenScript[] = [
  ...BASE.map((s) => ({ ...s, parts: s.parts.filter((p) => !isWrap(p.t)) })),
  ...FULL_5.map((s) => ({ ...s, parts: [...s.parts, ...WRAP] })),
];
