"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Gate } from "@/components/gate";
import { InkViewer } from "@/components/ink-viewer";
import { COURSE } from "@/lib/course";
import { inkDoc, inkFileUrl } from "@/lib/ink";

/**
 * 한글판 PDF 보며 필기 — /ink?d=<PDF 번호>&p=<쪽>
 * 정적 빌드라 주소 인자는 화면에서 읽는다.
 */
export default function InkPage() {
  return (
    <Gate>
      <Suspense fallback={<p className="py-16 text-center text-[14px] text-zinc-400">여는 중…</p>}>
        <Inner />
      </Suspense>
    </Gate>
  );
}

function Inner() {
  const q = useSearchParams();
  const n = Number(q.get("d") ?? "0");
  const p = Number(q.get("p") ?? "0") || undefined;
  const file = COURSE.pdfs?.[n - 1];
  const url = inkFileUrl(COURSE, n);
  if (!file || !url) {
    return <p className="py-16 text-center text-[14px] text-zinc-400">필기할 수 있는 PDF가 아니에요.</p>;
  }
  return <InkViewer key={n} doc={inkDoc(n)} url={url} title={COURSE.notesPdfKind === "korean" ? `${file} · 한국어판` : file} backHref={`/pdf/${n}`} startPage={p} skip={COURSE.notesPdfSkip?.[file]} />;
}
