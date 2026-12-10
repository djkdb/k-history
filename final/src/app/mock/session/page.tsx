"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock, X } from "lucide-react";
import { Gate } from "@/components/gate";
import { QuestionCard } from "@/components/question-card";
import { Explain, MathText } from "@/components/explain";
import { SourceBadge } from "@/components/source-badge";
import { Button, Card, ProgressBar, RichText, SectionTitle } from "@/components/ui";
import { COURSE, Q_MAP, chapterOfQuestion, termLabel, CONCEPT_MAP } from "@/lib/course";
import { answerText, isCorrect, responseText, SELF_OK } from "@/lib/grade";
import { clearMock, readMock, writeMock, type MockRun } from "@/lib/mock";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function MockSession() {
  return (
    <Gate>
      <SessionView />
    </Gate>
  );
}

function SessionView() {
  const router = useRouter();
  const recordMock = useApp((s) => s.recordMock);
  const [run, setRun] = useState<MockRun | null>(null);
  const [at, setAt] = useState(0);
  const [result, setResult] = useState<{ correct: number; total: number; results: Record<string, boolean> } | null>(null);
  /** 기말 형식: 제출 뒤 서술형을 스스로 채점하는 단계 (문항 id → 맞음/틀림) */
  const [grading, setGrading] = useState<Record<string, boolean | undefined> | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const r = readMock();
    if (!r || r.finished) router.replace("/mock");
    else setRun(r);
  }, [router]);

  const qs = useMemo(() => (run ? run.qids.map((id) => Q_MAP[id]).filter(Boolean) : []), [run]);
  const opens = useMemo(() => qs.filter((q) => q.kind === "open"), [qs]);

  /* 제한 시간 — 1초마다 다시 그린다 */
  const endsAt = run?.minutes ? run.startedAt + run.minutes * 60000 : null;
  useEffect(() => {
    if (!endsAt || result || grading) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [endsAt, result, grading]);
  const left = endsAt ? Math.max(0, endsAt - now) : null;
  const timeUp = left === 0;
  useEffect(() => {
    if (timeUp && run && !result && !grading) {
      alert("시험 시간이 끝났어요. 답안을 제출합니다.");
      submit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  if (!run) return null;

  /** 제출 — 서술형이 있으면 먼저 스스로 채점하게 한다 */
  const submit = () => {
    // 해설 모드는 서술형도 이미 그 자리에서 스스로 채점했다
    if (run.instant) {
      finish(Object.fromEntries(opens.map((q) => [q.id, run.responses[q.id] === SELF_OK])));
      return;
    }
    if (opens.length && !grading) {
      setGrading(Object.fromEntries(opens.map((q) => [q.id, undefined])));
      window.scrollTo({ top: 0 });
      return;
    }
    finish(grading ?? {});
  };

  const finish = (self: Record<string, boolean | undefined>) => {
    const results: Record<string, boolean> = {};
    const said: Record<string, string> = {};
    for (const q of qs) {
      results[q.id] = q.kind === "open" ? self[q.id] === true : isCorrect(q, run.responses[q.id]);
      if (!results[q.id]) said[q.id] = q.kind === "open" ? String(run.responses[q.id] ?? "") || "안 적음" : responseText(q, run.responses[q.id] ?? "");
    }
    const correct = Object.values(results).filter(Boolean).length;
    recordMock({
      startedAt: run.startedAt,
      finishedAt: Date.now(),
      qids: run.qids,
      results,
      correct,
      total: qs.length,
    }, said);
    clearMock();
    setGrading(null);
    setResult({ correct, total: qs.length, results });
    window.scrollTo({ top: 0 });
  };

  if (grading && !result) {
    const done = opens.every((q) => grading[q.id] !== undefined);
    return (
      <main className="page-read py-6">
        <h1 className="text-[22px] font-bold">서술형 스스로 채점</h1>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">
          객관식·단답식은 자동으로 채점했어요. 서술형 {opens.length}문제는 모범 답안의 채점 포인트와 내 답안을 비교해 맞음/틀림을 골라 주세요.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {opens.map((q, i) => {
            const mine = String(run.responses[q.id] ?? "").trim();
            const g = grading[q.id];
            return (
              <Card key={q.id}>
                <p className="text-[12px] font-semibold text-zinc-500">서술형 {i + 1}</p>
                <p className="mt-1 whitespace-pre-line text-[14px] font-bold leading-relaxed">
                  <RichText>{q.q}</RichText>
                </p>
                <p className="mt-3 text-[12px] font-bold text-indigo-200">내 답안</p>
                <p className="mt-1 whitespace-pre-line rounded-xl bg-white/[0.04] px-3 py-2 text-[13.5px] leading-relaxed text-zinc-200">{mine || "안 적음"}</p>
                {q.kind === "open" && (
                  <>
                    <p className="mt-3 text-[12px] font-bold text-sky-200">모범 답안</p>
                    <p className="mt-1 whitespace-pre-line rounded-xl border border-sky-400/25 bg-sky-500/[0.06] px-3 py-2 text-[13.5px] leading-relaxed text-zinc-100">{q.answer}</p>
                  </>
                )}
                <Explain text={q.explain} className="mt-2 text-[12.5px] leading-relaxed text-zinc-400" />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Button variant={g === false ? "danger" : "outline"} onClick={() => setGrading({ ...grading, [q.id]: false })}>
                    <X size={16} /> 틀림
                  </Button>
                  <Button variant={g === true ? "primary" : "outline"} onClick={() => setGrading({ ...grading, [q.id]: true })}>
                    <Check size={16} /> 맞음
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
        <Button size="lg" className="mt-6 w-full" disabled={!done} onClick={() => finish(grading)}>
          {done ? "채점 끝 — 결과 보기" : `${opens.filter((q) => grading[q.id] === undefined).length}문제 더 채점하세요`}
        </Button>
      </main>
    );
  }

  if (result) {
    const pct = Math.round((result.correct / Math.max(1, result.total)) * 100);
    const byCh = COURSE.chapters
      .map((ch) => {
        const mine = qs.filter((q) => chapterOfQuestion(q)?.id === ch.id);
        return { ch, n: mine.length, ok: mine.filter((q) => result.results[q.id]).length };
      })
      .filter((x) => x.n > 0);
    const wrongs = qs.filter((q) => !result.results[q.id]);
    return (
      <main className="page-read py-6">
        <h1 className="text-[22px] font-bold">채점 결과</h1>
        <Card className="mt-4 text-center">
          <p className="text-[44px] font-black leading-none">{pct}<span className="text-[20px] text-zinc-500">점</span></p>
          <p className="mt-2 text-[13px] text-zinc-400">
            {result.total}문제 중 {result.correct}개 · 틀린 것은 복습함에 넣었습니다
          </p>
        </Card>
        {run.format === "final" && (
          <>
            <SectionTitle>문항 종류별</SectionTitle>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([
                ["객관식", (k: string) => k === "mc"],
                ["모두 고르기", (k: string) => k === "multi"],
                ["단답식", (k: string) => k === "short"],
                ["서술형", (k: string) => k === "open"],
              ] as const).map(([label, is]) => {
                const mine = qs.filter((q) => is(q.kind));
                if (!mine.length) return null;
                const ok = mine.filter((q) => result.results[q.id]).length;
                return (
                  <div key={label} className="rounded-xl bg-white/[0.03] px-3 py-2.5 text-center">
                    <p className="text-[12px] text-zinc-400">{label}</p>
                    <p className={cn("text-[18px] font-black", ok / mine.length < 0.6 ? "text-rose-300" : "text-zinc-100")}>
                      {ok}/{mine.length}
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}
        <SectionTitle>장별</SectionTitle>
        <div className="flex flex-col gap-2">
          {byCh.map(({ ch, n, ok }) => (
            <div key={ch.id} className="rounded-xl bg-white/[0.03] px-3.5 py-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="min-w-0 truncate font-semibold">{ch.title}</span>
                <span className={cn("shrink-0", ok / n < 0.6 ? "text-rose-300" : "text-zinc-300")}>
                  {ok}/{n}
                </span>
              </div>
              <ProgressBar value={ok} max={n} className="mt-1.5" />
            </div>
          ))}
        </div>
        {wrongs.length > 0 && (
          <>
            <SectionTitle>틀린 문제 해설</SectionTitle>
            <div className="flex flex-col gap-2">
              {wrongs.map((q) => {
                const r = run.responses[q.id];
                const mine =
                  r === undefined || r === ""
                    ? "안 적음"
                    : q.kind === "mc"
                      ? q.options[r as number]
                      : q.kind === "open"
                        ? String(r)
                      : q.kind === "ox"
                        ? (r ? "O" : "X")
                        : responseText(q, r);
                return (
                  <Card key={q.id}>
                    <SourceBadge q={q} className="mb-1.5" />
                    <p className="whitespace-pre-line text-[13.5px] font-semibold leading-relaxed">
                      <RichText>{q.q}</RichText>
                    </p>
                    <p className="mt-2 flex gap-1.5 text-[12.5px] text-rose-200">
                      <X size={14} className="mt-0.5 shrink-0" /> 내 답: {mine}
                    </p>
                    <p className="mt-1 flex gap-1.5 text-[12.5px] text-emerald-200">
                      <Check size={14} className="mt-0.5 shrink-0" /> 정답:{" "}
                      <MathText math={q.src === "pdf"}>{answerText(q)}</MathText>
                    </p>
                    <Explain text={q.explain} rich={q.src === "pdf" || q.explain.startsWith("== ")} math={q.src === "pdf" || COURSE.id === "ml"} className="mt-2 text-[12.5px] leading-relaxed text-zinc-300" />
                    <Link href={`/concept/${q.concept}`} className="mt-2 inline-block text-[12px] font-semibold text-indigo-300">
                      {termLabel(CONCEPT_MAP[q.concept])} 다시 보기 →
                    </Link>
                  </Card>
                );
              })}
            </div>
          </>
        )}
        <Button size="lg" className="mt-6 w-full" onClick={() => router.replace("/mock")}>
          모의고사 목록으로
        </Button>
      </main>
    );
  }

  const q = qs[at];
  const answered = Object.keys(run.responses).filter((k) => run.responses[k] !== "").length;
  const setResponse = (r: MockRun["responses"][string]) => {
    const next = { ...run, responses: { ...run.responses, [q.id]: r } };
    setRun(next);
    writeMock(next);
  };

  return (
    <main className="page-read py-6">
      <div className="flex items-center gap-3">
        {left !== null && (
          <span
            className={cn(
              "flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-bold tabular-nums",
              left < 5 * 60000 ? "bg-rose-500/15 text-rose-200" : "bg-white/5 text-zinc-300",
            )}
            aria-label="남은 시간"
          >
            <Clock size={13} /> {String(Math.floor(left / 60000)).padStart(2, "0")}:{String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}
          </span>
        )}
        <ProgressBar value={answered} max={qs.length} className="flex-1" />
        <button
          type="button"
          className="text-[12.5px] font-semibold text-zinc-500"
          onClick={() => {
            if (confirm("모의고사를 멈출까요? 답한 것은 남아 있어서 나중에 이어서 풀 수 있습니다.")) router.push("/mock");
          }}
        >
          멈추기
        </button>
      </div>

      <div className="mt-5">
        <QuestionCard key={q.id} q={q} mode={run.instant ? "practice" : "exam"} seed={run.startedAt} index={at} total={qs.length} response={run.responses[q.id]} onRespond={(r) => setResponse(r)} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        <Button variant="outline" disabled={at === 0} onClick={() => setAt((a) => a - 1)}>
          <ArrowLeft size={16} /> 이전
        </Button>
        {at + 1 < qs.length ? (
          <Button onClick={() => setAt((a) => a + 1)}>
            다음 <ArrowRight size={16} />
          </Button>
        ) : (
          <Button
            onClick={() => {
              const left = qs.length - answered;
              if (left === 0 || confirm(`아직 ${left}문제를 안 풀었어요. 그래도 제출할까요?`)) submit();
            }}
          >
            제출 <Check size={16} />
          </Button>
        )}
      </div>

      {/* 답안지 — 눌러서 그 문제로 */}
      <div className="mt-6 grid grid-cols-8 gap-1.5">
        {qs.map((x, i) => {
          const has = run.responses[x.id] !== undefined && run.responses[x.id] !== "";
          return (
            <button
              key={x.id}
              type="button"
              onClick={() => setAt(i)}
              aria-label={`${i + 1}번${has ? " (답함)" : ""}`}
              className={cn(
                "h-9 rounded-lg text-[12px] font-bold",
                i === at ? "bg-indigo-500 text-white" : has ? "bg-indigo-500/20 text-indigo-100" : "bg-white/5 text-zinc-400",
              )}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      {answered === qs.length && at + 1 < qs.length && (
        <Button size="lg" className="mt-4 w-full" onClick={submit}>
          다 풀었어요 — 제출 <Check size={16} />
        </Button>
      )}
    </main>
  );
}
