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
      cardEl.style.transform = `translateX(${dir * 160}px) translateY(-16px) rotate(${dir * 14}deg)`;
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
        const sway = Math.sin(phase) * 0.65 + dir * 0.25;
        const dx = sway * 22;
        const dy = -Math.abs(sway) * 5;
        const rot = sway * 6;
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
    <div className="mx-auto mb-4 flex justify-center">
      {/* Mobile Phone Frame */}
      <div className="relative mx-auto w-full max-w-[310px]">
        {/* Screen Content Area */}
        <div className="relative mx-[38px] mt-[26px] mb-[26px] overflow-hidden rounded-[24px] bg-slate-100 px-[4px] pt-[34px] pb-[12px]">
          {/* Scaled Job Card */}
          <div className="relative mx-auto h-[360px] w-[224px]">
            <div
              className="origin-top-left scale-[0.55]"
              style={{ width: "390px" }}
            >
              <article
                ref={cardRef}
                className={cn(
                  "relative flex min-h-[620px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-white px-[20px] pt-[20px] pb-[16px] text-left text-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-[opacity,transform] duration-150",
                  cardVisible
                    ? "opacity-100"
                    : "translate-y-[8px] scale-[0.985] opacity-0"
                )}
              >
                {/* APPLY / SKIP Stamps */}
                <div
                  ref={stampApplyRef}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-[10px] border-[3px] border-[#1A8F4C] bg-white/85 px-[16px] py-[5px] text-base sm:text-xl font-extrabold tracking-[1.5px] text-[#1A8F4C] opacity-0 shadow-sm"
                >
                  APPLY
                </div>
                <div
                  ref={stampSkipRef}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-[10px] border-[3px] border-[#64748B] bg-white/55 px-[16px] py-[5px] text-base sm:text-xl font-extrabold tracking-[1.5px] text-[#64748B] opacity-0 shadow-sm"
                >
                  SKIP
                </div>

                {/* Card Header */}
                <div className="flex items-start gap-[11px]">
                  <div
                    className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[12px] text-white"
                    style={{ background: role.k }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-[#0F172A]">
                      {role.co}
                    </div>
                    <div className="mt-[2px] flex items-center gap-[4px] truncate text-sm font-medium text-[#475569]">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {role.loc}
                    </div>
                  </div>

                  {/* Match Ring */}
                  <div className="relative h-[60px] w-[60px] shrink-0">
                    <svg viewBox="0 0 54 54" className="h-[60px] w-[60px] -rotate-90">
                      <circle
                        cx="27"
                        cy="27"
                        r="22"
                        fill="none"
                        stroke="#E6E9F2"
                        strokeWidth="4.5"
                      />
                      <circle
                        cx="27"
                        cy="27"
                        r="22"
                        fill="none"
                        stroke="#1A8F4C"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE.toFixed(1)}
                        strokeDashoffset={dashOffset.toFixed(1)}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                      <strong className="text-sm font-extrabold text-[#1A8F4C]">
                        {role.m}%
                      </strong>
                      <span className="mt-[2px] text-xs font-bold tracking-[0.4px] text-[#6B7280] uppercase">
                        Match
                      </span>
                    </div>
                  </div>
                </div>

                {/* Role Title & Meta */}
                <h4 className="mt-[12px] text-base sm:text-xl font-bold tracking-[-0.2px] text-[#0F172A]">
                  {role.label}
                </h4>
                <div className="mt-[3px] text-sm font-medium text-[#64748B]">
                  {role.cat} · {role.ago} ago
                </div>

                {/* Good Match Banner */}
                <div className="mt-[12px] flex items-center gap-[8px] rounded-[10px] bg-[#ECFDF5] px-[10px] py-[8px] text-sm font-medium text-[#065F46]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.4"
                    className="shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <strong className="font-bold text-[#047857]">Good match</strong>{" "}
                    for your skills and experience
                  </span>
                </div>

                {/* Specs Grid */}
                <div className="mt-[10px] grid grid-cols-2 gap-[6px]">
                  <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-xs font-semibold text-[#1E293B]">
                    <span className="truncate">{role.mode}</span>
                  </div>
                  <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-xs font-semibold text-[#1E293B]">
                    <span className="shrink-0 font-bold text-[#64748B]">₹</span>
                    <span className="truncate">{role.pay}</span>
                  </div>
                  <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-xs font-semibold text-[#1E293B]">
                    <span className="truncate">{role.exp}</span>
                  </div>
                  <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-xs font-semibold text-[#1E293B]">
                    <span className="truncate">Full time</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-[9px] flex flex-wrap gap-[5px]">
                  {role.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#F1F5F9] px-[9px] py-[3px] text-xs font-semibold text-[#334155]"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="rounded-full bg-[#F1F5F9] px-[9px] py-[3px] text-xs font-semibold text-[#334155]">
                    +2 more
                  </span>
                </div>

                {/* Why it matches */}
                <div className="mt-[12px] border-t border-[#E5E9F2] pt-[10px]">
                  <div className="mb-[8px] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0F172A]">
                      Why {role.m}% match
                    </span>
                    <span className="font-medium text-[#64748B]">
                      {role.m} / 100 pts
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-[8px]">
                    {role.sc.map((v, idx) => {
                      const pct = Math.round((v / BREAKDOWN_MAX[idx]) * 100);
                      return (
                        <div key={BREAKDOWN_NAMES[idx]} className="text-left">
                          <span className="block text-xs font-medium text-[#64748B]">
                            {BREAKDOWN_NAMES[idx]}
                          </span>
                          <span className="mt-[1px] block text-xs font-bold text-[#0F172A]">
                            {v}/{BREAKDOWN_MAX[idx]}
                          </span>
                          <span className="mt-[4px] block h-[4px] overflow-hidden rounded-full bg-[#E2E8F0]">
                            <i
                              className={cn(
                                "block h-full min-w-[6px] rounded-full",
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
                <div className="mt-[22px] flex items-start gap-[12px]">
                  <button
                    type="button"
                    onClick={() => commit(-1)}
                    aria-label="Skip job"
                    className="flex h-[40px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[11px] border border-[#FECACA] bg-[#FEF2F2] text-sm font-semibold text-[#B91C1C]"
                  >
                    <span>Skip</span>
                  </button>

                  <div className="flex flex-col items-center gap-[3px]">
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
                        "grid h-[40px] w-[40px] cursor-pointer place-items-center rounded-[11px] border",
                        bookmarked[cur]
                          ? "border-[#1E63F0] bg-[#EFF6FF] text-[#1E63F0]"
                          : "border-[#E2E8F0] bg-white text-[#475569]"
                      )}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill={bookmarked[cur] ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2.1"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>
                    <span className="text-xs font-medium text-[#F87171]">
                      Sample job
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => commit(1)}
                    aria-label="Apply to job"
                    className="flex h-[40px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[11px] border-0 bg-[#15803D] text-sm font-semibold text-white"
                  >
                    <span>Apply</span>
                  </button>
                </div>
              </article>
            </div>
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
