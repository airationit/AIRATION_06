"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RoleItem {
  label: string;
  chipLabel: string;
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
  img: string;
  x: string;
  y: string;
}

const ROLES: RoleItem[] = [
  {
    label: "Sales Executive",
    chipLabel: "Sales Jobs",
    co: "Orbit Foods",
    loc: "Noida, Uttar Pradesh",
    cat: "Sales & Business Development",
    ago: "2h",
    mode: "Onsite",
    pay: "3 \u2013 4.5 LPA",
    exp: "1 \u2013 3 years",
    m: 86,
    sc: [34, 13, 13, 8, 18],
    k: "#1E63F0",
    tags: ["B2B sales", "Hindi + English", "CRM"],
    img: "/images/showcase/role-0.jpg",
    x: "10%",
    y: "26%",
  },
  {
    label: "Accountant",
    chipLabel: "Accountant Jobs",
    co: "Kaveri Traders",
    loc: "Lucknow, Uttar Pradesh",
    cat: "Accounting & Finance",
    ago: "5h",
    mode: "Onsite",
    pay: "2.4 \u2013 3.5 LPA",
    exp: "2 \u2013 4 years",
    m: 88,
    sc: [36, 13, 13, 9, 17],
    k: "#0F8F6B",
    tags: ["Tally Prime", "GST filing", "MS Excel"],
    img: "/images/showcase/role-1.jpg",
    x: "24%",
    y: "16%",
  },
  {
    label: "HR Executive",
    chipLabel: "HR Jobs",
    co: "Bluepine Services",
    loc: "Gurugram, Haryana",
    cat: "Human Resources",
    ago: "1d",
    mode: "Onsite",
    pay: "3 \u2013 4 LPA",
    exp: "1 \u2013 3 years",
    m: 82,
    sc: [33, 12, 12, 8, 17],
    k: "#C2410C",
    tags: ["Recruitment", "Screening", "Onboarding"],
    img: "/images/showcase/role-2.jpg",
    x: "12%",
    y: "70%",
  },
  {
    label: "Software Developer",
    chipLabel: "Developer Jobs",
    co: "Nimbus Labs",
    loc: "Noida, Uttar Pradesh",
    cat: "IT & Software",
    ago: "2h",
    mode: "Hybrid",
    pay: "8 \u2013 12 LPA",
    exp: "2 \u2013 4 years",
    m: 91,
    sc: [37, 14, 14, 9, 17],
    k: "#6D28D9",
    tags: ["React", "Node.js", "SQL"],
    img: "/images/showcase/role-3.jpg",
    x: "25%",
    y: "80%",
  },
  {
    label: "Digital Marketer",
    chipLabel: "Marketing Jobs",
    co: "Pixel & Co",
    loc: "Delhi",
    cat: "Marketing",
    ago: "3h",
    mode: "Hybrid",
    pay: "3.5 \u2013 5 LPA",
    exp: "2 \u2013 4 years",
    m: 84,
    sc: [34, 13, 12, 8, 17],
    k: "#BE185D",
    tags: ["SEO", "Meta Ads", "Analytics"],
    img: "/images/showcase/role-4.jpg",
    x: "76%",
    y: "16%",
  },
  {
    label: "Operations Manager",
    chipLabel: "Operations Jobs",
    co: "Stackline Logistics",
    loc: "Lucknow, Uttar Pradesh",
    cat: "Operations",
    ago: "1d",
    mode: "Onsite",
    pay: "6 \u2013 8 LPA",
    exp: "3 \u2013 5 years",
    m: 87,
    sc: [35, 13, 13, 9, 17],
    k: "#334155",
    tags: ["Team handling", "MIS reports", "Vendors"],
    img: "/images/showcase/role-5.jpg",
    x: "89%",
    y: "26%",
  },
  {
    label: "Customer Support",
    chipLabel: "Support Jobs",
    co: "Helio Telecom",
    loc: "Lucknow, Uttar Pradesh",
    cat: "Customer Support",
    ago: "6h",
    mode: "Onsite",
    pay: "2 \u2013 3 LPA",
    exp: "0 \u2013 2 years",
    m: 79,
    sc: [32, 12, 12, 7, 16],
    k: "#0E7490",
    tags: ["Hindi + English", "Chat support", "Shifts"],
    img: "/images/showcase/role-6.jpg",
    x: "75%",
    y: "80%",
  },
  {
    label: "Data Analyst",
    chipLabel: "Data Analyst Jobs",
    co: "Quantix Analytics",
    loc: "Gurugram, Haryana",
    cat: "Data & Analytics",
    ago: "3h",
    mode: "Hybrid",
    pay: "5 \u2013 8 LPA",
    exp: "1 \u2013 3 years",
    m: 90,
    sc: [36, 14, 14, 9, 17],
    k: "#0369A1",
    tags: ["SQL", "MS Excel", "Power BI"],
    img: "/images/showcase/role-7.jpg",
    x: "90%",
    y: "72%",
  },
];

const BREAKDOWN_MAX = [40, 15, 15, 10, 20] as const;
const BREAKDOWN_NAMES = ["Skills", "Exp.", "Role", "Salary", "Other"] as const;
const AUTO_DIRS = [1, -1, 1, 1, -1, 1, 1] as const;
const CIRCUMFERENCE = 2 * Math.PI * 22;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function JobSwipeShowcase() {
  const [cur, setCur] = useState(0);
  const [roleStates, setRoleStates] = useState<number[]>(() =>
    Array(ROLES.length).fill(0)
  );
  const [bookmarked, setBookmarked] = useState<boolean[]>(() =>
    Array(ROLES.length).fill(false)
  );
  const [cardVisible, setCardVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerNewRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const stampApplyRef = useRef<HTMLDivElement>(null);
  const stampSkipRef = useRef<HTMLDivElement>(null);
  const hintLeftRef = useRef<HTMLDivElement>(null);
  const hintRightRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const curRef = useRef(0);
  const roleStatesRef = useRef<number[]>(Array(ROLES.length).fill(0));
  const simRef = useRef({
    pct: 50,
    target: 50,
    cn: 0,
    tn: 0,
    interacted: false,
    busy: false,
    armed: true,
    overChip: false,
    holdT: 0,
    idleTimer: null as ReturnType<typeof setTimeout> | null,
    swapTimer: null as ReturnType<typeof setTimeout> | null,
    commitTimer: null as ReturnType<typeof setTimeout> | null,
    reducedMotion: false,
  });

  useEffect(() => {
    curRef.current = cur;
  }, [cur]);

  useEffect(() => {
    roleStatesRef.current = roleStates;
  }, [roleStates]);

  const paint = useCallback(() => {
    const sim = simRef.current;
    const stageEl = stageRef.current;
    const wrapEl = wrapRef.current;
    const layerNewEl = layerNewRef.current;
    const lineEl = lineRef.current;
    const knobEl = knobRef.current;
    const cardEl = cardRef.current;
    const deckEl = deckRef.current;

    if (!stageEl || !wrapEl || !layerNewEl || !lineEl || !knobEl || !deckEl) {
      return;
    }

    const p = `${sim.pct.toFixed(2)}%`;
    layerNewEl.style.clipPath = `inset(0 0 0 ${p})`;
    lineEl.style.left = p;
    knobEl.style.left = p;

    const hrOn = sim.cn > 0.5;
    const hlOn = sim.cn < -0.5;
    hintRightRef.current?.classList.toggle("on", hrOn);
    hintLeftRef.current?.classList.toggle("on", hlOn);

    if (cardEl && !sim.busy) {
      const stageWidth = stageEl.getBoundingClientRect().width;
      const dx = sim.cn * Math.min(62, stageWidth * 0.05);
      const dy = -Math.abs(sim.cn) * 8;
      const rot = sim.cn * 9;
      cardEl.style.transform = `translateX(${dx.toFixed(1)}px) translateY(${dy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;

      const op = Math.max(0, Math.min(1, (Math.abs(sim.cn) - 0.12) / 0.45));
      if (stampApplyRef.current) {
        stampApplyRef.current.style.opacity = sim.cn > 0 ? op.toFixed(2) : "0";
      }
      if (stampSkipRef.current) {
        stampSkipRef.current.style.opacity = sim.cn < 0 ? op.toFixed(2) : "0";
      }
      cardEl.classList.toggle("rt", sim.cn > 0.35);
      cardEl.classList.toggle("lf", sim.cn < -0.35);
    }

    const wide = window.innerWidth >= 901;
    const wr = wrapEl.getBoundingClientRect();
    const hx = wr.left + (wr.width * sim.pct) / 100;

    chipRefs.current.forEach((chip) => {
      if (!chip) return;
      if (!wide) {
        chip.classList.remove("gray", "near");
        return;
      }
      const cr = chip.getBoundingClientRect();
      const cx = cr.left + cr.width / 2;
      chip.classList.toggle("gray", cx < hx);
      chip.classList.toggle("near", Math.abs(cx - hx) < 64);
    });
  }, []);

  const commit = useCallback((dir: 1 | -1) => {
    const sim = simRef.current;
    if (sim.busy) return;
    sim.busy = true;
    sim.armed = false;
    sim.holdT = 0;

    const currentIdx = curRef.current;
    const nextStates = [...roleStatesRef.current];
    nextStates[currentIdx] = dir > 0 ? 1 : 2;
    roleStatesRef.current = nextStates;
    setRoleStates(nextStates);

    const cardEl = cardRef.current;
    if (cardEl) {
      cardEl.style.transition =
        "transform .5s cubic-bezier(.3,.6,.3,1), opacity .46s";
      cardEl.style.transform = `translateX(${dir * 560}px) rotate(${dir * 24}deg)`;
      cardEl.style.opacity = "0";
    }

    if (sim.commitTimer) clearTimeout(sim.commitTimer);
    sim.commitTimer = setTimeout(() => {
      let n = roleStatesRef.current.findIndex((s) => s === 0);
      if (n < 0) {
        const reset = Array(ROLES.length).fill(0);
        roleStatesRef.current = reset;
        setRoleStates(reset);
        n = 0;
      }
      curRef.current = n;
      setCur(n);
      sim.cn = 0;
      sim.busy = false;
      if (cardRef.current) {
        cardRef.current.style.transition = "";
        cardRef.current.style.opacity = "";
        cardRef.current.style.transform = "";
      }
    }, 520);
  }, []);

  const showRole = useCallback((i: number) => {
    const sim = simRef.current;
    if (sim.busy || i === curRef.current) return;
    setCardVisible(false);
    if (sim.swapTimer) clearTimeout(sim.swapTimer);
    sim.swapTimer = setTimeout(() => {
      curRef.current = i;
      setCur(i);
      setCardVisible(true);
    }, 110);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 900);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sim = simRef.current;
    sim.reducedMotion = mq.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      sim.reducedMotion = e.matches;
      if (e.matches) {
        sim.pct = 50;
        sim.target = 50;
        sim.cn = 0;
        sim.tn = 0;
        paint();
      }
    };
    mq.addEventListener("change", handleMotionChange);

    let rafId = 0;
    let lastTs = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(64, now - lastTs);
      lastTs = now;

      if (!sim.interacted && !sim.reducedMotion) {
        const t = now;
        const cyc = Math.floor(t / 3200);
        const ph = (t % 3200) / 3200;
        const d = AUTO_DIRS[cyc % AUTO_DIRS.length];
        sim.tn = d * Math.min(1, Math.sin(ph * Math.PI) * 1.3);
        sim.target = 50 + sim.tn * 42;
      }

      if (!sim.busy) {
        const e = sim.armed && !sim.overChip ? sim.tn : 0;
        sim.cn += (e - sim.cn) * 0.2;
        if (Math.abs(sim.cn) < 0.004 && e === 0) sim.cn = 0;

        if (sim.armed && !sim.overChip) {
          if (Math.abs(sim.tn) > 0.6) {
            sim.holdT += dt;
            if (sim.holdT > 220) {
              commit(sim.tn > 0 ? 1 : -1);
            }
          } else {
            sim.holdT = 0;
          }
        } else if (Math.abs(sim.tn) < 0.35) {
          sim.armed = true;
        }
      }

      const diff = sim.target - sim.pct;
      sim.pct = Math.abs(diff) < 0.05 ? sim.target : sim.pct + diff * 0.22;
      paint();
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", handleMotionChange);
      if (sim.idleTimer) clearTimeout(sim.idleTimer);
      if (sim.swapTimer) clearTimeout(sim.swapTimer);
      if (sim.commitTimer) clearTimeout(sim.commitTimer);
    };
  }, [commit, paint]);

  const handlePointerMove = useCallback(
    (clientX: number, targetEl: EventTarget | null) => {
      const sim = simRef.current;
      const wrapEl = wrapRef.current;
      if (!wrapEl) return;

      sim.interacted = true;
      if (sim.idleTimer) clearTimeout(sim.idleTimer);

      const r = wrapEl.getBoundingClientRect();
      const f = clamp((clientX - r.left) / r.width, 0, 1);
      let nextTarget = f * 100;
      sim.tn = clamp((f - 0.5) * 2.15, -1, 1);

      const el = targetEl instanceof HTMLElement ? targetEl : null;
      const chip = el ? el.closest(".showcase-chip") : null;
      sim.overChip = !!chip;

      if (chip && window.innerWidth >= 901) {
        const av = chip.querySelector(".showcase-av")?.getBoundingClientRect();
        if (av) {
          const edge =
            f < 0.5
              ? ((av.right - r.left) / r.width) * 100 + 2
              : ((av.left - r.left) / r.width) * 100 - 2;
          nextTarget = clamp(edge, 4, 96);
        }
      }
      sim.target = nextTarget;
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    const sim = simRef.current;
    sim.tn = 0;
    sim.overChip = false;
    if (sim.idleTimer) clearTimeout(sim.idleTimer);
    sim.idleTimer = setTimeout(() => {
      sim.interacted = false;
    }, 6000);
  }, []);

  const role = ROLES[cur];
  const state = roleStates[cur];
  const dashOffset = CIRCUMFERENCE * (1 - role.m / 100);
  const bannerTier =
    role.m >= 90
      ? { label: "Great match", mid: false }
      : role.m >= 80
        ? { label: "Good match", mid: false }
        : { label: "Fair match", mid: true };

  return (
    <section
      id="swipe-job-application"
      className="relative w-full bg-background text-[#0F172A] antialiased"
      aria-labelledby="job-swipe-heading"
    >
      <div
        ref={wrapRef}
        onPointerEnter={() => {
          simRef.current.interacted = true;
          if (simRef.current.idleTimer) {
            clearTimeout(simRef.current.idleTimer);
          }
        }}
        onPointerMove={(e) => handlePointerMove(e.clientX, e.target)}
        onPointerLeave={handlePointerLeave}
        className="mx-auto w-full max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8 pt-[64px] pb-[48px] max-[900px]:pt-[40px] max-[900px]:pb-[36px]"
      >
        <h2
          id="job-swipe-heading"
          className="mb-[30px] text-center text-[clamp(24px,3.2vw,30px)] leading-[1.2] font-semibold tracking-[-0.6px] text-[#0F172A] max-[900px]:mb-[22px]"
        >
          Like a job? Swipe right to{" "}
          <span className="text-gradient-n">apply</span>.
        </h2>

        <div
          ref={stageRef}
          onTouchStart={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0].clientX, e.target);
            }
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0].clientX, e.target);
            }
          }}
          className="relative isolate h-[641px] overflow-hidden rounded-[18px] bg-[#d9d6cb] shadow-[0_20px_50px_rgba(15,23,42,0.14)] select-none touch-pan-y max-[900px]:h-[590px]"
        >
          {/* Left Layer (Old / Grayscale) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <svg
              className="block h-full w-full grayscale"
              viewBox="0 0 1300 610"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="1300" height="610" fill="#E6E8EC" />
            </svg>
          </div>

          {/* Right Layer (New / Vivid Navy + Teal/Indigo) */}
          <div
            ref={layerNewRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: "inset(0 0 0 50%)" }}
          >
            <svg
              className="block h-full w-full"
              viewBox="0 0 1300 610"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="skN" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#030714" />
                  <stop offset="55%" stopColor="#0A1630" />
                  <stop offset="100%" stopColor="#0B1A38" />
                </linearGradient>
                <radialGradient id="gT" cx="90%" cy="0%" r="60%">
                  <stop offset="0%" stopColor="#10866A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#10866A" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="gB" cx="0%" cy="100%" r="60%">
                  <stop offset="0%" stopColor="#343CB4" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#343CB4" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1300" height="610" fill="url(#skN)" />
              <rect width="1300" height="610" fill="url(#gT)" />
              <rect width="1300" height="610" fill="url(#gB)" />
            </svg>
          </div>

          {/* Left Hint Circle (Skip) */}
          <div
            ref={hintLeftRef}
            aria-hidden="true"
            className="showcase-hint showcase-hint-l"
          >
            ✕
          </div>

          {/* Right Hint Circle (Apply) */}
          <div
            ref={hintRightRef}
            aria-hidden="true"
            className="showcase-hint showcase-hint-r"
          >
            ✓
          </div>

          {/* Job Card Deck */}
          <div
            ref={deckRef}
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 z-[15] w-[min(390px,calc(100%-28px))] -translate-x-1/2 -translate-y-1/2",
              isMobile ? "scale-[0.9]" : "scale-[0.84]",
              "before:absolute before:inset-0 before:translate-y-[8px] before:scale-[0.955] before:rounded-[22px] before:bg-white/90 before:shadow-[0_14px_30px_rgba(15,23,42,0.14)] before:content-['']"
            )}
          >
            <article
              ref={cardRef}
              className={cn(
                "showcase-card relative w-full overflow-hidden rounded-[22px] bg-white px-[18px] pt-[16px] pb-[12px] text-[#0F172A] shadow-[0_26px_60px_rgba(15,23,42,0.28)] transition-[opacity,transform,box-shadow] duration-150",
                cardVisible
                  ? "opacity-100"
                  : "translate-y-[8px] scale-[0.985] opacity-0"
              )}
            >
              {/* APPLY / SKIP Stamps */}
              <div
                ref={stampApplyRef}
                className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-[10px] border-[3px] border-[#1A8F4C] bg-white/85 px-[16px] py-[5px] text-[22px] font-extrabold tracking-[1.5px] text-[#1A8F4C] opacity-0 shadow-sm"
              >
                APPLY
              </div>
              <div
                ref={stampSkipRef}
                className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-[10px] border-[3px] border-[#64748B] bg-white/55 px-[16px] py-[5px] text-[22px] font-extrabold tracking-[1.5px] text-[#64748B] opacity-0 shadow-sm"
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
                  <div className="truncate text-[13.5px] font-semibold text-[#0F172A]">
                    {role.co}
                  </div>
                  <div className="mt-[2px] flex items-center gap-[4px] truncate text-[12px] font-medium text-[#475569]">
                    <svg
                      width="12"
                      height="12"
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
                <div className="relative h-[54px] w-[54px] shrink-0">
                  <svg viewBox="0 0 54 54" className="h-[54px] w-[54px] -rotate-90">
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
                    <strong className="text-[12.5px] font-extrabold text-[#1A8F4C]">
                      {role.m}%
                    </strong>
                    <span className="mt-[2px] text-[7.5px] font-bold tracking-[0.4px] text-[#6B7280] uppercase">
                      Match
                    </span>
                  </div>
                </div>
              </div>

              {/* Title + Subtitle */}
              <h3 className="mt-[10px] truncate text-[19px] font-bold tracking-[-0.4px] text-[#0F172A]">
                {role.label}
              </h3>
              <p className="mt-[2px] truncate text-[12px] font-medium text-[#475569]">
                {role.cat} · {role.ago} ago
                {state === 1 && " · ✓ Applied"}
                {state === 2 && " · ✕ Skipped"}
              </p>

              {/* Match Banner */}
              <div
                className={cn(
                  "mt-[10px] flex items-center gap-[8px] rounded-[11px] px-[11px] py-[8px] text-[12.5px]",
                  bannerTier.mid
                    ? "bg-[#FFF7E6] text-[#B45309]"
                    : "bg-[#E9F8F0] text-[#0F7A41]"
                )}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  className="shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  <strong className="font-bold">{bannerTier.label}</strong> for
                  your skills and experience
                </span>
              </div>

              {/* 2x2 Info Grid */}
              <div className="mt-[10px] grid grid-cols-2 gap-[6px]">
                <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-[12px] font-semibold text-[#1E293B]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                  <span className="truncate">{role.mode}</span>
                </div>
                <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-[12px] font-semibold text-[#1E293B]">
                  <span className="shrink-0 font-bold text-[#64748B]">₹</span>
                  <span className="truncate">{role.pay}</span>
                </div>
                <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-[12px] font-semibold text-[#1E293B]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span className="truncate">{role.exp}</span>
                </div>
                <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E2E8F0] bg-white px-[9px] py-[8px] text-[12px] font-semibold text-[#1E293B]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  <span className="truncate">Full time</span>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-[9px] flex flex-wrap gap-[5px]">
                {role.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#F1F5F9] px-[9px] py-[3px] text-[11px] font-semibold text-[#334155]"
                  >
                    {t}
                  </span>
                ))}
                <span className="rounded-full bg-[#F1F5F9] px-[9px] py-[3px] text-[11px] font-semibold text-[#334155]">
                  +2 more
                </span>
              </div>

              {/* Why it matches */}
              <div className="mt-[12px] border-t border-[#E5E9F2] pt-[10px]">
                <div className="mb-[8px] flex items-center justify-between text-[12px]">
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
                        <span className="block text-[10.5px] font-medium text-[#64748B]">
                          {BREAKDOWN_NAMES[idx]}
                        </span>
                        <span className="mt-[1px] block text-[12px] font-bold text-[#0F172A]">
                          {v}/{BREAKDOWN_MAX[idx]}
                        </span>
                        <span className="mt-[4px] block h-[4px] overflow-hidden rounded-full bg-[#E2E8F0]">
                          <i
                            className={cn(
                              "block h-full min-w-[6px] rounded-full",
                              pct < 50 ? "bg-[#F43F5E]" : "bg-success-700"
                            )}
                            style={{
                              width: `${pct}%`,
                            }}
                          />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Row */}
              <div className="pointer-events-auto mt-[32px] flex items-start gap-[12px]">
                <button
                  type="button"
                  onClick={() => commit(-1)}
                  aria-label="Skip job"
                  className="flex h-[40px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[11px] border border-[#FECACA] bg-[#FEF2F2] text-[13px] font-semibold text-[#B91C1C] transition-transform hover:scale-[1.02]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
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
                      "grid h-[40px] w-[40px] cursor-pointer place-items-center rounded-[11px] border transition-transform hover:scale-[1.04]",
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
                  <span className="text-[10px] font-medium text-[#F87171]">
                    Sample job
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => commit(1)}
                  aria-label="Apply to job"
                  className="flex h-[40px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[11px] border-0 bg-[#15803D] text-[13px] font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Apply</span>
                </button>
              </div>
            </article>
          </div>

          {/* Vertical Divider Line & Knob */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-[14] w-[2px] -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.4)]"
          />
          <div
            ref={knobRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-[16] grid h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[14px] font-bold text-[#0F172A] shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
          >
            ↔
          </div>

          {/* 8 Role Chips */}
          <div className="pointer-events-none absolute inset-0 z-[18] max-[900px]:pointer-events-auto max-[900px]:top-auto max-[900px]:bottom-[10px] max-[900px]:flex max-[900px]:snap-x max-[900px]:snap-mandatory max-[900px]:gap-[12px] max-[900px]:overflow-x-auto max-[900px]:px-[16px] max-[900px]:py-[4px] max-[900px]:[scrollbar-width:none] max-[900px]:[&::-webkit-scrollbar]:hidden">
            {ROLES.map((r, i) => {
              const s = roleStates[i];
              return (
                <button
                  key={r.label}
                  ref={(el) => {
                    chipRefs.current[i] = el;
                  }}
                  type="button"
                  onMouseEnter={() => showRole(i)}
                  onFocus={() => showRole(i)}
                  onClick={() => showRole(i)}
                  style={
                    isMobile
                      ? undefined
                      : { left: r.x, top: r.y }
                  }
                  className={cn(
                    "showcase-chip pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-[8px] border-0 bg-transparent p-0 transition-transform duration-200 max-[900px]:static max-[900px]:shrink-0 max-[900px]:translate-x-0 max-[900px]:translate-y-0 max-[900px]:snap-center",
                    i === cur && "on",
                    s === 1 && "ap",
                    s === 2 && "sk"
                  )}
                >
                  <span className="relative inline-block">
                    <span className="showcase-av block h-[112px] w-[112px] overflow-hidden rounded-full border-[3px] border-white bg-[#1e293b] shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-[border-color,transform,filter] duration-200 max-[900px]:h-[76px] max-[900px]:w-[76px]">
                      <img
                        src={r.img}
                        alt={r.label}
                        width={112}
                        height={112}
                        className="block h-full w-full object-cover"
                      />
                    </span>
                    {s === 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[2px] -right-[2px] z-[2] grid h-[30px] w-[30px] place-items-center rounded-full border-[2.5px] border-white bg-[#1A8F4C] text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(15,23,42,0.22)] max-[900px]:h-[22px] max-[900px]:w-[22px] max-[900px]:text-[11px]"
                      >
                        ✓
                      </span>
                    )}
                    {s === 2 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[2px] -right-[2px] z-[2] grid h-[30px] w-[30px] place-items-center rounded-full border-[2.5px] border-white bg-[#64748B] text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(15,23,42,0.22)] max-[900px]:h-[22px] max-[900px]:w-[22px] max-[900px]:text-[11px]"
                      >
                        ✕
                      </span>
                    )}
                  </span>
                  <span className="showcase-lb rounded-full px-[14px] py-[4px] font-[family-name:var(--font-poppins),sans-serif] text-[12px] font-semibold whitespace-nowrap shadow-[0_4px_12px_rgba(15,23,42,0.12)] max-[900px]:px-[10px] max-[900px]:py-[3px] max-[900px]:text-[11px]">
                    {r.chipLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .showcase-hint {
          position: absolute;
          top: 50%;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 24px;
          font-weight: 800;
          color: #fff;
          pointer-events: none;
          z-index: 17;
          transform: translateY(-50%);
          transition:
            transform 0.2s,
            opacity 0.2s,
            background 0.2s,
            color 0.2s;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
          opacity: 0.95;
        }
        .showcase-hint-l {
          left: 24px;
          background: #ffffff;
          color: #64748b;
        }
        .showcase-hint-r {
          right: 24px;
          background: #ffffff;
          color: #64748b;
        }
        .showcase-hint-l.on {
          opacity: 1;
          background: #64748b;
          color: #ffffff;
          transform: translateY(-50%) scale(1.16);
        }
        .showcase-hint-r.on {
          opacity: 1;
          background: #1a8f4c;
          color: #ffffff;
          transform: translateY(-50%) scale(1.16);
        }
        .showcase-av {
          border-color: #ffffff;
        }
        .showcase-chip:hover .showcase-av,
        .showcase-chip.on .showcase-av {
          border-color: #ffffff;
          transform: scale(1.09);
        }
        .showcase-lb {
          background: #ffffff;
          color: #1a8f4c;
        }
        .showcase-chip.on .showcase-lb {
          background: #1a8f4c;
          color: #ffffff;
        }
        .showcase-chip.ap .showcase-av {
          border-color: #ffffff;
        }
        .showcase-chip.sk .showcase-av {
          border-color: #ffffff;
          opacity: 0.65;
        }
        .showcase-chip.gray .showcase-av {
          filter: grayscale(1) contrast(1.04);
          border-color: #ffffff;
        }
        .showcase-chip.gray .showcase-lb {
          background: #ffffff;
          color: #2563eb;
        }
        .showcase-chip.near .showcase-av {
          transform: scale(1.08);
        }
        @media (max-width: 900px) {
          .showcase-hint {
            width: 46px;
            height: 46px;
            font-size: 18px;
            top: 44%;
          }
          .showcase-hint-l {
            left: 6%;
          }
          .showcase-hint-r {
            right: 6%;
          }
        }
      `}</style>
    </section>
  );
}
