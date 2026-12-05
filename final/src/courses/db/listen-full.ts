import type { ListenScript } from "@/lib/types";
import { FULL_1 } from "./listen-full-1";
import { FULL_2 } from "./listen-full-2";
import { EXTRA } from "./listen-full-3";
import { FULL_4 } from "./listen-full-4";

/**
 * 레전드 듣기 완전판 — 데이터베이스시스템 기말.
 * 슬라이드 순서대로 빠짐없이: 정의는 시험 문장 그대로, 그림은 말로, 계산은 소리 내어 푼다.
 * 강의마다 끝에 연습 풀이를 이어 붙인다.
 */
export const LISTEN_FULL: ListenScript[] = [...FULL_1, ...FULL_2, ...FULL_4].map((s) => ({ ...s, parts: [...s.parts, ...(EXTRA[s.pdf] ?? [])] }));
