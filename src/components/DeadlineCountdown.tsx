"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Hourglass } from "lucide-react";

type Left = { days: number; hours: number; minutes: number; seconds: number };

function timeLeft(until: number, now: number): Left | null {
  const ms = until - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** Ticks every second. Renders nothing on the server, so there's no hydration mismatch. */
function useCountdown(closesAt: string) {
  const until = new Date(closesAt).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start the clock once mounted
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return { ready: now !== null, left: now === null ? null : timeLeft(until, now) };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Slim strip at the top of the navbar, on every page, counting down to the
 * earliest closing date among the open roles. Hidden once applications close.
 */
export function NavHiringStrip({
  closesAt,
  roleCount,
}: {
  /** ISO timestamp with offset, from deadlineEnd() */
  closesAt: string;
  roleCount: number;
}) {
  const { ready, left } = useCountdown(closesAt);
  if (ready && left === null) return null;

  const clock = left
    ? `${left.days}d ${pad(left.hours)}h ${pad(left.minutes)}m ${pad(left.seconds)}s`
    : "--d --h --m --s";

  return (
    <div role="timer" aria-live="off" className="relative bg-navy-900 text-white">
      <Link
        href="/careers"
        className="group mx-auto flex h-9 w-full max-w-[100rem] items-center justify-center gap-2 px-4 text-[0.8rem] sm:gap-3 sm:text-sm"
      >
        <Hourglass className="h-3.5 w-3.5 shrink-0 animate-pulse text-gold-400" />
        <span className="font-semibold">
          <span className="hidden sm:inline">
            We&rsquo;re hiring &middot; {roleCount} open role{roleCount === 1 ? "" : "s"} &middot;{" "}
          </span>
          <span className="sm:hidden">Hiring &middot; </span>
          <span className="text-silver-300">applications close in</span>
        </span>
        <span className="rounded-md bg-gold-500 px-2 py-0.5 font-display font-bold tabular-nums text-navy-900">
          {clock}
        </span>
        <span className="hidden items-center gap-1 font-semibold text-gold-400 group-hover:underline md:inline-flex">
          View jobs <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </div>
  );
}

/** Small "12 days left" pill for job cards. */
export function DaysLeftBadge({ closesAt }: { closesAt: string }) {
  const { ready, left } = useCountdown(closesAt);
  if (!ready) return null;
  const text = !left
    ? "Closed"
    : left.days === 0
      ? "Closes today"
      : `${left.days} day${left.days === 1 ? "" : "s"} left`;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide ${
        left ? "bg-navy-900 text-gold-400" : "bg-silver-200 text-silver-600"
      }`}
    >
      <Hourglass className="h-3 w-3" /> {text}
    </span>
  );
}
