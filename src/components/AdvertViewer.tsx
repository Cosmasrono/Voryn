"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, FileDown, X } from "lucide-react";

/**
 * Shows a job advert's pages inline, and full-screen on the same page when a
 * page is clicked - the advert never opens in a new tab.
 */
export default function AdvertViewer({
  title,
  pages,
  pdf,
}: {
  title: string;
  pages: string[];
  pdf: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const frame = requestAnimationFrame(() =>
      pageRefs.current[open]?.scrollIntoView({ block: "start" }),
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const alt = (i: number) => `${title} job advert, page ${i + 1} of ${pages.length}`;

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="inline-flex items-center gap-2 rounded-full bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          <Expand className="h-4 w-4" /> View full screen
        </button>
        <a
          href={pdf}
          download
          className="inline-flex items-center gap-2 rounded-full border border-silver-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:border-navy-300"
        >
          <FileDown className="h-4 w-4" /> Download PDF
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {pages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Enlarge page ${i + 1} of the advert`}
            className="group relative block cursor-zoom-in overflow-hidden rounded-xl border border-silver-200 bg-white text-left shadow-md transition-shadow hover:shadow-xl"
          >
            <Image
              src={src}
              alt={alt(i)}
              width={1191}
              height={1684}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
              priority={i === 0}
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy-900/80 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="h-3.5 w-3.5" /> Enlarge
            </span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} job advert`}
          className="fixed inset-0 z-[1000] flex flex-col bg-navy-950/95 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div
            className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="truncate font-display font-bold">{title} &mdash; job advert</p>
            <div className="flex items-center gap-2">
              <a
                href={pdf}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                <FileDown className="h-4 w-4" />
                <span className="hidden sm:inline">Download</span>
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close advert"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-6 sm:px-6">
            <div className="mx-auto max-w-4xl space-y-6">
              {pages.map((src, i) => (
                <div
                  key={src}
                  ref={(el) => {
                    pageRefs.current[i] = el;
                  }}
                  className="scroll-mt-6 overflow-hidden rounded-lg bg-white shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={src}
                    alt={alt(i)}
                    width={1191}
                    height={1684}
                    sizes="(min-width: 896px) 896px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
