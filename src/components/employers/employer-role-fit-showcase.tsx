"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RoleFitItem {
  label: string;
  m: number;
  req: [string, string, 0 | 1][];
  img: string;
  x: string;
  y: string;
}

const ROLES: RoleFitItem[] = [
  {
    label: "Sales Executive",
    m: 86,
    req: [
      ["B2B sales experience", "2 years", 1],
      ["Hindi + English", "Both", 1],
      ["Based in Noida", "Noida", 1],
      ["Pay up to \u20b94.5 LPA", "\u20b93\u20134.5 LPA", 1],
      ["Joins within 7 days", "15 days", 0],
    ],
    img: "/images/employers/role-0.jpg",
    x: "11%",
    y: "30%",
  },
  {
    label: "Accountant",
    m: 88,
    req: [
      ["Tally Prime", "Yes", 1],
      ["GST filing", "Yes", 1],
      ["2+ years in accounts", "3 years", 1],
      ["Based in Lucknow", "Lucknow", 1],
      ["Pay up to \u20b93 LPA", "\u20b92.4\u20133.5 LPA", 0],
    ],
    img: "/images/employers/role-1.jpg",
    x: "33%",
    y: "22%",
  },
  {
    label: "HR Executive",
    m: 82,
    req: [
      ["1+ year in recruitment", "2 years", 1],
      ["Screening + onboarding", "Both", 1],
      ["Based in Gurugram", "Gurugram", 1],
      ["Joins within 15 days", "15 days", 1],
      ["Pay up to \u20b93.5 LPA", "\u20b93\u20134 LPA", 0],
    ],
    img: "/images/employers/role-2.jpg",
    x: "21%",
    y: "70%",
  },
  {
    label: "Software Developer",
    m: 91,
    req: [
      ["React + Node.js", "Both", 1],
      ["SQL", "Yes", 1],
      ["Shipped projects", "3 projects", 1],
      ["Based in Noida", "Noida", 1],
      ["Joins within 15 days", "30 days", 0],
    ],
    img: "/images/employers/role-3.jpg",
    x: "41%",
    y: "74%",
  },
  {
    label: "Digital Marketer",
    m: 84,
    req: [
      ["SEO + Meta Ads", "Both", 1],
      ["Campaign experience", "15+ campaigns", 1],
      ["Based in Delhi", "Delhi", 1],
      ["Joins immediately", "Immediately", 1],
      ["Pay up to \u20b94 LPA", "\u20b93\u20134.5 LPA", 0],
    ],
    img: "/images/employers/role-4.jpg",
    x: "61%",
    y: "27%",
  },
  {
    label: "Operations Manager",
    m: 87,
    req: [
      ["3+ years in operations", "4 years", 1],
      ["Team handling", "Led a team of 12", 1],
      ["Shift + vendor planning", "Yes", 1],
      ["Based in Lucknow", "Lucknow", 1],
      ["Joins within 15 days", "30 days", 0],
    ],
    img: "/images/employers/role-5.jpg",
    x: "70%",
    y: "72%",
  },
  {
    label: "Customer Support",
    m: 79,
    req: [
      ["Hindi + English", "Fluent", 1],
      ["Chat support", "80+ chats a day", 1],
      ["Rotational shifts", "Fine with it", 1],
      ["Based in Lucknow", "Lucknow", 1],
      ["Pay up to \u20b92.5 LPA", "\u20b92\u20133 LPA", 0],
    ],
    img: "/images/employers/role-6.jpg",
    x: "86%",
    y: "31%",
  },
  {
    label: "Data Analyst",
    m: 90,
    req: [
      ["SQL + MS Excel", "Both", 1],
      ["Power BI dashboards", "Yes", 1],
      ["1+ year analytics", "2 years", 1],
      ["Based in Gurugram", "Gurugram", 1],
      ["Pay up to \u20b96 LPA", "\u20b95\u20137 LPA", 0],
    ],
    img: "/images/employers/role-7.jpg",
    x: "89%",
    y: "70%",
  },
];

interface ResumeSheet {
  x: number;
  y: number;
  angle: number;
  widths: number[];
}

function generateResumePile(): ResumeSheet[] {
  let seed = 11;
  const rng = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const sheets: ResumeSheet[] = [];
  for (let i = 0; i < 46; i++) {
    const x = 20 + rng() * 1260;
    const y = 20 + rng() * 560;
    const angle = (rng() - 0.5) * 70;
    const widths: number[] = [];
    for (let k = 0; k < 5; k++) {
      widths.push((k ? 58 : 32) - rng() * 14);
    }
    sheets.push({ x, y, angle, widths });
  }
  return sheets;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function EmployerRoleFitShowcase() {
  const [cur, setCur] = useState(0);
  const [swap, setSwap] = useState(false);
  const [barWidth, setBarWidth] = useState(ROLES[0].m);
  const [bubblePos, setBubblePos] = useState<{ left: number; top: number }>({
    left: 20,
    top: 20,
  });
  const [isMobile, setIsMobile] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerNewRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const curRef = useRef(0);
  const simRef = useRef({
    pct: 50,
    target: 50,
    idle: true,
    idleTimer: null as ReturnType<typeof setTimeout> | null,
    swapTimer: null as ReturnType<typeof setTimeout> | null,
    reducedMotion: false,
  });

  const resumeSheets = useMemo(() => generateResumePile(), []);

  const placeBubble = useCallback((idx: number) => {
    if (window.innerWidth < 901) return;
    const chipEl = chipRefs.current[idx];
    const wrapEl = wrapRef.current;
    const bubEl = bubbleRef.current;
    if (!chipEl || !wrapEl || !bubEl) return;

    const c = chipEl.getBoundingClientRect();
    const w = wrapEl.getBoundingClientRect();
    const cx = c.left + c.width / 2 - w.left;
    const bw = bubEl.offsetWidth;
    const bh = bubEl.offsetHeight;
    const left = Math.max(10, Math.min(w.width - bw - 10, cx - bw / 2));
    const below = c.top - w.top + c.height / 2 < w.height * 0.5;
    let top = below ? c.bottom - w.top + 10 : c.top - w.top - bh - 10;
    top = Math.max(8, Math.min(w.height - bh - 8, top));
    setBubblePos({ left, top });
  }, []);

  const paint = useCallback(() => {
    const sim = simRef.current;
    const wrapEl = wrapRef.current;
    const layerNewEl = layerNewRef.current;
    const lineEl = lineRef.current;
    const knobEl = knobRef.current;
    if (!wrapEl || !layerNewEl || !lineEl || !knobEl) return;

    const p = `${sim.pct.toFixed(2)}%`;
    layerNewEl.style.clipPath = `inset(0 0 0 ${p})`;
    lineEl.style.left = p;
    knobEl.style.left = p;

    const wide = window.innerWidth >= 901;
    const wr = wrapEl.getBoundingClientRect();
    const hx = wr.left + (wr.width * sim.pct) / 100;

    chipRefs.current.forEach((c) => {
      if (!c) return;
      if (!wide) {
        c.classList.remove("gray", "near");
        return;
      }
      const r = c.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      c.classList.toggle("gray", cx < hx);
      c.classList.toggle("near", Math.abs(cx - hx) < 64);
    });
  }, []);

  const selectRole = useCallback(
    (i: number) => {
      if (i === curRef.current && !simRef.current.swapTimer) {
        placeBubble(i);
        return;
      }
      setSwap(true);
      if (simRef.current.swapTimer) clearTimeout(simRef.current.swapTimer);
      simRef.current.swapTimer = setTimeout(() => {
        simRef.current.swapTimer = null;
        curRef.current = i;
        setCur(i);
        setBarWidth(0);
        requestAnimationFrame(() => {
          setBarWidth(ROLES[i].m);
          placeBubble(i);
          setSwap(false);
        });
      }, 130);
    },
    [placeBubble]
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
      placeBubble(curRef.current);
      paint();
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [paint, placeBubble]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    simRef.current.reducedMotion = mq.matches;

    const handleMotion = (e: MediaQueryListEvent) => {
      simRef.current.reducedMotion = e.matches;
      if (e.matches) {
        simRef.current.pct = 50;
        simRef.current.target = 50;
        paint();
      }
    };
    mq.addEventListener("change", handleMotion);

    const cycleTimer = setInterval(() => {
      if (simRef.current.idle && !simRef.current.reducedMotion) {
        selectRole((curRef.current + 1) % ROLES.length);
      }
    }, 3800);

    let rafId = 0;
    const loop = (now: number) => {
      const sim = simRef.current;
      if (sim.idle && !sim.reducedMotion) {
        sim.target = 50 + 34 * Math.sin(now / 2600);
      }
      const diff = sim.target - sim.pct;
      sim.pct = Math.abs(diff) < 0.05 ? sim.target : sim.pct + diff * 0.22;
      paint();
      rafId = requestAnimationFrame(loop);
    };

    if (simRef.current.reducedMotion) {
      simRef.current.pct = 50;
      simRef.current.target = 50;
      paint();
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const sim = simRef.current;
    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(cycleTimer);
      mq.removeEventListener("change", handleMotion);
      if (sim.idleTimer) clearTimeout(sim.idleTimer);
      if (sim.swapTimer) clearTimeout(sim.swapTimer);
    };
  }, [paint, selectRole]);

  const handlePointerMove = useCallback(
    (clientX: number, targetEl: EventTarget | null) => {
      const stageEl = stageRef.current;
      if (!stageEl) return;

      const sr = stageEl.getBoundingClientRect();
      let nextTarget = clamp(((clientX - sr.left) / sr.width) * 100, 0, 100);

      const el = targetEl instanceof HTMLElement ? targetEl : null;
      const chip = el ? el.closest(".emp-demo-chip") : null;
      if (chip && window.innerWidth >= 901) {
        const av = chip.querySelector(".emp-demo-av")?.getBoundingClientRect();
        if (av) {
          const cx = av.left + av.width / 2;
          if (clientX >= cx) {
            nextTarget = Math.max(
              nextTarget,
              Math.min(100, ((av.right - sr.left) / sr.width) * 100 + 2)
            );
          } else {
            nextTarget = Math.min(
              nextTarget,
              Math.max(0, ((av.left - sr.left) / sr.width) * 100 - 2)
            );
          }
        }
      }

      simRef.current.target = nextTarget;
      if (simRef.current.reducedMotion) {
        simRef.current.pct = nextTarget;
        paint();
      }
    },
    [paint]
  );

  const touch = useCallback(() => {
    simRef.current.idle = false;
    if (simRef.current.idleTimer) clearTimeout(simRef.current.idleTimer);
  }, []);

  const rest = useCallback(() => {
    if (simRef.current.idleTimer) clearTimeout(simRef.current.idleTimer);
    simRef.current.idleTimer = setTimeout(() => {
      simRef.current.idle = true;
    }, 6000);
  }, []);

  const role = ROLES[cur];
  const metCount = role.req.reduce((acc, q) => acc + q[2], 0);

  return (
    <section
      aria-label="Hover over a role to see what that candidate brings"
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-[64px] pb-[48px] max-[900px]:pt-[40px] max-[900px]:pb-[36px]"
    >
      <h2 className="m-0 mb-[30px] text-center leading-[1.2] tracking-[-0.6px] text-[#0F172A]">
        <span className="mb-[8px] block text-2xl font-medium tracking-[-0.3px] text-[#64748B]">
          Hiring for any role?
        </span>
        <span className="block text-4xl font-semibold">
          See who  {" "}<span className="text-gradient-n">fits{" "}</span> before you call.
        </span>
      </h2>

      <div
        ref={wrapRef}
        onPointerEnter={touch}
        onPointerDown={touch}
        onPointerLeave={rest}
        onPointerMove={(e) => handlePointerMove(e.clientX, e.target)}
        className="relative"
      >
        <div
          ref={stageRef}
          onTouchStart={(e) => {
            touch();
            if (e.touches[0]) {
              handlePointerMove(e.touches[0].clientX, e.target);
            }
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0].clientX, e.target);
            }
          }}
          onTouchEnd={rest}
          className="relative isolate h-[610px] overflow-hidden rounded-[18px] bg-[#d9d6cb] shadow-[0_20px_50px_rgba(15,23,42,0.14)] select-none touch-pan-y max-[1150px]:h-[540px] max-[900px]:h-[170px] max-[640px]:h-[140px]"
        >
          {/* Left Layer (Old / Pile of Resumes) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grayscale"
          >
            <svg
              className="block h-full w-full"
              viewBox="0 0 1300 610"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="1300" height="610" fill="#E6E8EC" />
              <g opacity="0.9">
                {resumeSheets.map((sh, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${sh.x.toFixed(1)} ${sh.y.toFixed(1)}) rotate(${sh.angle.toFixed(1)})`}
                  >
                    <rect
                      x="-38"
                      y="-49"
                      width="76"
                      height="98"
                      rx="3"
                      fill="#fff"
                      stroke="#C9CDD4"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="-30"
                      y="-41"
                      width="18"
                      height="18"
                      rx="2"
                      fill="#DADDE2"
                    />
                    {sh.widths.map((w, k) => (
                      <rect
                        key={k}
                        x={-8 + (k ? -22 : 0)}
                        y={-40 + k * (k ? 9 : 7) + (k ? 6 : 0)}
                        width={w.toFixed(1)}
                        height="4"
                        rx="2"
                        fill="#D5D8DE"
                      />
                    ))}
                  </g>
                ))}
              </g>
            </svg>
            <span className="absolute bottom-[16px] left-[18px] z-[1] rounded-full bg-white/88 px-[13px] py-[7px] text-[12px] font-bold text-[#475569] max-[900px]:bottom-[10px] max-[900px]:left-[10px] max-[900px]:max-w-[calc(50%-26px)] max-[900px]:rounded-[12px] max-[900px]:px-[9px] max-[900px]:py-[5px] max-[900px]:text-left max-[900px]:text-[10px] max-[900px]:leading-[1.3] max-[900px]:whitespace-normal max-[640px]:text-[9.5px]">
              Without Hirance: a pile of resumes to scan
            </span>
          </div>

          {/* Right Layer (New / Best Fits First) */}
          <div
            ref={layerNewRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: "inset(0 0 0 50%)" }}
          >
            <svg
              className="block h-full w-full"
              viewBox="0 0 1300 610"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="empSkN" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#030714" />
                  <stop offset="60%" stopColor="#0A1630" />
                  <stop offset="100%" stopColor="#0B1A38" />
                </linearGradient>
                <radialGradient id="empGT" cx="90%" cy="0%" r="60%">
                  <stop offset="0%" stopColor="#10866A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#10866A" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="empGB" cx="0%" cy="100%" r="60%">
                  <stop offset="0%" stopColor="#343CB4" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#343CB4" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1300" height="610" fill="url(#empSkN)" />
              <rect width="1300" height="610" fill="url(#empGT)" />
              <rect width="1300" height="610" fill="url(#empGB)" />
            </svg>
            <span className="absolute right-[18px] bottom-[16px] z-[1] rounded-full bg-white px-[13px] py-[7px] text-[12px] font-bold text-[#0F172A] max-[900px]:right-[10px] max-[900px]:bottom-[10px] max-[900px]:max-w-[calc(50%-26px)] max-[900px]:rounded-[12px] max-[900px]:px-[9px] max-[900px]:py-[5px] max-[900px]:text-left max-[900px]:text-[10px] max-[900px]:leading-[1.3] max-[900px]:whitespace-normal max-[640px]:text-[9.5px]">
              With Hirance: best fits first, ranked
            </span>
          </div>

          <div
            ref={lineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-[4] -ml-[1px] w-[2px] bg-white"
          />
          <div
            ref={knobRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(50%-19px)] left-1/2 z-[5] -ml-[19px] grid h-[38px] w-[38px] place-items-center rounded-full bg-white text-[15px] font-bold text-[#0F172A] shadow-[0_4px_14px_rgba(11,15,26,0.3)]"
          >
            ↔
          </div>
        </div>

        {/* 8 Role Chips */}
        <div
          role="group"
          aria-label="Job roles"
          className="pointer-events-none absolute inset-0 z-[6] max-[900px]:pointer-events-auto max-[900px]:static max-[900px]:flex max-[900px]:snap-x max-[900px]:snap-mandatory max-[900px]:gap-[14px] max-[900px]:overflow-x-auto max-[900px]:px-[4px] max-[900px]:pt-[16px] max-[900px]:pb-[6px] max-[900px]:[scrollbar-width:none] max-[900px]:[&::-webkit-scrollbar]:hidden"
        >
          {ROLES.map((r, i) => (
            <button
              key={r.label}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              type="button"
              onMouseEnter={() => selectRole(i)}
              onFocus={() => selectRole(i)}
              onClick={() => selectRole(i)}
              style={isMobile ? undefined : { left: r.x, top: r.y }}
              className={cn(
                "emp-demo-chip pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 cursor-default flex-col items-center gap-[8px] border-0 bg-transparent p-0 font-inherit text-inherit focus-visible:rounded-[16px] focus-visible:outline-3 focus-visible:outline-offset-[6px] focus-visible:outline-[#1E63F0] max-[900px]:static max-[900px]:shrink-0 max-[900px]:translate-x-0 max-[900px]:translate-y-0 max-[900px]:snap-center",
                i === cur && "on"
              )}
            >
              <span className="emp-demo-av block h-[112px] w-[112px] overflow-hidden rounded-full bg-[#ccc] shadow-[0_0_0_2px_rgba(255,255,255,0.9),0_8px_20px_rgba(11,15,26,0.22)] transition-[transform,box-shadow,filter] duration-250 max-[1150px]:h-[92px] max-[1150px]:w-[92px] max-[900px]:h-[76px] max-[900px]:w-[76px] max-[640px]:h-[68px] max-[640px]:w-[68px]">
                <img
                  src={r.img}
                  alt={`Sample candidate, ${r.label}`}
                  draggable={false}
                  width={112}
                  height={112}
                  className="block h-full w-full object-cover"
                />
              </span>
              <span className="emp-demo-lb rounded-full bg-white px-[15px] py-[7px] font-[family-name:var(--font-poppins),sans-serif] text-[13px] font-semibold whitespace-nowrap text-[#1A8F4C] backdrop-blur-[3px] transition-[background,color] duration-200 max-[900px]:px-[11px] max-[900px]:py-[5px] max-[900px]:text-[12px]">
                {r.label}
              </span>
            </button>
          ))}
        </div>

        {/* Floating Match Bubble */}
        <div
          ref={bubbleRef}
          aria-live="polite"
          style={
            isMobile
              ? undefined
              : { left: `${bubblePos.left}px`, top: `${bubblePos.top}px` }
          }
          className={cn(
            "pointer-events-none absolute z-[7] w-[340px] rounded-[16px] bg-gradient-to-b from-white to-[#EEF3FF] px-[18px] py-[16px] text-left text-[#0F172A] shadow-[0_18px_44px_rgba(0,0,0,0.45)] transition-[opacity,left,top] duration-200 max-[900px]:pointer-events-auto max-[900px]:static max-[900px]:mt-[12px] max-[900px]:w-full max-[640px]:px-[14px] max-[640px]:py-[14px]",
            swap && "opacity-0"
          )}
        >
          <div className="mb-[8px] flex items-center justify-between gap-[10px]">
            <div className="font-[family-name:var(--font-poppins),sans-serif] text-[13px] font-semibold text-[#1A8F4C]">
              {role.label}
            </div>
            <div className="rounded-full bg-[#22A55B] px-[10px] py-[4px] text-[11px] font-bold whitespace-nowrap text-white">
              {role.m}% match
            </div>
          </div>

          <div className="mb-[6px] h-[7px] overflow-hidden rounded-[4px] bg-[#0F172A]/10">
            <i
              className="block h-full rounded-[4px] bg-[#22A55B] transition-[width] duration-600 ease-out"
              style={{ width: `${barWidth}%` }}
            />
          </div>

          <div className="flex justify-between border-b border-[#0F172A]/12 pb-[6px] text-[10px] font-bold tracking-[0.04em] text-[#475569] uppercase">
            <span>Your requirement</span>
            <span>Candidate has</span>
          </div>

          <div className="grid">
            {role.req.map((q) => {
              const ok = q[2] === 1;
              return (
                <div
                  key={q[0]}
                  className="grid grid-cols-[16px_1fr_auto] items-center gap-[8px] border-b border-[#0F172A]/7 py-[7px] text-[12px] last:border-b-0"
                >
                  <span
                    className={cn(
                      "grid h-[16px] w-[16px] place-items-center rounded-full text-[10px] font-bold",
                      ok
                        ? "bg-[#22A55B] text-white"
                        : "border-[1.5px] border-[#94A3B8] bg-transparent text-[#64748B]"
                    )}
                  >
                    {ok ? "✓" : "~"}
                  </span>
                  <span className="min-w-0 font-semibold text-[#334155]">{q[0]}</span>
                  <span
                    className={cn(
                      "text-right",
                      ok
                        ? "font-bold text-[#0F172A]"
                        : "font-semibold text-[#64748B]"
                    )}
                  >
                    {q[1]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-[4px] text-[11px] font-semibold text-[#475569]">
            {metCount} of {role.req.length} requirements met
          </div>
          <div className="mt-[8px] text-left text-[11px] font-semibold text-[#475569]">
            Sample profile and match score
          </div>
        </div>
      </div>

      <style jsx>{`
        .emp-demo-chip:hover .emp-demo-av,
        .emp-demo-chip.near .emp-demo-av {
          transform: scale(1.1);
        }
        .emp-demo-chip.on .emp-demo-av {
          transform: scale(1.1);
          box-shadow:
            0 0 0 3px #fff,
            0 12px 28px rgba(11, 15, 26, 0.3);
        }
        .emp-demo-chip.on .emp-demo-lb {
          background: #22a55b;
          color: #fff;
        }
        .emp-demo-chip.gray .emp-demo-av {
          filter: grayscale(1);
        }
        .emp-demo-chip.gray .emp-demo-lb {
          color: #1e63f0;
        }
        .emp-demo-chip.gray.on .emp-demo-lb {
          background: #1e63f0;
          color: #fff;
        }
      `}</style>
    </section>
  );
}
