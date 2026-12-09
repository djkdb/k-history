"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eraser,
  File,
  ExternalLink,
  Hand,
  Highlighter,
  Minus,
  PenLine,
  Plus,
  Redo2,
  Rows3,
  Trash2,
  Undo2,
} from "lucide-react";
import { BASE } from "@/lib/base";
import { KEY } from "@/lib/course-id";
import { inkedPages, loadInk, saveInk, type InkTool, type Stroke } from "@/lib/ink";
import { cn } from "@/lib/utils";

/**
 * PDF 를 앱 안에서 보며 Apple Pencil(또는 마우스·손가락)로 필기한다.
 *
 * - 쪽마다 PDF 그림(pdf.js) 위에 투명한 필기 판을 겹친다.
 * - 기본은 "펜으로만 쓰기": 펜(pointerType "pen")은 쓰고, 손가락은 스크롤·확대만 한다.
 *   iPad Safari 는 펜으로 끌어도 화면을 굴리려 해서, 펜 터치(touchType "stylus")의
 *   touchmove 를 막아 둔다 — 손가락 스크롤은 그대로 둔다.
 * - 펜 압력에 따라 굵기가 달라진다. 형광펜은 반투명, 지우개는 닿은 획을 통째로 지운다.
 * - 획은 쪽마다 IndexedDB 에 저장된다(lib/ink). 되돌리기는 이 화면에 있는 동안만.
 * - 보기는 둘: "한 쪽씩"(기본 — 한 쪽이 화면을 꽉 채우고, 가로로 돌리면 높이에 맞춘다.
 *   아래 큰 버튼·손가락 좌우 밀기·키보드 ←→ 로 넘긴다) · "이어 보기"(세로 스크롤).
 * - 앱의 아래 메뉴를 덮고 화면 전체를 쓴다.
 */

type Tool = InkTool | "eraser";

const PEN_COLORS = ["#111827", "#dc2626", "#2563eb", "#16a34a"];
const HL_COLORS = ["#facc15", "#4ade80", "#f472b6", "#60a5fa"];
const SIZES: Record<InkTool, number[]> = { pen: [1.6, 2.8, 4.5], hl: [10, 16, 24] };
const ZOOMS = [1, 1.25, 1.5, 2, 2.5];

const PREF_KEY = `${KEY}:ink-pref`;

interface Pref {
  tool: Tool;
  penColor: string;
  hlColor: string;
  size: number;
  finger: boolean;
  zoom: number;
  /** 한 쪽씩 · 이어 보기 */
  mode: "page" | "scroll";
}

const DEFAULT_PREF: Pref = { tool: "pen", penColor: PEN_COLORS[0], hlColor: HL_COLORS[0], size: 1, finger: false, zoom: 1, mode: "page" };

function readPref(): Pref {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw) return { ...DEFAULT_PREF, ...(JSON.parse(raw) as Partial<Pref>) };
  } catch {
    /* 저장소가 막힌 창 */
  }
  return DEFAULT_PREF;
}

type Action = { page: number; add: Stroke[]; remove: Stroke[] };

// pdf.js 형식은 무거워서 실제로 쓸 때 불러온다
type PdfDoc = import("pdfjs-dist").PDFDocumentProxy;

export function InkViewer({
  doc,
  url,
  title,
  backHref,
  startPage,
  skip,
}: {
  /** 저장 열쇠 (lib/ink 의 inkDoc) */
  doc: string;
  url: string;
  title: string;
  backHref: string;
  startPage?: number;
  /** 시험 범위에서 빠져 감출 쪽 (원래 쪽 번호, 1부터) — 쪽 번호와 필기 열쇠는 그대로 둔다 */
  skip?: number[];
}) {
  const [pdf, setPdf] = useState<PdfDoc | null>(null);
  const [aspect, setAspect] = useState<number[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [pref, setPref] = useState<Pref>(DEFAULT_PREF);
  const [cur, setCur] = useState(1);
  const [inked, setInked] = useState<Set<number>>(new Set());
  const strokes = useRef(new Map<number, Stroke[]>());
  const [undo, setUndo] = useState<Action[]>([]);
  const [redo, setRedo] = useState<Action[]>([]);
  const redrawers = useRef(new Map<number, () => void>());
  const listRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => setPref(readPref()), []);
  const updatePref = useCallback((p: Partial<Pref>) => {
    setPref((old) => {
      const next = { ...old, ...p };
      try {
        localStorage.setItem(PREF_KEY, JSON.stringify(next));
      } catch {
        /* 무시 */
      }
      return next;
    });
  }, []);

  /* PDF 불러오기 */
  useEffect(() => {
    let alive = true;
    let loaded: PdfDoc | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `${BASE}/pdf.worker.min.mjs`;
        const d = await pdfjs.getDocument({ url, isEvalSupported: false }).promise;
        loaded = d;
        if (!alive) return void d.destroy();
        // 쪽 비율 — 대부분 같지만 섞인 문서도 있다
        const ratios: number[] = [];
        for (let i = 1; i <= d.numPages; i++) {
          const pg = await d.getPage(i);
          const vp = pg.getViewport({ scale: 1 });
          ratios.push(vp.height / vp.width);
        }
        if (!alive) return;
        setAspect(ratios);
        setPdf(d);
        setInked(new Set(await inkedPages(doc)));
      } catch (e) {
        if (alive) setErr(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      alive = false;
      loaded?.destroy();
    };
  }, [url, doc]);

  /* 화면 너비 */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    // 화면을 돌리면(가로·세로) 크기가 바뀌고, 쪽 크기도 다시 맞춘다
    const measure = () => {
      setWidth(el.clientWidth);
      setHeight(el.clientHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("orientationchange", measure);
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", measure);
    };
  }, [pdf]);

  /* 처음 열 때 해당 쪽으로 */
  const jumped = useRef(false);
  useEffect(() => {
    if (!pdf || !width || jumped.current) return;
    jumped.current = true;
    const sp = nearest(Math.min(Math.max(1, startPage ?? 1), pdf.numPages));
    setCur(sp);
    if (pref.mode === "scroll" && sp > 1) {
      requestAnimationFrame(() => document.getElementById(`ink-p${sp}`)?.scrollIntoView({ block: "start" }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdf, width, startPage]);

  /* 보기를 바꾸면 보던 쪽을 이어서 */
  const prevMode = useRef(pref.mode);
  useEffect(() => {
    if (prevMode.current === pref.mode) return;
    prevMode.current = pref.mode;
    if (pref.mode === "scroll") requestAnimationFrame(() => document.getElementById(`ink-p${cur}`)?.scrollIntoView({ block: "start" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pref.mode]);

  const total = pdf?.numPages ?? 0;
  /** 보여 줄 쪽 — 감춘 쪽을 뺀 원래 쪽 번호들 */
  const shown = useMemo(() => {
    const hide = new Set(skip ?? []);
    const all = Array.from({ length: total }, (_, i) => i + 1);
    const s = all.filter((p) => !hide.has(p));
    return s.length ? s : all;
  }, [total, skip]);
  /** p 가 감춘 쪽이면 그다음(없으면 앞) 보이는 쪽으로 */
  const nearest = useCallback((p: number) => shown.find((x) => x >= p) ?? shown[shown.length - 1] ?? 1, [shown]);
  const go = useCallback(
    (d: number) =>
      setCur((c) => {
        const i = shown.indexOf(c);
        if (i < 0) return nearest(c);
        return shown[Math.min(Math.max(0, i + d), shown.length - 1)] ?? c;
      }),
    [shown, nearest],
  );

  /* 키보드 ←→ (한 쪽씩) */
  useEffect(() => {
    if (pref.mode !== "page") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pref.mode, go]);

  /* 필기 화면에서는 브라우저 확대·축소를 막는다 — 펜을 쓰다 손바닥·손가락 두 개가 닿아도
     화면이 커지거나 작아지지 않게 (iPad Safari 의 gesture 이벤트, 두 손가락 touchmove, Ctrl+휠).
     확대가 필요하면 도구 막대의 −/+ 를 쓴다. */
  useEffect(() => {
    // 예전에 핀치로 확대된 채 남아 있으면 원래 배율로 되돌린다 (뷰포트 메타를 다시 써 주면 iOS 가 1배로 돌아간다)
    const vv = window.visualViewport;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (vv && meta && Math.abs(vv.scale - 1) > 0.01) {
      const orig = meta.content;
      meta.content = "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, viewport-fit=cover";
      requestAnimationFrame(() => (meta.content = orig));
    }
    const stopGesture = (e: Event) => e.preventDefault();
    const stopMulti = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    const stopWheel = (e: WheelEvent) => {
      if (e.ctrlKey) e.preventDefault();
    };
    document.addEventListener("gesturestart", stopGesture, { passive: false });
    document.addEventListener("gesturechange", stopGesture, { passive: false });
    document.addEventListener("touchmove", stopMulti, { passive: false });
    window.addEventListener("wheel", stopWheel, { passive: false });
    return () => {
      document.removeEventListener("gesturestart", stopGesture);
      document.removeEventListener("gesturechange", stopGesture);
      document.removeEventListener("touchmove", stopMulti);
      window.removeEventListener("wheel", stopWheel);
    };
  }, []);

  const getStrokes = useCallback(async (page: number) => {
    const have = strokes.current.get(page);
    if (have) return have;
    const s = await loadInk(doc, page);
    if (!strokes.current.has(page)) strokes.current.set(page, s);
    return strokes.current.get(page)!;
  }, [doc]);

  const commit = useCallback(
    (page: number, next: Stroke[]) => {
      strokes.current.set(page, next);
      void saveInk(doc, page, next);
      setInked((old) => {
        const s = new Set(old);
        if (next.length) s.add(page);
        else s.delete(page);
        return s;
      });
      redrawers.current.get(page)?.();
    },
    [doc],
  );

  const apply = useCallback(
    (a: Action, reverse: boolean) => {
      const list = strokes.current.get(a.page) ?? [];
      const add = reverse ? a.remove : a.add;
      const remove = reverse ? a.add : a.remove;
      commit(a.page, [...list.filter((s) => !remove.includes(s)), ...add]);
    },
    [commit],
  );

  const record = useCallback((a: Action) => {
    setUndo((u) => [...u.slice(-199), a]);
    setRedo([]);
  }, []);

  const doUndo = () => {
    const a = undo[undo.length - 1];
    if (!a) return;
    apply(a, true);
    setUndo(undo.slice(0, -1));
    setRedo([...redo, a]);
  };
  const doRedo = () => {
    const a = redo[redo.length - 1];
    if (!a) return;
    apply(a, false);
    setRedo(redo.slice(0, -1));
    setUndo([...undo, a]);
  };
  const clearPage = async () => {
    const list = await getStrokes(cur);
    if (!list.length) return;
    if (!confirm(`${cur}쪽의 필기를 모두 지울까요?`)) return;
    record({ page: cur, add: [], remove: list });
    commit(cur, []);
  };

  /* 보이는 쪽 번호 */
  useEffect(() => {
    if (!pdf || pref.mode !== "scroll") return;
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setCur(Number((vis.target as HTMLElement).dataset.page));
      },
      { root: listRef.current, threshold: [0.25, 0.5, 0.75] },
    );
    document.querySelectorAll("[data-page]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pdf, width, pref.mode]);

  const pageWidth = Math.round(width * pref.zoom);
  // 한 쪽씩: 쪽 전체가 보이도록 너비·높이 중 작은 쪽에 맞춘다 (가로 화면이면 높이에 맞춤)
  const curAspect = aspect[cur - 1] ?? aspect[0] ?? 0.75;
  const fitWidth = Math.max(0, Math.floor(Math.min(width - 4, (height - 4) / curAspect)));
  const singleWidth = Math.round(fitWidth * pref.zoom);
  const tool = pref.tool;
  const color = tool === "hl" ? pref.hlColor : pref.penColor;
  const size = tool === "eraser" ? 0 : SIZES[tool][pref.size] ?? SIZES[tool][1];
  const pages = shown;
  const inkedList = useMemo(() => [...inked].filter((p) => shown.includes(p)).sort((a, b) => a - b), [inked, shown]);

  return (
    <div
      className="ink-view fixed inset-0 z-[70] flex flex-col bg-zinc-950"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingLeft: "env(safe-area-inset-left)", paddingRight: "env(safe-area-inset-right)" }}
    >
      {/* 도구 막대 — 한 줄로 얇게 (쪽 넘기기도 여기에) */}
      <div className="shrink-0 border-b border-white/10 bg-zinc-950 px-1 py-0.5">
        <div className="flex items-center gap-0.5 overflow-x-auto">
          <Link href={backHref} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-zinc-300" aria-label={`뒤로 — ${title}`} title={title}>
            <ArrowLeft size={17} />
          </Link>
          {pref.mode === "page" && pdf && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={cur <= shown[0]}
                className="grid h-8 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-zinc-100 active:bg-white/15 disabled:opacity-30"
                aria-label="이전 쪽"
              >
                <ChevronLeft size={19} />
              </button>
              <span className="w-[58px] shrink-0 text-center text-[12px] tabular-nums text-zinc-300">
                {cur} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={cur >= shown[shown.length - 1]}
                className="grid h-8 w-9 shrink-0 place-items-center rounded-lg bg-sky-500/25 text-sky-50 active:bg-sky-500/35 disabled:opacity-30"
                aria-label="다음 쪽"
              >
                <ChevronRight size={19} />
              </button>
            </>
          )}
          {pref.mode === "scroll" && (
            <span className="shrink-0 px-1 text-[12px] tabular-nums text-zinc-400">{pdf ? `${cur} / ${pdf.numPages}` : ""}</span>
          )}
          <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" />
          <ToolBtn on={tool === "pen"} onClick={() => updatePref({ tool: "pen" })} label="펜">
            <PenLine size={16} />
          </ToolBtn>
          <ToolBtn on={tool === "hl"} onClick={() => updatePref({ tool: "hl" })} label="형광펜">
            <Highlighter size={16} />
          </ToolBtn>
          <ToolBtn on={tool === "eraser"} onClick={() => updatePref({ tool: "eraser" })} label="지우개 (닿은 획을 지워요)">
            <Eraser size={16} />
          </ToolBtn>
          {tool !== "eraser" &&
            (tool === "hl" ? HL_COLORS : PEN_COLORS).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => updatePref(tool === "hl" ? { hlColor: c } : { penColor: c })}
                className={cn("grid h-8 w-7 shrink-0 place-items-center rounded-lg", c === color && "bg-white/10")}
                aria-label={`색 ${c}`}
              >
                <span
                  className={cn("block h-[18px] w-[18px] rounded-full border", c === color ? "border-white" : "border-white/30")}
                  style={{ background: c }}
                />
              </button>
            ))}
          {tool !== "eraser" &&
            [0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => updatePref({ size: i })}
                className={cn("grid h-8 w-7 shrink-0 place-items-center rounded-lg", pref.size === i && "bg-white/10")}
                aria-label={["가늘게", "보통", "굵게"][i]}
              >
                <span className="block rounded-full bg-zinc-200" style={{ width: 4 + i * 4, height: 4 + i * 4 }} />
              </button>
            ))}
          <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" />
          <ToolBtn onClick={doUndo} disabled={!undo.length} label="되돌리기">
            <Undo2 size={16} />
          </ToolBtn>
          <ToolBtn onClick={doRedo} disabled={!redo.length} label="다시 하기">
            <Redo2 size={16} />
          </ToolBtn>
          <ToolBtn onClick={() => void clearPage()} label="이 쪽 필기 모두 지우기">
            <Trash2 size={15} />
          </ToolBtn>
          <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" />
          <ToolBtn
            on={pref.mode === "page"}
            onClick={() => updatePref({ mode: pref.mode === "page" ? "scroll" : "page" })}
            label={pref.mode === "page" ? "한 쪽씩 보는 중 — 누르면 이어 보기" : "이어 보는 중 — 누르면 한 쪽씩"}
          >
            {pref.mode === "page" ? <File size={16} /> : <Rows3 size={16} />}
          </ToolBtn>
          <ToolBtn on={pref.finger} onClick={() => updatePref({ finger: !pref.finger })} label={pref.finger ? "손가락으로도 쓰는 중 (끄면 손가락은 넘기기·스크롤만)" : "손가락은 넘기기·스크롤만 — 누르면 손가락으로도 써요"}>
            <Hand size={16} />
          </ToolBtn>
          <ToolBtn
            onClick={() => updatePref({ zoom: ZOOMS[Math.max(0, ZOOMS.indexOf(pref.zoom) - 1)] ?? 1 })}
            disabled={pref.zoom <= ZOOMS[0]}
            label="작게"
          >
            <Minus size={15} />
          </ToolBtn>
          <span className="w-9 shrink-0 text-center text-[11.5px] tabular-nums text-zinc-400">{Math.round(pref.zoom * 100)}%</span>
          <ToolBtn
            onClick={() => updatePref({ zoom: ZOOMS[Math.min(ZOOMS.length - 1, ZOOMS.indexOf(pref.zoom) + 1)] ?? 1 })}
            disabled={pref.zoom >= ZOOMS[ZOOMS.length - 1]}
            label="크게"
          >
            <Plus size={15} />
          </ToolBtn>
          <a href={url} target="_blank" rel="noopener" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-zinc-400" title="PDF 파일 그대로 열기">
            <ExternalLink size={15} />
          </a>
          {inkedList.length > 0 && (
            <>
              <span className="mx-0.5 h-5 w-px shrink-0 bg-white/10" />
              <span className="shrink-0 text-[11px] text-zinc-500">필기</span>
              {inkedList.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() =>
                    pref.mode === "page"
                      ? setCur(p)
                      : document.getElementById(`ink-p${p}`)?.scrollIntoView({ block: "start", behavior: "smooth" })
                  }
                  className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[11.5px] tabular-nums", p === cur ? "bg-amber-500/20 text-amber-100" : "bg-white/5 text-zinc-400")}
                >
                  {p}
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      <div ref={listRef} className="min-h-0 flex-1 overflow-auto overscroll-contain">
        {err && (
          <p className="px-4 py-10 text-center text-[14px] text-rose-300">
            PDF를 열지 못했어요. 인터넷 연결을 확인해 주세요. ({err})
          </p>
        )}
        {!pdf && !err && <p className="px-4 py-16 text-center text-[14px] text-zinc-400">PDF 여는 중…</p>}
        {pdf && pref.mode === "page" && singleWidth > 0 && (
          <div
            className="flex items-center justify-center p-0.5"
            style={{ minWidth: "100%", minHeight: "100%", width: singleWidth + 4 }}
          >
            {renderPage(cur, singleWidth)}
          </div>
        )}
        {pdf && pref.mode === "scroll" && pageWidth > 0 && (
          <div className="flex flex-col items-center gap-3 py-3" style={{ width: pageWidth, minWidth: "100%" }}>
            {pages.map((n) => renderPage(n, pageWidth - 8))}
            <p className="px-4 pb-6 pt-2 text-center text-[12px] leading-relaxed text-zinc-500">
              Apple Pencil·마우스로 바로 써요. 손가락은 스크롤만 해요 (✋ 를 켜면 손가락으로도 써요).
              <br />
              필기는 이 기기에 저장돼요 — 기록 코드로 다른 기기에 옮겨지지는 않아요.
            </p>
          </div>
        )}
      </div>

    </div>
  );

  function renderPage(n: number, w: number) {
    return (
      <InkPage
        key={n}
        pdf={pdf!}
        n={n}
        width={w}
        aspect={aspect[n - 1] ?? aspect[0] ?? 0.75}
        tool={tool}
        color={color}
        size={size}
        finger={pref.finger}
        onSwipe={pref.mode === "page" && pref.zoom === 1 ? go : undefined}
        getStrokes={getStrokes}
        commit={commit}
        record={record}
        registerRedraw={(fn) => {
          if (fn) redrawers.current.set(n, fn);
          else redrawers.current.delete(n);
        }}
      />
    );
  }
}

function ToolBtn({
  on,
  disabled,
  onClick,
  label,
  children,
}: {
  on?: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={on}
      className={cn(
        "grid h-8 w-8 shrink-0 place-items-center rounded-lg text-zinc-300 transition-colors disabled:opacity-30",
        on && "bg-sky-500/20 text-sky-100",
      )}
    >
      {children}
    </button>
  );
}

/* ── 한 쪽 ─────────────────────────────────────────────── */

function InkPage({
  pdf,
  n,
  width,
  aspect,
  tool,
  color,
  size,
  finger,
  onSwipe,
  getStrokes,
  commit,
  record,
  registerRedraw,
}: {
  pdf: PdfDoc;
  n: number;
  width: number;
  aspect: number;
  tool: Tool;
  color: string;
  size: number;
  finger: boolean;
  /** 한 쪽씩 볼 때 손가락으로 좌우로 밀면 쪽을 넘긴다 (+1 다음, -1 이전) */
  onSwipe?: (d: number) => void;
  getStrokes: (page: number) => Promise<Stroke[]>;
  commit: (page: number, next: Stroke[]) => void;
  record: (a: Action) => void;
  registerRedraw: (fn: (() => void) | null) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const pdfCanvas = useRef<HTMLCanvasElement>(null);
  const inkCanvas = useRef<HTMLCanvasElement>(null);
  const liveCanvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const height = Math.round(width * aspect);

  /* 화면 가까이 왔을 때만 그린다 — 수백 쪽짜리 PDF 도 가볍게 */
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => setNear(es[0]?.isIntersecting ?? false), { rootMargin: "150% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* PDF 그림 */
  useEffect(() => {
    const cv = pdfCanvas.current;
    if (!cv) return;
    if (!near) {
      cv.width = 0;
      cv.height = 0;
      return;
    }
    let task: { cancel: () => void } | null = null;
    let alive = true;
    (async () => {
      const page = await pdf.getPage(n);
      if (!alive) return;
      const base = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      // 너무 큰 캔버스는 iPad Safari 가 그리지 못한다 (한 변 4096px 안팎)
      const scale = Math.min((width * dpr) / base.width, 4096 / base.width, 4096 / base.height);
      const vp = page.getViewport({ scale });
      cv.width = Math.floor(vp.width);
      cv.height = Math.floor(vp.height);
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const t = page.render({ canvasContext: ctx, viewport: vp });
      task = t;
      await t.promise.catch(() => {});
    })();
    return () => {
      alive = false;
      task?.cancel();
    };
  }, [pdf, n, width, near]);

  /* 필기 다시 그리기 */
  const redraw = useCallback(async () => {
    const cv = inkCanvas.current;
    if (!cv) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    cv.width = Math.round(width * dpr);
    cv.height = Math.round(height * dpr);
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    const list = await getStrokes(n);
    for (const s of list) drawStroke(ctx, s, cv.width, cv.height);
  }, [getStrokes, n, width, height]);

  useEffect(() => {
    if (!near) return;
    void redraw();
    registerRedraw(() => void redraw());
    return () => registerRedraw(null);
  }, [near, redraw, registerRedraw]);

  /* 펜으로 그을 때 화면이 굴러가지 않게 (iPad Safari) */
  useEffect(() => {
    const el = liveCanvas.current;
    if (!el) return;
    const stop = (e: TouchEvent) => {
      const t = e.touches[0] as (Touch & { touchType?: string }) | undefined;
      if (finger || t?.touchType === "stylus") e.preventDefault();
    };
    el.addEventListener("touchstart", stop, { passive: false });
    el.addEventListener("touchmove", stop, { passive: false });
    return () => {
      el.removeEventListener("touchstart", stop);
      el.removeEventListener("touchmove", stop);
    };
  }, [finger]);

  const drawing = useRef<{ id: number; stroke: Stroke | null; erased: Stroke[] } | null>(null);

  const canWrite = (e: React.PointerEvent) => e.pointerType === "pen" || e.pointerType === "mouse" || finger;

  /**
   * 화면 좌표 → 쪽 안의 0~1 좌표.
   * 기준점은 브라우저가 직접 잰 offsetX/offsetY 로 정한다 — iPad 에서 화면이 조금 확대돼 있거나
   * 홈 화면 앱(상태 막대 겹침)일 때 getBoundingClientRect 와 clientX 가 서로 다른 기준을 써서
   * 잉크가 펜촉보다 오른쪽 아래에 찍히던 문제를 막는다.
   */
  const origin = (e: PointerEvent): [number, number] => {
    const el = liveCanvas.current!;
    if (e.target === el && Number.isFinite(e.offsetX) && Number.isFinite(e.offsetY)) return [e.clientX - e.offsetX, e.clientY - e.offsetY];
    const r = el.getBoundingClientRect();
    return [r.left, r.top];
  };
  const toPoint = (ev: { clientX: number; clientY: number; pressure: number; pointerType: string }, o: [number, number]): [number, number, number] => {
    const el = liveCanvas.current!;
    const w = el.clientWidth || width;
    const h = el.clientHeight || height;
    const pr = ev.pointerType === "pen" ? (ev.pressure > 0 ? ev.pressure : 0.5) : 0.5;
    return [round4((ev.clientX - o[0]) / w), round4((ev.clientY - o[1]) / h), round2(pr)];
  };
  const point = (e: React.PointerEvent | PointerEvent) => {
    const ne = "nativeEvent" in e ? e.nativeEvent : e;
    return toPoint(ne, origin(ne));
  };
  /** 한 번의 move 에 몰려 온 점들 — 본 이벤트와 기준이 어긋나 보이면 버리고 본 이벤트만 쓴다 */
  const movePoints = (ne: PointerEvent) => {
    const o = origin(ne);
    const main = toPoint(ne, o);
    const evs = typeof ne.getCoalescedEvents === "function" ? ne.getCoalescedEvents() : [];
    if (!evs.length) return [main];
    const pts = evs.map((ev) => toPoint(ev, o));
    const last = pts[pts.length - 1];
    if (Math.abs(last[0] - main[0]) > 0.01 || Math.abs(last[1] - main[1]) > 0.01) return [main];
    return pts;
  };

  const eraseAt = async (pt: [number, number, number]) => {
    const list = await getStrokes(n);
    const r = 0.012; // 쪽 너비의 1.2%
    const hit = list.filter((s) => s.p.some(([x, y]) => Math.hypot((x - pt[0]) * 1, (y - pt[1]) * aspect) < r + s.w / 2000));
    if (!hit.length || !drawing.current) return;
    drawing.current.erased.push(...hit);
    commit(n, list.filter((s) => !hit.includes(s)));
  };

  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "touch" && !finger && onSwipe) {
      swipe.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      return;
    }
    if (e.button > 0 || !canWrite(e)) return;
    if (drawing.current) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* 잡을 수 없는 포인터 — 캡처 없이도 그리기는 된다 */
    }
    const pt = point(e);
    if (tool === "eraser") {
      drawing.current = { id: e.pointerId, stroke: null, erased: [] };
      void eraseAt(pt);
      return;
    }
    drawing.current = { id: e.pointerId, stroke: { t: tool, c: color, w: size, p: [pt] }, erased: [] };
    drawLive();
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drawing.current;
    if (!d || d.id !== e.pointerId) return;
    e.preventDefault();
    const list = movePoints(e.nativeEvent);
    if (!d.stroke) {
      for (const pt of list) void eraseAt(pt);
      return;
    }
    for (const pt of list) {
      const last = d.stroke.p[d.stroke.p.length - 1];
      if (Math.abs(pt[0] - last[0]) + Math.abs(pt[1] - last[1]) < 0.0008) continue;
      d.stroke.p.push(pt);
    }
    drawLive();
  };

  const onUp = async (e: React.PointerEvent<HTMLCanvasElement>) => {
    const sw = swipe.current;
    if (sw && sw.id === e.pointerId) {
      swipe.current = null;
      const dx = e.clientX - sw.x;
      const dy = e.clientY - sw.y;
      if (e.type === "pointerup" && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe?.(dx < 0 ? 1 : -1);
      return;
    }
    const d = drawing.current;
    if (!d || d.id !== e.pointerId) return;
    drawing.current = null;
    clearLive();
    if (!d.stroke) {
      if (d.erased.length) record({ page: n, add: [], remove: d.erased });
      return;
    }
    const s = d.stroke;
    if (s.p.length === 1) s.p.push([s.p[0][0] + 0.0005, s.p[0][1], s.p[0][2]]); // 점 하나도 보이게
    const list = await getStrokes(n);
    commit(n, [...list, s]);
    record({ page: n, add: [s], remove: [] });
  };

  const drawLive = () => {
    const cv = liveCanvas.current;
    const s = drawing.current?.stroke;
    if (!cv || !s) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const W = Math.round(width * dpr);
    const H = Math.round(height * dpr);
    if (cv.width !== W || cv.height !== H) {
      cv.width = W;
      cv.height = H;
    }
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    drawStroke(ctx, s, W, H);
  };
  const clearLive = () => {
    const cv = liveCanvas.current;
    cv?.getContext("2d")?.clearRect(0, 0, cv.width, cv.height);
  };

  return (
    <div
      ref={box}
      id={`ink-p${n}`}
      data-page={n}
      className="relative shrink-0 overflow-hidden rounded-sm bg-white shadow-lg shadow-black/30"
      // 쪽으로 이동할 때 위의 도구 막대에 가리지 않게
      style={{ width, height, scrollMarginTop: 8 }}
    >
      <canvas ref={pdfCanvas} className="absolute inset-0 h-full w-full" />
      <canvas ref={inkCanvas} className="pointer-events-none absolute inset-0 h-full w-full" style={{ mixBlendMode: "multiply" }} />
      <canvas
        ref={liveCanvas}
        className="absolute inset-0 h-full w-full select-none"
        style={{
          mixBlendMode: "multiply",
          // 핀치 확대 금지 — 펜을 쓰다 손바닥이 닿아도 화면이 커지거나 작아지지 않게
          touchAction: finger || onSwipe ? "none" : "pan-x pan-y",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
          cursor: tool === "eraser" ? "cell" : "crosshair",
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={(e) => void onUp(e)}
        onPointerCancel={(e) => void onUp(e)}
        onContextMenu={(e) => e.preventDefault()}
      />
      <span className="pointer-events-none absolute bottom-1 right-2 text-[10px] text-zinc-400">{n}</span>
    </div>
  );
}

/* ── 획 그리기 ─────────────────────────────────────────── */

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke, W: number, H: number) {
  const base = (s.w / 1000) * W;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = s.c;
  if (s.t === "hl") {
    // 형광펜 — 한 번에 그려야 겹친 곳이 진해지지 않는다
    ctx.globalAlpha = 0.38;
    ctx.lineCap = "butt";
    ctx.lineWidth = base;
    ctx.beginPath();
    s.p.forEach(([x, y], i) => (i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)));
    ctx.stroke();
    ctx.globalAlpha = 1;
    return;
  }
  ctx.globalAlpha = 1;
  const pts = s.p;
  if (pts.length < 2) return;
  // 펜 — 압력에 따라 굵기가 바뀌도록 짧은 곡선 조각으로 잇는다
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0, p0] = pts[i - 1];
    const [x1, y1, p1] = pts[i];
    const pm = (p0 + p1) / 2;
    ctx.lineWidth = Math.max(0.6, base * (0.45 + pm * 1.1));
    ctx.beginPath();
    if (i >= 2) {
      const [xa, ya] = pts[i - 2];
      // 이전 점과의 중점에서 시작해 현재 점과의 중점까지 — 꺾임 없이 부드럽게
      ctx.moveTo(((xa + x0) / 2) * W, ((ya + y0) / 2) * H);
      ctx.quadraticCurveTo(x0 * W, y0 * H, ((x0 + x1) / 2) * W, ((y0 + y1) / 2) * H);
    } else {
      ctx.moveTo(x0 * W, y0 * H);
      ctx.lineTo(((x0 + x1) / 2) * W, ((y0 + y1) / 2) * H);
    }
    ctx.stroke();
  }
  // 마지막 반 토막
  const [xa, ya] = pts[pts.length - 2];
  const [xb, yb, pb] = pts[pts.length - 1];
  ctx.lineWidth = Math.max(0.6, base * (0.45 + pb * 1.1));
  ctx.beginPath();
  ctx.moveTo(((xa + xb) / 2) * W, ((ya + yb) / 2) * H);
  ctx.lineTo(xb * W, yb * H);
  ctx.stroke();
}

const round4 = (v: number) => Math.round(v * 10000) / 10000;
const round2 = (v: number) => Math.round(v * 100) / 100;
