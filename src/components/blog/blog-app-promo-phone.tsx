"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PromoRoleItem {
  label: string;
  co: string;
  loc: string;
  cat: string;
  ago: string;
  mode: string;
  pay: string;
  exp: string;
  m: number;
  sc: [number, number, number, number, number];
  k: string;
  tags: [string, string, string];
}

const PROMO_ROLES: PromoRoleItem[] = [
  {
    label: "Digital Marketer",
    co: "Pixel & Co",
    loc: "Delhi",
    cat: "Marketing",
    ago: "3h",
    mode: "Hybrid",
    pay: "3.5 – 5 LPA",
    exp: "2 – 4 years",
    m: 84,
    sc: [34, 13, 12, 8, 17],
    k: "#BE185D",
    tags: ["SEO", "Meta Ads", "Analytics"],
  },
  {
    label: "Sales Executive",
    co: "Orbit Foods",
    loc: "Noida, UP",
    cat: "Sales & BD",
    ago: "2h",
    mode: "Onsite",
    pay: "3 – 4.5 LPA",
    exp: "1 – 3 years",
    m: 86,
    sc: [34, 13, 13, 8, 18],
    k: "#1E63F0",
    tags: ["B2B sales", "Hindi + English", "CRM"],
  },
  {
    label: "Accountant",
    co: "Kaveri Traders",
    loc: "Lucknow, UP",
    cat: "Finance",
    ago: "5h",
    mode: "Onsite",
    pay: "2.4 – 3.5 LPA",
    exp: "2 – 4 years",
    m: 88,
    sc: [36, 13, 13, 9, 17],
    k: "#0F8F6B",
    tags: ["Tally Prime", "GST filing", "MS Excel"],
  },
  {
    label: "Software Developer",
    co: "Nimbus Labs",
    loc: "Noida, UP",
    cat: "IT & Software",
    ago: "2h",
    mode: "Hybrid",
    pay: "8 – 12 LPA",
    exp: "2 – 4 years",
    m: 91,
    sc: [37, 14, 14, 9, 17],
    k: "#6D28D9",
    tags: ["React", "Node.js", "SQL"],
  },
];

const BREAKDOWN_MAX = [40, 15, 15, 10, 20] as const;
const BREAKDOWN_NAMES = ["Skills", "Exp.", "Role", "Salary", "Other"] as const;
const AUTO_DIRS = [1, -1, 1, 1] as const;
const CIRCUMFERENCE = 2 * Math.PI * 22;

export function BlogAppPromoPhone() {
  const [cur, setCur] = useState(0);
  const [bookmarked, setBookmarked] = useState<boolean[]>(() =>
    Array(PROMO_ROLES.length).fill(false)
  );
  const [cardVisible, setCardVisible] = useState(true);

  const cardRef = useRef<HTMLElement>(null);
  const stampApplyRef = useRef<HTMLDivElement>(null);
  const stampSkipRef = useRef<HTMLDivElement>(null);
  const curRef = useRef(0);
  const simRef = useRef({
    busy: false,
    reducedMotion: false,
    idleTimer: null as ReturnType<typeof setTimeout> | null,
    swapTimer: null as ReturnType<typeof setTimeout> | null,
    commitTimer: null as ReturnType<typeof setTimeout> | null,
  });

  useEffect(() => {
    curRef.current = cur;
  }, [cur]);

  const commit = useCallback((dir: 1 | -1) => {
    const sim = simRef.current;
    if (sim.busy) return;
    sim.busy = true;

    const cardEl = cardRef.current;
    const applyEl = stampApplyRef.current;
    const skipEl = stampSkipRef.current;

    if (applyEl) applyEl.style.opacity = dir > 0 ? "1" : "0";
    if (skipEl) skipEl.style.opacity = dir < 0 ? "1" : "0";

    if (cardEl) {
      cardEl.style.transition =
        "transform 0.34s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease";
      cardEl.style.transform = `translateX(${dir * 120}%) translateY(-10px) rotate(${dir * 10}deg)`;
      cardEl.style.opacity = "0";
    }

    sim.swapTimer = setTimeout(() => {
      setCardVisible(false);
      setCur((prev) => (prev + 1) % PROMO_ROLES.length);

      if (cardEl) {
        cardEl.style.transition = "none";
        cardEl.style.transform = "translateX(0) translateY(8px) scale(0.985)";
        cardEl.style.opacity = "0";
      }
      if (applyEl) applyEl.style.opacity = "0";
      if (skipEl) skipEl.style.opacity = "0";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (cardEl) {
            cardEl.style.transition =
              "transform 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease";
            cardEl.style.transform = "";
            cardEl.style.opacity = "";
          }
          setCardVisible(true);
          sim.busy = false;
        });
      });
    }, 340);
  }, []);

  useEffect(() => {
    const sim = simRef.current;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    sim.reducedMotion = mediaQuery.matches;

    let rafId = 0;
    let phase = 0;

    const tick = () => {
      const cardEl = cardRef.current;
      const applyEl = stampApplyRef.current;
      const skipEl = stampSkipRef.current;

      if (!sim.reducedMotion && !sim.busy && cardEl) {
        phase += 0.022;
        const dir = AUTO_DIRS[curRef.current % AUTO_DIRS.length];
        const sway = Math.sin(phase) * 0.55 + dir * 0.2;
        const dx = sway * 3;
        const dy = -Math.abs(sway) * 1.5;
        const rot = sway * 1.2;
        cardEl.style.transform = `translateX(${dx.toFixed(1)}px) translateY(${dy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;

        if (applyEl) {
          applyEl.style.opacity =
            sway > 0.35 ? Math.min(1, (sway - 0.35) * 2.4).toFixed(2) : "0";
        }
        if (skipEl) {
          skipEl.style.opacity =
            sway < -0.35 ? Math.min(1, (-sway - 0.35) * 2.4).toFixed(2) : "0";
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const scheduleAutoCommit = () => {
      if (sim.reducedMotion) return;
      sim.idleTimer = setTimeout(() => {
        const dir = AUTO_DIRS[curRef.current % AUTO_DIRS.length];
        commit(dir);
        scheduleAutoCommit();
      }, 3400);
    };

    rafId = requestAnimationFrame(tick);
    scheduleAutoCommit();

    return () => {
      cancelAnimationFrame(rafId);
      if (sim.idleTimer) clearTimeout(sim.idleTimer);
      if (sim.swapTimer) clearTimeout(sim.swapTimer);
      if (sim.commitTimer) clearTimeout(sim.commitTimer);
    };
  }, [commit]);

  const role = PROMO_ROLES[cur];
  const dashOffset = CIRCUMFERENCE * (1 - role.m / 100);

  return (
    <div className="mx-auto mb-4 flex w-full justify-center">
      {/* Mobile Phone Frame */}
      <div className="relative mx-auto aspect-7/10 w-full max-w-70">
        {/* Screen Content Area — aligned to transparent cutout of phone-frame.png */}
        <div className="absolute top-[8.2%] right-[16.5%] bottom-[7.8%] left-[16.4%] flex flex-col overflow-hidden rounded-[22px] bg-white px-1.5 pt-1 pb-0.5">
          {/* Status Bar (Time, Camera clearance, Wi-Fi / Signal / Battery) */}
          <div
            aria-hidden="true"
            className="flex h-4 shrink-0 items-center justify-between px-2.5 text-[#0F172A]"
          >
            <span className="text-[7px] leading-none font-semibold tracking-tight tabular-nums">
              12:30
            </span>
            <div className="flex items-center gap-1">
              {/* Wi-Fi */}
              <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 18a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Zm0-4.5c2.4 0 4.58.97 6.16 2.54l-1.77 1.77A6.22 6.22 0 0 0 12 16a6.22 6.22 0 0 0-4.39 1.81l-1.77-1.77A8.69 8.69 0 0 1 12 13.5Zm0-4.5c3.64 0 6.94 1.47 9.33 3.85l-1.77 1.77A10.7 10.7 0 0 0 12 11.5a10.7 10.7 0 0 0-7.56 3.12l-1.77-1.77A13.18 13.18 0 0 1 12 9Z" />
              </svg>
              {/* Cellular Signal */}
              <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 20h3v-4H2v4Zm5 0h3v-7H7v7Zm5 0h3v-10h-3v10Zm5 0h3V4h-3v16Z" />
              </svg>
              {/* Battery */}
              <svg width="7" height="8" viewBox="0 0 14 24" fill="currentColor">
                <rect x="4" y="1" width="6" height="2.5" rx="0.8" />
                <rect x="1.5" y="4" width="11" height="19" rx="2" />
              </svg>
            </div>
          </div>

          {/* Job Card fitted cleanly inside the screen without overflow */}
          <article
            ref={cardRef}
            className={cn(
              "relative flex min-h-0 flex-1 w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white px-3 pt-3 pb-2.5 text-left text-[#0F172A] shadow-[0_8px_20px_rgba(15,23,42,0.1)] transition-[opacity,transform] duration-150",
              cardVisible
                ? "opacity-100"
                : "translate-y-1.5 scale-[0.98] opacity-0"
            )}
          >
            {/* APPLY / SKIP Stamps */}
            <div
              ref={stampApplyRef}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-md border-2 border-[#1A8F4C] bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#1A8F4C] opacity-0 shadow-sm"
            >
              APPLY
            </div>
            <div
              ref={stampSkipRef}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-md border-2 border-[#64748B] bg-white/85 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#64748B] opacity-0 shadow-sm"
            >
              SKIP
            </div>

            {/* Card Header */}
            <div className="flex items-center gap-2">
              <div
                className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white"
                style={{ background: role.k }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <div className="truncate text-[9.5px] leading-tight font-semibold text-[#0F172A]">
                  {role.co}
                </div>
                <div className="mt-0.5 flex items-center gap-0.5 truncate text-[8px] leading-tight font-medium text-[#475569]">
                  <svg
                    width="8.5"
                    height="8.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="truncate">{role.loc}</span>
                </div>
              </div>

              {/* Match Ring */}
              <div className="relative h-9 w-9 shrink-0">
                <svg viewBox="0 0 54 54" className="h-9 w-9 -rotate-90">
                  <circle
                    cx="27"
                    cy="27"
                    r="22"
                    fill="none"
                    stroke="#E6E9F2"
                    strokeWidth="5"
                  />
                  <circle
                    cx="27"
                    cy="27"
                    r="22"
                    fill="none"
                    stroke="#1A8F4C"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE.toFixed(1)}
                    strokeDashoffset={dashOffset.toFixed(1)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <strong className="text-[8px] font-extrabold text-[#1A8F4C]">
                    {role.m}%
                  </strong>
                  <span className="text-[4.5px] font-bold tracking-tight text-[#6B7280] uppercase">
                    Match
                  </span>
                </div>
              </div>
            </div>

            {/* Role Title & Meta */}
            <div>
              <h4 className="truncate text-[12px] leading-tight font-bold tracking-tight text-[#0F172A]">
                {role.label}
              </h4>
              <div className="mt-0.5 truncate text-[8px] font-medium text-[#64748B]">
                {role.cat} · {role.ago} ago
              </div>
            </div>

            {/* Good Match Banner */}
            <div className="flex items-center gap-1.5 rounded-md bg-success-50 px-2 py-1.5 text-[7px] leading-tight font-medium text-[#065F46]">
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#059669"
                strokeWidth="2.8"
                className="shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="truncate">
                <strong className="font-bold text-[#047857]">Good match</strong>{" "}
                for your skills
              </span>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[7.5px] font-semibold text-[#1E293B]">
                <span className="truncate">{role.mode}</span>
              </div>
              <div className="flex items-center gap-0.5 rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[7.5px] font-semibold text-[#1E293B]">
                <span className="shrink-0 font-bold text-[#64748B]">₹</span>
                <span className="truncate">{role.pay}</span>
              </div>
              <div className="flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[7.5px] font-semibold text-[#1E293B]">
                <span className="truncate">{role.exp}</span>
              </div>
              <div className="flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[7.5px] font-semibold text-[#1E293B]">
                <span className="truncate">Full time</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-hidden">
              {role.tags.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="truncate whitespace-nowrap rounded-full bg-[#F1F5F9] px-1.5 py-0.5 text-[6.5px] font-semibold text-blog-takeaway-text"
                >
                  {t}
                </span>
              ))}
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F1F5F9] px-1.5 py-0.5 text-[6.5px] font-semibold text-blog-takeaway-text">
                +2 more
              </span>
            </div>

            {/* Why it matches */}
            <div className="border-t border-[#E5E9F2] pt-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[7px]">
                <span className="font-bold text-[#0F172A]">
                  Why {role.m}% match
                </span>
                <span className="font-medium text-[#64748B]">
                  {role.m}/100 pts
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {role.sc.map((v, idx) => {
                  const pct = Math.round((v / BREAKDOWN_MAX[idx]) * 100);
                  return (
                    <div key={BREAKDOWN_NAMES[idx]} className="min-w-0 text-left">
                      <span className="block truncate text-[6px] font-medium text-[#64748B]">
                        {BREAKDOWN_NAMES[idx]}
                      </span>
                      <span className="block text-[6.5px] font-bold text-[#0F172A]">
                        {v}/{BREAKDOWN_MAX[idx]}
                      </span>
                      <span className="mt-0.5 block h-1 overflow-hidden rounded-full bg-[#E2E8F0]">
                        <i
                          className={cn(
                            "block h-full rounded-full",
                            pct < 50 ? "bg-[#F43F5E]" : "bg-success-700"
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Row */}
            <div className="flex items-start gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => commit(-1)}
                aria-label="Skip job"
                className="flex h-7 flex-1 cursor-pointer items-center justify-center rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[8px] font-semibold text-[#B91C1C]"
              >
                Skip
              </button>

              <div className="flex flex-col items-center gap-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setBookmarked((prev) => {
                      const next = [...prev];
                      next[cur] = !next[cur];
                      return next;
                    })
                  }
                  aria-label={
                    bookmarked[cur] ? "Remove bookmark" : "Bookmark job"
                  }
                  aria-pressed={bookmarked[cur]}
                  className={cn(
                    "grid h-7 w-7 cursor-pointer place-items-center rounded-lg border",
                    bookmarked[cur]
                      ? "border-[#1E63F0] bg-brand-50 text-[#1E63F0]"
                      : "border-[#E2E8F0] bg-white text-[#475569]"
                  )}
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill={bookmarked[cur] ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2.1"
                  >
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
                <span className="text-[6px] leading-none font-medium text-[#F87171]">
                  Sample job
                </span>
              </div>

              <button
                type="button"
                onClick={() => commit(1)}
                aria-label="Apply to job"
                className="flex h-7 flex-1 cursor-pointer items-center justify-center rounded-lg border-0 bg-success-700 text-[8px] font-semibold text-white"
              >
                Apply
              </button>
            </div>
          </article>

          {/* Bottom Android Navigation Bar (3 icons) */}
          <div
            aria-hidden="true"
            className="flex h-4 shrink-0 items-center justify-around px-6 text-[#64748B]"
          >
            {/* Recents */}
            <svg width="7.5" height="7.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M5 5v14M12 5v14M19 5v14" strokeLinecap="round" />
            </svg>
            {/* Home */}
            <svg width="7.5" height="7.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <rect x="4" y="4" width="16" height="16" rx="4" />
            </svg>
            {/* Back */}
            <svg width="7.5" height="7.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        </div>

        {/* Phone Frame Image Overlay */}
        <img
          src="/images/phone-frame.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full object-fill"
        />
      </div>
    </div>
  );
}
