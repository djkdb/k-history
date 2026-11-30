import type { Question } from "./types";

/**
 * 객관식 정답 자리 고르게 — 글을 쓰다 보면 정답이 2번에 몰린다.
 * 문제 id 로 정한 자리(늘 같은 자리)에 정답을 옮긴다: 정답 보기와 그 자리의 보기를 맞바꾼다.
 * '셋 다·모두·아무' 같은 보기가 있으면 보기 순서에 뜻이 있어 손대지 않는다.
 * 기록은 문제 id 와 맞혔는지만 담으니 자리를 바꿔도 이전 기록과 어긋나지 않는다.
 */
const META = /^(셋 다|둘 다|넷 다|모두 |모두$|아무|어느 것도|위의|위 |해당 없음|없다$|All of|None of|Both)/;

function h(s: string): number {
  let x = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 0x01000193) >>> 0;
  }
  return x;
}

export function balanceMc(qs: Question[]): Question[] {
  return qs.map((q) => {
    if (q.kind !== "mc" || q.options.some((o) => META.test(o.trim()))) return q;
    const n = q.options.length;
    const to = h(q.id) % n;
    if (to === q.answer) return q;
    const options = [...q.options];
    [options[to], options[q.answer]] = [options[q.answer], options[to]];
    return { ...q, options, answer: to };
  });
}
