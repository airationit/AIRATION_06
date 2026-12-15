"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const TAB_NAMES = [
  "Job Management",
  "Matches",
  "Messaging",
  "Analytics",
] as const;
const DUR = 8000;

const JOB_NAMES = [
  "Sales Executive",
  "Accountant",
  "HR Executive",
  "Digital Marketer",
  "Customer Support",
  "Operations Manager",
] as const;

interface JobRow {
  id: number;
  title: string;
  applicants?: string;
  avatars?: string[];
  status: "Active" | "Paused" | "New";
  isNew?: boolean;
  exiting?: boolean;
}

const INITIAL_JOBS: JobRow[] = [
  {
    id: 1,
    title: "Senior UI/UX Designer",
    applicants: "42 applicants",
    avatars: [
      "/images/employers/p-1.jpg",
      "/images/employers/p-2.jpg",
      "/images/employers/p-4.jpg",
    ],
    status: "Active",
  },
  {
    id: 2,
    title: "Frontend Developer",
    applicants: "28 applicants",
    avatars: [
      "/images/employers/p-3.jpg",
      "/images/employers/p-5.jpg",
      "/images/employers/p-7.jpg",
    ],
    status: "Active",
  },
  {
    id: 3,
    title: "Product Manager",
    applicants: "19 applicants",
    avatars: [
      "/images/employers/p-0.jpg",
      "/images/employers/p-6.jpg",
      "/images/employers/p-2.jpg",
    ],
    status: "Paused",
  },
];

const MATCHES = [
  {
    name: "Aman Verma",
    city: "Noida",
    pct: 92,
    avatar: "/images/employers/p-3.jpg",
    tags: ["✓ Skills", "✓ Experience", "✓ Location"],
  },
  {
    name: "Riya Sharma",
    city: "Lucknow",
    pct: 88,
    avatar: "/images/employers/p-1.jpg",
    tags: ["✓ Skills", "✓ Experience", "✓ Can relocate"],
  },
  {
    name: "Karan Singh",
    city: "Gurugram",
    pct: 81,
    avatar: "/images/employers/p-5.jpg",
    tags: ["✓ Skills", "✓ Location", "✓ Salary"],
  },
] as const;

const STATS_BARS = [
  { label: "M", tip: "Mon · 9 applicants", h: "39%" },
  { label: "T", tip: "Tue · 13 applicants", h: "57%" },
  { label: "W", tip: "Wed · 10 applicants", h: "44%" },
  { label: "T", tip: "Thu · 16 applicants", h: "70%" },
  { label: "F", tip: "Fri · 21 applicants", h: "92%" },
  { label: "S", tip: "Sat · 8 applicants", h: "35%" },
  { label: "S", tip: "Sun · 12 applicants", h: "53%" },
] as const;

function SidebarSvg({ active }: { active: number }) {
  const icons = [
    <svg key="home" className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </svg>,
    <svg key="bar" className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>,
    <svg key="job" className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>,
    <svg key="usr" className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 11l2 2 4-4" />
    </svg>,
    <svg key="chat" className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z" />
    </svg>,
  ];
  return (
    <div className="flex flex-col items-center gap-[8px] border-r border-[#EEF1F6] bg-white py-[14px]">
      {icons.map((icon, idx) => (
        <span
          key={idx}
          className={cn(
            "grid h-[34px] w-[34px] place-items-center rounded-[10px] max-[900px]:h-[30px] max-[900px]:w-[30px]",
            idx === active
              ? "bg-[#0F172A] text-white shadow-[0_6px_14px_rgba(15,23,42,0.28)]"
              : "text-[#6C93F2]"
          )}
        >
          {icon}
        </span>
      ))}
    </div>
  );
}

export function EmployerDashboardShowcase() {
  const [cur, setCur] = useState(0);
  const [seen, setSeen] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [litProgress, setLitProgress] = useState(0);
  const [startedTabs, setStartedTabs] = useState<Record<number, boolean>>({});

  // Tab 0: Jobs demo
  const [jobs, setJobs] = useState<JobRow[]>(INITIAL_JOBS);
  const [creatingName, setCreatingName] = useState<string>(JOB_NAMES[0]);
  const [mkProgress, setMkProgress] = useState(0);
  const [mkAnimate, setMkAnimate] = useState(false);

  // Tab 1: Matches demo
  const [matchCounts, setMatchCounts] = useState([0, 0, 0]);
  const [activeMatch, setActiveMatch] = useState(0);
  const matchHoldRef = useRef(false);

  // Tab 2: Messaging demo
  const [chatStep, setChatStep] = useState<{
    t1: boolean;
    m1: boolean;
    t2: boolean;
    m2: boolean;
    m3: boolean;
  }>({ t1: false, m1: false, t2: false, m2: false, m3: false });

  // Tab 3: Analytics demo
  const [kpiCounts, setKpiCounts] = useState([0, 0, 0]);
  const [activeBar, setActiveBar] = useState(4);
  const [tipVisible, setTipVisible] = useState(false);
  const [tipPos, setTipPos] = useState({ left: 0, top: 0 });
  const statsHoldRef = useRef(false);

  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const jlRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const winRefs = useRef<(HTMLDivElement | null)[]>([]);
  const winBoxRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stateRef = useRef({
    cur: 0,
    seen: false,
    visible: false,
    hold: false,
    t: 0,
    lt: 0,
    rm: false,
    touchX: null as number | null,
    touchY: 0,
  });

  const go = useCallback((k: number) => {
    const clamped = Math.max(0, Math.min(TAB_NAMES.length - 1, k));
    if (clamped === stateRef.current.cur) return;
    stateRef.current.cur = clamped;
    stateRef.current.t = 0;
    stateRef.current.lt = 0;
    setCur(clamped);
    setLitProgress(0);
  }, []);

  // Main visibility, reduced-motion, and slider auto-advance loop
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stateRef.current.rm = rm;

    const g = gridRef.current;
    const cta = ctaRef.current;

    let ioGrid: IntersectionObserver | null = null;
    if (g && "IntersectionObserver" in window) {
      ioGrid = new IntersectionObserver(
        (entries) => {
          const isVis = entries[0]?.isIntersecting ?? false;
          stateRef.current.visible = isVis;
          if (isVis && !stateRef.current.seen) {
            stateRef.current.seen = true;
            setSeen(true);
            if (rm) setLitProgress(1);
          }
        },
        { threshold: 0.25 }
      );
      ioGrid.observe(g);
    } else {
      stateRef.current.visible = true;
      stateRef.current.seen = true;
      setSeen(true);
    }

    let ioCta: IntersectionObserver | null = null;
    if (cta) {
      if (rm || !("IntersectionObserver" in window)) {
        requestAnimationFrame(() => setCtaVisible(true));
      } else {
        ioCta = new IntersectionObserver(
          (entries, obs) => {
            if (entries[0]?.isIntersecting) {
              setCtaVisible(true);
              obs.disconnect();
            }
          },
          { threshold: 0.3 }
        );
        ioCta.observe(cta);
      }
    }

    let rafId = 0;
    let last = 0;
    if (!rm) {
      const loop = (now: number) => {
        const d = last ? Math.min(100, now - last) : 0;
        last = now;
        const st = stateRef.current;
        if (st.seen) {
          st.lt += d;
          setLitProgress(Math.min(1, st.lt / 900));
        }
        if (st.visible && !st.hold && !document.hidden) {
          st.t += d;
          if (st.t >= DUR) {
            st.t = 0;
            st.lt = 0;
            st.cur = (st.cur + 1) % TAB_NAMES.length;
            setCur(st.cur);
            setLitProgress(0);
          }
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ioGrid?.disconnect();
      ioCta?.disconnect();
    };
  }, []);

  // Lock job list height so slider does not jump
  useEffect(() => {
    const lock = () => {
      const j = jlRef.current;
      if (!j) return;
      j.style.height = "";
      const rows = j.children;
      if (rows.length > 2) {
        const first = rows[0] as HTMLElement;
        const third = rows[2] as HTMLElement;
        j.style.height = `${third.offsetTop + third.offsetHeight - first.offsetTop}px`;
      }
    };
    lock();
    window.addEventListener("resize", lock);
    if (document.fonts) {
      document.fonts.ready.then(lock);
    }
    return () => window.removeEventListener("resize", lock);
  }, []);

  // Mark each tab demo started when it becomes active & seen
  useEffect(() => {
    if (!seen) return;
    const raf = requestAnimationFrame(() => {
      setStartedTabs((prev) => (prev[cur] ? prev : { ...prev, [cur]: true }));
    });
    return () => cancelAnimationFrame(raf);
  }, [cur, seen]);

  // Demo 0: Auto-creating jobs
  useEffect(() => {
    if (!startedTabs[0] || stateRef.current.rm) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let i = 0;

    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (cancelled) return;
        if (document.hidden) later(fn, 600);
        else fn();
      }, ms);
      timers.push(id);
    };

    const run = () => {
      const name = JOB_NAMES[i % JOB_NAMES.length];
      setCreatingName(name);
      setMkAnimate(false);
      setMkProgress(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (cancelled) return;
          setMkAnimate(true);
          setMkProgress(100);
        });
      });

      later(() => {
        const newId = Date.now() + i;
        setJobs((prev) => {
          const updated = prev.map((row) => ({
            ...row,
            status: row.status === "New" ? ("Active" as const) : row.status,
            isNew: false,
          }));
          return [
            {
              id: newId,
              title: name,
              applicants: "Just posted",
              status: "New" as const,
              isNew: true,
            },
            ...updated,
          ];
        });

        later(() => {
          setJobs((prev) => {
            if (prev.length <= 3) return prev;
            return prev.map((row, idx) =>
              idx === prev.length - 1 ? { ...row, exiting: true } : row
            );
          });
          later(() => {
            setJobs((prev) => prev.slice(0, 3));
          }, 420);
        }, 50);

        i++;
        later(run, 3000);
      }, 2400);
    };

    later(run, 1800);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [startedTabs]);

  // Demo 1: Matches counting & row cycling
  useEffect(() => {
    if (!startedTabs[1]) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const rm = stateRef.current.rm;

    const targets = MATCHES.map((m) => m.pct);
    if (rm) {
      setMatchCounts(targets);
    } else {
      targets.forEach((to, k) => {
        const id = setTimeout(() => {
          if (cancelled) return;
          const t0 = performance.now();
          const step = (now: number) => {
            if (cancelled) return;
            const p = Math.min(1, (now - t0) / 1100);
            const e = 1 - Math.pow(1 - p, 3);
            setMatchCounts((prev) => {
              const next = [...prev];
              next[k] = Math.round(to * e);
              return next;
            });
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }, k * 160);
        timers.push(id);
      });
    }

    if (!rm) {
      let idx = 0;
      const tick = () => {
        const id = setTimeout(() => {
          if (cancelled) return;
          if (!matchHoldRef.current && !document.hidden) {
            idx = (idx + 1) % MATCHES.length;
            setActiveMatch(idx);
          }
          tick();
        }, 2600);
        timers.push(id);
      };
      tick();
    }

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [startedTabs]);

  // Demo 2: Messaging typing & bubbles
  useEffect(() => {
    if (!startedTabs[2]) return;
    if (stateRef.current.rm) {
      setChatStep({ t1: false, m1: true, t2: false, m2: true, m3: true });
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (cancelled) return;
        if (document.hidden) later(fn, 600);
        else fn();
      }, ms);
      timers.push(id);
    };

    const run = () => {
      setChatStep({ t1: false, m1: false, t2: false, m2: false, m3: false });
      later(() => setChatStep((s) => ({ ...s, t1: true })), 500);
      later(
        () => setChatStep((s) => ({ ...s, t1: false, m1: true })),
        1700
      );
      later(() => setChatStep((s) => ({ ...s, t2: true })), 2600);
      later(
        () => setChatStep((s) => ({ ...s, t2: false, m2: true })),
        3600
      );
      later(() => setChatStep((s) => ({ ...s, m3: true })), 4500);
      later(run, 9000);
    };

    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [startedTabs]);

  // Demo 3: Analytics KPI count & bar chart tooltip cycling
  const showBarTooltip = useCallback((k: number) => {
    setActiveBar(k);
    const barWrap = barRefs.current[k];
    const barFill = barWrap?.firstElementChild as HTMLElement | null;
    if (barWrap && barFill) {
      setTipPos({
        left: barWrap.offsetLeft + barWrap.offsetWidth / 2,
        top: barFill.offsetTop - 30,
      });
      setTipVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!startedTabs[3]) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const rm = stateRef.current.rm;
    const targets = [89, 24, 9];

    if (rm) {
      setKpiCounts(targets);
    } else {
      targets.forEach((to, k) => {
        const id = setTimeout(() => {
          if (cancelled) return;
          const t0 = performance.now();
          const step = (now: number) => {
            if (cancelled) return;
            const p = Math.min(1, (now - t0) / 1200);
            const e = 1 - Math.pow(1 - p, 3);
            setKpiCounts((prev) => {
              const next = [...prev];
              next[k] = Math.round(to * e);
              return next;
            });
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }, k * 150);
        timers.push(id);
      });
    }

    const startId = setTimeout(() => {
      if (cancelled) return;
      showBarTooltip(4);
      if (!rm) {
        let idx = 4;
        const tick = () => {
          const id = setTimeout(() => {
            if (cancelled) return;
            if (!statsHoldRef.current && !document.hidden) {
              idx = (idx + 1) % STATS_BARS.length;
              showBarTooltip(idx);
            }
            tick();
          }, 1300);
          timers.push(id);
        };
        tick();
      }
    }, 1400);
    timers.push(startId);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [showBarTooltip, startedTabs]);

  // 3D Tilt + spotlight on desktop
  const handleCardPointerMove = useCallback(
    (idx: number, e: React.PointerEvent<HTMLElement>) => {
      if (stateRef.current.rm) return;
      if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
      const c = cardRefs.current[idx];
      const w = winRefs.current[idx];
      const box = winBoxRefs.current[idx];
      if (!c || !w || !box) return;

      const b = box.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      if (Math.abs(x) < 0.9 && Math.abs(y) < 0.9) {
        w.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
      }
    },
    []
  );

  const handleCardPointerLeave = useCallback((idx: number) => {
    const w = winRefs.current[idx];
    if (w) w.style.transform = "";
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hirance employer dashboard features"
      className="dsh-root js relative mx-auto w-full max-w-7xl overflow-x-clip border-t border-[#E5E9F0] px-4 sm:px-6 lg:px-8 pt-[44px] pb-[80px] text-[#0F172A] max-[900px]:pt-[32px] max-[900px]:pb-[52px]"
    >
      <h2 className="m-0 mb-[18px] text-center text-[clamp(30px,4.6vw,56px)] leading-[1.12] font-bold tracking-[-1.2px] text-[#0F172A]">
        <span className="mb-[10px] block text-2xl font-medium tracking-[-0.3px] text-[#64748B]">
          Everything You Need to Hire,
        </span>
        <span className="block text-3xl font-semibold">
          In One Dashboard
        </span>
      </h2>

      {/* Horizontal 4-Tab Bar */}
      <div
        role="tablist"
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (d) {
            const nextIdx = Math.max(
              0,
              Math.min(TAB_NAMES.length - 1, cur + d)
            );
            go(nextIdx);
            tabBtnRefs.current[nextIdx]?.focus();
          }
        }}
        className="mt-[34px] mb-[22px] flex flex-wrap items-center justify-center gap-x-[52px] gap-y-[12px] max-[900px]:mt-[24px] max-[900px]:mb-[14px] max-[900px]:grid max-[900px]:grid-cols-2 max-[900px]:justify-items-center max-[900px]:gap-[8px]"
      >
        {TAB_NAMES.map((name, k) => {
          const active = k === cur;
          const litCount =
            active && seen ? Math.ceil(Math.min(1, litProgress) * name.length) : 0;
          return (
            <button
              key={name}
              ref={(el) => {
                tabBtnRefs.current[k] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={name}
              onClick={() => go(k)}
              onMouseEnter={() => {
                go(k);
                stateRef.current.hold = true;
              }}
              onMouseLeave={() => {
                stateRef.current.hold = false;
              }}
              className={cn(
                "dsh-tab relative cursor-pointer border-0 bg-transparent px-[2px] py-[6px] font-[family-name:var(--font-montserrat),sans-serif] text-[clamp(17px,2vw,27px)] font-bold tracking-[-0.02em] transition-[transform,color] duration-300 hover:-translate-y-[3px] hover:text-[#0F172A] max-[900px]:text-[17px]",
                active
                  ? "scale-[1.18] text-[#C3CCDB] max-[900px]:scale-[1.1]"
                  : "text-[#A3AFC2]"
              )}
            >
              <sup
                aria-hidden="true"
                className={cn(
                  "mr-[5px] align-super text-[0.45em] font-bold transition-colors duration-300",
                  active ? "text-[#22A55B]" : "text-[#B8C3D6]"
                )}
              >
                0{k + 1}
              </sup>
              <span aria-hidden="true" className="inline-block whitespace-pre">
                {name.split("").map((ch, idx) => {
                  const f = idx / Math.max(1, name.length - 1);
                  const color = `rgb(${Math.round(30 + 4 * f)},${Math.round(99 + 66 * f)},${Math.round(240 - 149 * f)})`;
                  const isLit = idx < litCount;
                  return (
                    <em
                      key={idx}
                      style={isLit ? { color } : undefined}
                      className={cn(
                        "inline-block not-italic transition-colors duration-250",
                        isLit && "dsh-lit"
                      )}
                    >
                      {ch}
                    </em>
                  );
                })}
              </span>
            </button>
          );
        })}
      </div>

      {/* Horizontal Slider Viewport */}
      <div
        className="relative"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") stateRef.current.hold = true;
        }}
        onPointerLeave={() => {
          stateRef.current.hold = false;
        }}
      >
        <button
          type="button"
          disabled={cur === 0}
          onClick={() => go(cur - 1)}
          aria-label="Previous feature"
          className="absolute top-[calc(50%-40px)] -left-[23px] z-[5] h-[46px] w-[46px] cursor-pointer rounded-full border border-[#E1E7F0] bg-white text-[20px] text-[#0F172A] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.28)] transition-[background,color,opacity] duration-200 hover:bg-[#0F172A] hover:text-white disabled:pointer-events-none disabled:opacity-0 max-[1400px]:-left-[18px] max-[900px]:hidden"
        >
          ←
        </button>
        <button
          type="button"
          disabled={cur === TAB_NAMES.length - 1}
          onClick={() => go(cur + 1)}
          aria-label="Next feature"
          className="absolute top-[calc(50%-40px)] -right-[23px] z-[5] h-[46px] w-[46px] cursor-pointer rounded-full border border-[#E1E7F0] bg-white text-[20px] text-[#0F172A] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.28)] transition-[background,color,opacity] duration-200 hover:bg-[#0F172A] hover:text-white disabled:pointer-events-none disabled:opacity-0 max-[1400px]:-right-[18px] max-[900px]:hidden"
        >
          →
        </button>

        <div
          ref={gridRef}
          onTouchStart={(e) => {
            if (e.touches[0]) {
              stateRef.current.touchX = e.touches[0].clientX;
              stateRef.current.touchY = e.touches[0].clientY;
              stateRef.current.hold = true;
            }
          }}
          onTouchEnd={(e) => {
            stateRef.current.hold = false;
            const x0 = stateRef.current.touchX;
            if (x0 === null || !e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - x0;
            const dy = e.changedTouches[0].clientY - stateRef.current.touchY;
            stateRef.current.touchX = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              go(cur + (dx < 0 ? 1 : -1));
            }
          }}
          className="-mx-[16px] block overflow-hidden p-0 touch-pan-y max-[900px]:-mx-[8px]"
        >
          <div
            style={{ transform: `translateX(${-100 * cur}%)` }}
            className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
          >
            {/* Card 01: Job Management */}
            <article
              ref={(el) => {
                cardRefs.current[0] = el;
              }}
              inert={cur !== 0}
              onPointerMove={(e) => handleCardPointerMove(0, e)}
              onPointerLeave={() => handleCardPointerLeave(0)}
              style={
                {
                  "--ac": "#1A8F4C",
                  "--tint": "#E6F6EC",
                } as React.CSSProperties
              }
              className={cn(
                "dsh-c mx-[16px] mt-[10px] mb-[46px] grid flex-[0_0_calc(100%-32px)] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[48px] rounded-[28px] border border-[#E5E9F0] bg-white px-[44px] py-[40px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.18)] transition-[opacity,box-shadow] duration-700 max-[900px]:mx-[8px] max-[900px]:my-[8px] max-[900px]:mb-[34px] max-[900px]:flex-[0_0_calc(100%-16px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:content-start max-[900px]:gap-[26px] max-[900px]:rounded-[22px] max-[900px]:p-[22px_18px_26px_22px]",
                cur === 0 && seen ? "on opacity-100" : "opacity-25"
              )}
            >
              <div className="flex min-w-0 flex-col gap-[20px]">
                <span className="inline-flex items-center gap-[10px] self-start rounded-full bg-[#E6F6EC] py-[6px] pr-[14px] pl-[6px] text-[12px] font-bold tracking-[0.04em] text-[#1A8F4C] uppercase">
                  <b className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#1A8F4C] text-white">
                    <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="7" width="18" height="13" rx="2" />
                      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
                    </svg>
                  </b>
                  Job Management
                </span>
                <h3 className="m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-1.2px] text-[#0F172A] max-[900px]:text-[28px]">
                  Post jobs fast
                </h3>
                <ul className="dsh-l m-0 mt-[2px] grid list-none gap-[10px] p-0">
                  <li>Post a role in minutes</li>
                  <li>Pause or edit in one click</li>
                  <li>Old roles auto-archive</li>
                </ul>
              </div>

              <div
                ref={(el) => {
                  winBoxRefs.current[0] = el;
                }}
                className="dsh-w relative min-w-0 font-[family-name:var(--font-poppins),sans-serif]"
              >
                <span className="fl">Posted in minutes</span>
                <div
                  ref={(el) => {
                    winRefs.current[0] = el;
                  }}
                  className="relative z-[1] overflow-hidden rounded-[20px] border border-[#E1E7F0] bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.28)] transition-transform duration-150"
                >
                  <div className="flex items-center gap-[7px] border-b border-[#EEF1F6] bg-[#FBFCFE] px-[16px] py-[11px]">
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <span className="ml-[8px] text-[11px] font-semibold text-[#6C93F2]">
                      Hirance Dashboard
                    </span>
                    <em className="ml-auto rounded-full bg-[#E8F0FE] px-[8px] py-[2px] text-[9.5px] font-bold tracking-[0.06em] text-[#6C93F2] not-italic uppercase">
                      Sample
                    </em>
                  </div>
                  <div className="grid grid-cols-[54px_minmax(0,1fr)] max-[900px]:grid-cols-[44px_minmax(0,1fr)]">
                    <SidebarSvg active={2} />
                    <div className="m-0 grid min-w-0 gap-[10px] bg-[#F8FAFD] p-[18px] max-[900px]:p-[12px]">
                      <div className="flex items-center justify-between text-[14px] font-bold text-[#0F172A] max-[900px]:gap-[6px]">
                        <span>Active Jobs</span>
                        <span className="rounded-full bg-[#0F172A] px-[13px] py-[6px] text-[11px] font-semibold text-white">
                          + Post Job
                        </span>
                      </div>
                      <div
                        ref={jlRef}
                        className="grid content-start gap-[10px] overflow-hidden"
                      >
                        {jobs.map((job) => (
                          <div
                            key={job.id}
                            className={cn(
                              "u-r flex items-center justify-between gap-[10px] rounded-[13px] border border-[#E8ECF3] bg-white px-[13px] py-[11px] text-[12.5px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-400",
                              job.isNew && "dsh-row-new",
                              job.exiting && "opacity-0"
                            )}
                          >
                            <div className="min-w-0">
                              <b className="block font-semibold text-[#0F172A] max-[900px]:text-[12px]">
                                {job.title}
                              </b>
                              <small className="mt-[1px] flex items-center text-[11px] text-[#6C93F2] max-[900px]:whitespace-nowrap">
                                {job.avatars && (
                                  <span className="mr-[8px] inline-flex">
                                    {job.avatars.map((av, idx) => (
                                      <i
                                        key={idx}
                                        className="block h-[20px] w-[20px] rounded-full border-2 border-white bg-cover bg-[center_18%] shadow-[0_0_0_1px_#E1E7F0] not-italic first:ml-0 -ml-[7px] max-[900px]:h-[16px] max-[900px]:w-[16px]"
                                        style={{
                                          backgroundImage: `url(${av})`,
                                        }}
                                      />
                                    ))}
                                  </span>
                                )}
                                {job.applicants}
                              </small>
                            </div>
                            <span className="flex shrink-0 items-center gap-[8px]">
                              <em className="text-[10.5px] font-medium text-[#94A3B8] not-italic max-[900px]:hidden">
                                Edit · Pause
                              </em>
                              <span
                                className={cn(
                                  "rounded-full px-[10px] py-[4px] text-[10.5px] font-semibold whitespace-nowrap",
                                  job.status === "Paused" &&
                                  "bg-[#FFF3DC] text-[#B26A00]",
                                  job.status === "Active" &&
                                  "bg-[#E6F6EC] text-[#1A8F4C]",
                                  job.status === "New" &&
                                  "bg-[#0F172A] text-white"
                                )}
                              >
                                {job.status}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-[10px] rounded-[11px] border border-dashed border-[#DCE3EE] bg-white px-[12px] py-[8px] text-[11px] font-semibold text-[#6C93F2]">
                        <span className="whitespace-nowrap max-[900px]:whitespace-normal">
                          Creating: {creatingName}
                        </span>
                        <i className="block h-[5px] flex-1 overflow-hidden rounded-[3px] bg-[#E8EEF8]">
                          <b
                            className="block h-full rounded-[3px] bg-gradient-to-r from-[#1E63F0] to-[#1A8F4C]"
                            style={{
                              width: `${mkProgress}%`,
                              transition: mkAnimate
                                ? "width 2.2s cubic-bezier(.4,0,.2,1)"
                                : "none",
                            }}
                          />
                        </i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 02: Matches */}
            <article
              ref={(el) => {
                cardRefs.current[1] = el;
              }}
              inert={cur !== 1}
              onPointerMove={(e) => handleCardPointerMove(1, e)}
              onPointerLeave={() => handleCardPointerLeave(1)}
              style={
                {
                  "--ac": "#1A8F4C",
                  "--tint": "#E6F6EC",
                } as React.CSSProperties
              }
              className={cn(
                "dsh-c mx-[16px] mt-[10px] mb-[46px] grid flex-[0_0_calc(100%-32px)] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[48px] rounded-[28px] border border-[#E5E9F0] bg-white px-[44px] py-[40px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.18)] transition-[opacity,box-shadow] duration-700 max-[900px]:mx-[8px] max-[900px]:my-[8px] max-[900px]:mb-[34px] max-[900px]:flex-[0_0_calc(100%-16px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:content-start max-[900px]:gap-[26px] max-[900px]:rounded-[22px] max-[900px]:p-[22px_18px_26px_22px]",
                cur === 1 && seen ? "on opacity-100" : "opacity-25"
              )}
            >
              <div className="flex min-w-0 flex-col gap-[20px]">
                <span className="inline-flex items-center gap-[10px] self-start rounded-full bg-[#E6F6EC] py-[6px] pr-[14px] pl-[6px] text-[12px] font-bold tracking-[0.04em] text-[#1A8F4C] uppercase">
                  <b className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#1A8F4C] text-white">
                    <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="8" r="3.5" />
                      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 11l2 2 4-4" />
                    </svg>
                  </b>
                  Matches
                </span>
                <h3 className="m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-1.2px] text-[#0F172A] max-[900px]:text-[28px]">
                  See the best fits first
                </h3>
                <ul className="dsh-l m-0 mt-[2px] grid list-none gap-[10px] p-0">
                  <li>Match score for everyone</li>
                  <li>Shortlist in one tap</li>
                  <li>Choose who can apply</li>
                </ul>
              </div>

              <div
                ref={(el) => {
                  winBoxRefs.current[1] = el;
                }}
                className="dsh-w relative min-w-0 font-[family-name:var(--font-poppins),sans-serif]"
              >
                <span className="fl">Best fit first</span>
                <div
                  ref={(el) => {
                    winRefs.current[1] = el;
                  }}
                  className="relative z-[1] overflow-hidden rounded-[20px] border border-[#E1E7F0] bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.28)] transition-transform duration-150"
                >
                  <div className="flex items-center gap-[7px] border-b border-[#EEF1F6] bg-[#FBFCFE] px-[16px] py-[11px]">
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <span className="ml-[8px] text-[11px] font-semibold text-[#6C93F2]">
                      Hirance Dashboard
                    </span>
                    <em className="ml-auto rounded-full bg-[#E8F0FE] px-[8px] py-[2px] text-[9.5px] font-bold tracking-[0.06em] text-[#6C93F2] not-italic uppercase">
                      Sample
                    </em>
                  </div>
                  <div className="grid grid-cols-[54px_minmax(0,1fr)] max-[900px]:grid-cols-[44px_minmax(0,1fr)]">
                    <SidebarSvg active={3} />
                    <div className="m-0 grid min-w-0 gap-[10px] bg-[#F8FAFD] p-[18px] max-[900px]:p-[12px]">
                      <div className="flex items-center justify-between text-[14px] font-bold text-[#0F172A]">
                        <span>Top matches</span>
                        <span className="rounded-full bg-[#0F172A] px-[13px] py-[6px] text-[11px] font-semibold text-white">
                          Shortlist
                        </span>
                      </div>
                      {MATCHES.map((m, k) => {
                        const hl = activeMatch === k;
                        return (
                          <div
                            key={m.name}
                            onMouseEnter={() => {
                              matchHoldRef.current = true;
                              setActiveMatch(k);
                            }}
                            onMouseLeave={() => {
                              matchHoldRef.current = false;
                            }}
                            className={cn(
                              "u-r grid grid-cols-[40px_1fr_100px] items-center gap-[10px] rounded-[13px] border px-[13px] py-[11px] text-[12.5px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-[border-color,background,transform] duration-350 max-[900px]:grid-cols-[32px_minmax(0,1fr)_66px] max-[900px]:gap-[7px] max-[900px]:p-[9px]",
                              hl
                                ? "-translate-x-[2px] border-[#86EFAC] bg-gradient-to-r from-[#ECFDF3] to-white"
                                : "border-[#E8ECF3] bg-white"
                            )}
                          >
                            <span
                              className="block h-[40px] w-[40px] rounded-full border-2 border-white bg-cover bg-[center_18%] shadow-[0_0_0_1px_#DDE5F3] max-[900px]:h-[32px] max-[900px]:w-[32px]"
                              style={{ backgroundImage: `url(${m.avatar})` }}
                            />
                            <div className="min-w-0">
                              <b className="block truncate font-semibold text-[#0F172A] max-[900px]:text-[11.5px]">
                                {m.name}
                              </b>
                              <small className="block text-[11px] whitespace-nowrap text-[#6C93F2]">
                                {m.city}
                              </small>
                            </div>
                            <div className="grid justify-items-end gap-[4px] text-[11px] font-bold text-[#1A8F4C] max-[900px]:text-[9.5px]">
                              <span className="whitespace-nowrap">
                                {matchCounts[k]}% match
                              </span>
                              <i className="block h-[6px] w-full overflow-hidden rounded-[3px] bg-[#E3E8F0]">
                                <b
                                  className="block h-full rounded-[3px] bg-gradient-to-r from-[#22A55B] to-[#4ADE80] transition-[width] duration-1000 ease-out"
                                  style={{
                                    width: startedTabs[1] ? `${m.pct}%` : "0%",
                                  }}
                                />
                              </i>
                            </div>
                            {hl && (
                              <div className="col-span-full flex flex-wrap gap-[10px] pt-[4px] text-[10.5px] font-semibold text-[#1A8F4C]">
                                {m.tags.map((tag) => (
                                  <span key={tag}>{tag}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 03: Messaging */}
            <article
              ref={(el) => {
                cardRefs.current[2] = el;
              }}
              inert={cur !== 2}
              onPointerMove={(e) => handleCardPointerMove(2, e)}
              onPointerLeave={() => handleCardPointerLeave(2)}
              style={
                {
                  "--ac": "#1A8F4C",
                  "--tint": "#E6F6EC",
                } as React.CSSProperties
              }
              className={cn(
                "dsh-c mx-[16px] mt-[10px] mb-[46px] grid flex-[0_0_calc(100%-32px)] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[48px] rounded-[28px] border border-[#E5E9F0] bg-white px-[44px] py-[40px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.18)] transition-[opacity,box-shadow] duration-700 max-[900px]:mx-[8px] max-[900px]:my-[8px] max-[900px]:mb-[34px] max-[900px]:flex-[0_0_calc(100%-16px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:content-start max-[900px]:gap-[26px] max-[900px]:rounded-[22px] max-[900px]:p-[22px_18px_26px_22px]",
                cur === 2 && seen ? "on opacity-100" : "opacity-25"
              )}
            >
              <div className="flex min-w-0 flex-col gap-[20px]">
                <span className="inline-flex items-center gap-[10px] self-start rounded-full bg-[#E6F6EC] py-[6px] pr-[14px] pl-[6px] text-[12px] font-bold tracking-[0.04em] text-[#1A8F4C] uppercase">
                  <b className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#1A8F4C] text-white">
                    <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z" />
                    </svg>
                  </b>
                  Messaging
                </span>
                <h3 className="m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-1.2px] text-[#0F172A] max-[900px]:text-[28px]">
                  Chat and book interviews
                </h3>
                <ul className="dsh-l m-0 mt-[2px] grid list-none gap-[10px] p-0">
                  <li>Chat with shortlisted people</li>
                  <li>Book many interviews at once</li>
                  <li>Auto emails to candidates</li>
                </ul>
              </div>

              <div
                ref={(el) => {
                  winBoxRefs.current[2] = el;
                }}
                className="dsh-w relative min-w-0 font-[family-name:var(--font-poppins),sans-serif]"
              >
                <span className="fl">Interview booked</span>
                <div
                  ref={(el) => {
                    winRefs.current[2] = el;
                  }}
                  className="relative z-[1] overflow-hidden rounded-[20px] border border-[#E1E7F0] bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.28)] transition-transform duration-150"
                >
                  <div className="flex items-center gap-[7px] border-b border-[#EEF1F6] bg-[#FBFCFE] px-[16px] py-[11px]">
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <span className="ml-[8px] text-[11px] font-semibold text-[#6C93F2]">
                      Hirance Dashboard
                    </span>
                    <em className="ml-auto rounded-full bg-[#E8F0FE] px-[8px] py-[2px] text-[9.5px] font-bold tracking-[0.06em] text-[#6C93F2] not-italic uppercase">
                      Sample
                    </em>
                  </div>
                  <div className="grid grid-cols-[54px_minmax(0,1fr)] max-[900px]:grid-cols-[44px_minmax(0,1fr)]">
                    <SidebarSvg active={4} />
                    <div className="m-0 grid min-w-0 gap-[10px] bg-[#F8FAFD] p-[18px] max-[900px]:p-[12px]">
                      <div className="flex items-center justify-between text-[14px] font-bold text-[#0F172A]">
                        <span className="flex items-center gap-[9px] max-[900px]:gap-[7px] max-[900px]:text-[12.5px] max-[900px]:whitespace-nowrap">
                          <i
                            className="block h-[30px] w-[30px] rounded-full bg-cover bg-[center_18%] shadow-[0_0_0_2px_#fff,0_0_0_3px_#DDE5F3] not-italic max-[900px]:h-[26px] max-[900px]:w-[26px]"
                            style={{
                              backgroundImage:
                                "url(/images/employers/p-1.jpg)",
                            }}
                          />
                          Riya Sharma
                        </span>
                        <span className="rounded-full bg-[#E6F6EC] px-[10px] py-[4px] text-[10.5px] font-semibold whitespace-nowrap text-[#1A8F4C]">
                          Shortlisted
                        </span>
                      </div>

                      <div className="grid h-[170px] content-start gap-[8px] max-[900px]:h-[190px]">
                        {chatStep.t1 && (
                          <div className="dsh-ty r flex w-fit items-center gap-[4px] justify-self-end rounded-[14px] bg-[#0F172A] px-[14px] py-[11px]">
                            <i />
                            <i />
                            <i />
                          </div>
                        )}
                        {chatStep.m1 && (
                          <div className="dsh-pop max-w-[80%] justify-self-end rounded-[15px] rounded-br-[4px] bg-[#0F172A] px-[13px] py-[10px] text-[12px] leading-[1.5] text-white">
                            Interview tomorrow, 11 AM?
                          </div>
                        )}
                        {chatStep.t2 && (
                          <div className="dsh-ty flex w-fit items-center gap-[4px] rounded-[14px] border border-[#E8ECF3] bg-white px-[14px] py-[11px]">
                            <i />
                            <i />
                            <i />
                          </div>
                        )}
                        {chatStep.m2 && (
                          <div className="dsh-pop flex items-end gap-[8px]">
                            <i
                              className="block h-[28px] w-[28px] shrink-0 rounded-full bg-cover bg-[center_18%] not-italic"
                              style={{
                                backgroundImage:
                                  "url(/images/employers/p-1.jpg)",
                              }}
                            />
                            <div className="max-w-[78%] rounded-[15px] rounded-bl-[4px] border border-[#E8ECF3] bg-white px-[13px] py-[10px] text-[12px] leading-[1.5] text-[#334155]">
                              Yes, I&apos;ll be there!
                            </div>
                          </div>
                        )}
                        {chatStep.m3 && (
                          <div className="dsh-pop justify-self-start rounded-full bg-[#E6F6EC] px-[13px] py-[7px] text-[11.5px] font-semibold text-[#1A8F4C]">
                            ✓ Interview booked
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 04: Analytics */}
            <article
              ref={(el) => {
                cardRefs.current[3] = el;
              }}
              inert={cur !== 3}
              onPointerMove={(e) => handleCardPointerMove(3, e)}
              onPointerLeave={() => handleCardPointerLeave(3)}
              style={
                {
                  "--ac": "#1A8F4C",
                  "--tint": "#E6F6EC",
                } as React.CSSProperties
              }
              className={cn(
                "dsh-c mx-[16px] mt-[10px] mb-[46px] grid flex-[0_0_calc(100%-32px)] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[48px] rounded-[28px] border border-[#E5E9F0] bg-white px-[44px] py-[40px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.18)] transition-[opacity,box-shadow] duration-700 max-[900px]:mx-[8px] max-[900px]:my-[8px] max-[900px]:mb-[34px] max-[900px]:flex-[0_0_calc(100%-16px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:content-start max-[900px]:gap-[26px] max-[900px]:rounded-[22px] max-[900px]:p-[22px_18px_26px_22px]",
                cur === 3 && seen ? "on opacity-100" : "opacity-25"
              )}
            >
              <div className="flex min-w-0 flex-col gap-[20px]">
                <span className="inline-flex items-center gap-[10px] self-start rounded-full bg-[#E6F6EC] py-[6px] pr-[14px] pl-[6px] text-[12px] font-bold tracking-[0.04em] text-[#1A8F4C] uppercase">
                  <b className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#1A8F4C] text-white">
                    <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                    </svg>
                  </b>
                  Analytics
                </span>
                <h3 className="m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-1.2px] text-[#0F172A] max-[900px]:text-[28px]">
                  Track your hiring
                </h3>
                <ul className="dsh-l m-0 mt-[2px] grid list-none gap-[10px] p-0">
                  <li>Daily tasks in one place</li>
                  <li>Applicants for every role</li>
                  <li>Your hiring at a glance</li>
                </ul>
              </div>

              <div
                ref={(el) => {
                  winBoxRefs.current[3] = el;
                }}
                className="dsh-w relative min-w-0 font-[family-name:var(--font-poppins),sans-serif]"
              >
                <span className="fl">Live view</span>
                <div
                  ref={(el) => {
                    winRefs.current[3] = el;
                  }}
                  className="relative z-[1] overflow-hidden rounded-[20px] border border-[#E1E7F0] bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.28)] transition-transform duration-150"
                >
                  <div className="flex items-center gap-[7px] border-b border-[#EEF1F6] bg-[#FBFCFE] px-[16px] py-[11px]">
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <i className="h-[9px] w-[9px] rounded-full bg-[#E2E8F0]" />
                    <span className="ml-[8px] text-[11px] font-semibold text-[#6C93F2]">
                      Hirance Dashboard
                    </span>
                    <em className="ml-auto rounded-full bg-[#E8F0FE] px-[8px] py-[2px] text-[9.5px] font-bold tracking-[0.06em] text-[#6C93F2] not-italic uppercase">
                      Sample
                    </em>
                  </div>
                  <div className="grid grid-cols-[54px_minmax(0,1fr)] max-[900px]:grid-cols-[44px_minmax(0,1fr)]">
                    <SidebarSvg active={1} />
                    <div className="m-0 grid min-w-0 gap-[10px] bg-[#F8FAFD] p-[18px] max-[900px]:p-[12px]">
                      <div className="grid grid-cols-3 gap-[9px] max-[900px]:gap-[6px]">
                        {["Applicants", "Shortlisted", "Interviews"].map(
                          (lbl, idx) => (
                            <div
                              key={lbl}
                              className="min-w-0 rounded-[13px] border border-[#E8ECF3] bg-white px-[13px] py-[11px] max-[900px]:px-[10px] max-[900px]:py-[9px]"
                            >
                              <b className="block text-[26px] font-bold tracking-[-0.5px] text-[#0F172A] max-[900px]:text-[18px]">
                                {kpiCounts[idx]}
                              </b>
                              <span className="text-[10.5px] font-semibold text-[#6C93F2] max-[900px]:text-[9.5px]">
                                {lbl}
                              </span>
                            </div>
                          )
                        )}
                      </div>

                      <div className="relative block rounded-[13px] border border-[#E8ECF3] bg-white px-[14px] pt-[14px] pb-[8px]">
                        <div className="flex h-[84px] items-end gap-[9px]">
                          {STATS_BARS.map((bar, k) => (
                            <div
                              key={k}
                              ref={(el) => {
                                barRefs.current[k] = el;
                              }}
                              onMouseEnter={() => {
                                statsHoldRef.current = true;
                                showBarTooltip(k);
                              }}
                              onMouseLeave={() => {
                                statsHoldRef.current = false;
                              }}
                              className="flex h-full flex-1 cursor-default items-end"
                            >
                              <b
                                style={{
                                  height: startedTabs[3] ? bar.h : "0%",
                                  transitionDelay: `${k * 80}ms`,
                                }}
                                className={cn(
                                  "block w-full rounded-t-[6px] rounded-b-[2px] transition-[height,background] duration-900 ease-[cubic-bezier(.2,.8,.2,1)]",
                                  activeBar === k
                                    ? "bg-gradient-to-b from-[#34B873] to-[#1A8F4C]"
                                    : "bg-gradient-to-b from-[#DCE8FD] to-[#C3D6FA]"
                                )}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="mt-[6px] flex gap-[9px]">
                          {STATS_BARS.map((bar, k) => (
                            <span
                              key={k}
                              className="flex-1 text-center text-[9.5px] font-semibold text-[#6C93F2]"
                            >
                              {bar.label}
                            </span>
                          ))}
                        </div>
                        <span
                          style={{
                            left: `${tipPos.left}px`,
                            top: `${tipPos.top}px`,
                          }}
                          className={cn(
                            "tp pointer-events-none absolute z-[3] -translate-x-1/2 rounded-[8px] bg-[#0F172A] px-[9px] py-[5px] text-[10.5px] font-semibold whitespace-nowrap text-white transition-[opacity,left,top] duration-200",
                            tipVisible ? "opacity-100" : "opacity-0"
                          )}
                        >
                          {STATS_BARS[activeBar].tip}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Bottom CTA Card */}
      <div
        ref={ctaRef}
        className={cn(
          "dsh-cta relative mt-[26px] flex items-center justify-between gap-[24px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0F172A] to-[#16223F] px-[44px] py-[38px] text-white shadow-[0_26px_60px_-24px_rgba(15,23,42,0.6)] transition-[opacity,translate] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] max-[900px]:flex-col max-[900px]:items-start max-[900px]:px-[24px] max-[900px]:py-[28px]",
          ctaVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-[28px] opacity-0"
        )}
      >
        <div className="relative">
          <span className="mb-[14px] inline-block rounded-full border border-[#4ADE80]/35 bg-[#22A55B]/18 px-[14px] py-[6px] font-[family-name:var(--font-poppins),sans-serif] text-[11.5px] font-bold tracking-[0.06em] text-[#4ADE80] uppercase">
            Every job post is free
          </span>
          <h3 className="m-0 mb-[8px] text-4xl font-semibold tracking-[-0.8px]">
            Ready to hire?
          </h3>
          <p className="m-0 max-w-[460px] text-[15px] leading-[1.55] text-[#A8B6CE]">
            Post jobs for free. Pay only when you shortlist.
          </p>
        </div>
        <a
          href={siteConfig.links.employer}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex min-h-[54px] min-w-[208px] items-center justify-center gap-[12px] rounded-[14px] bg-[#22A55B] px-[26px] py-[16px] text-[16px] font-bold whitespace-nowrap text-white no-underline shadow-[0_14px_30px_-10px_rgba(34,165,91,0.7)] transition-[transform,background] duration-250 hover:-translate-y-[2px] hover:bg-[#1A8F4C] max-[900px]:w-full"
        >
          Post a Job Free{" "}
          <span className="transition-transform duration-250 group-hover:translate-x-[5px]">
            →
          </span>
        </a>
      </div>

      <style jsx>{`
        .dsh-lit {
          animation: dshHop 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);
        }
        @keyframes dshHop {
          40% {
            transform: translateY(-0.28em) rotate(-6deg);
          }
        }
        .dsh-l li {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          font-weight: 600;
          color: #334155;
          padding: 13px 16px;
          background: #f8fafd;
          border: 1px solid #e8ecf3;
          border-radius: 14px;
          transition:
            transform 0.25s,
            border-color 0.25s,
            background 0.25s;
        }
        .dsh-l li:hover {
          transform: translateX(4px);
          border-color: var(--ac);
          background: #fff;
        }
        .dsh-l li::before {
          content: "✓";
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--ac);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          display: grid;
          place-items: center;
          flex: none;
        }
        .dsh-w::before {
          content: "";
          position: absolute;
          inset: 22px -14px -18px 22px;
          border-radius: 24px;
          background: var(--tint);
          opacity: 0.7;
          z-index: 0;
        }
        .fl {
          position: absolute;
          z-index: 2;
          bottom: -16px;
          right: 22px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #0f172a;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          border-radius: 999px;
          padding: 8px 14px 8px 10px;
          box-shadow: 0 14px 28px rgba(15, 23, 42, 0.28);
          animation: flo 4.5s ease-in-out infinite;
        }
        .fl::before {
          content: "";
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.25);
        }
        @keyframes flo {
          50% {
            transform: translateY(-6px);
          }
        }
        .dsh-row-new {
          animation: nw 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        @keyframes nw {
          from {
            opacity: 0;
            transform: translateY(-14px);
            background: #ecfdf3;
          }
        }
        .dsh-pop {
          animation: pop 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        @keyframes pop {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
        }
        .dsh-ty i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #94a3b8;
          animation: dt 1s ease-in-out infinite;
        }
        .dsh-ty.r i {
          background: #cbd5e1;
        }
        .dsh-ty i:nth-child(2) {
          animation-delay: 0.15s;
        }
        .dsh-ty i:nth-child(3) {
          animation-delay: 0.3s;
        }
        @keyframes dt {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }
        .tp::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: -4px;
          width: 8px;
          height: 8px;
          background: #0f172a;
          transform: translateX(-50%) rotate(45deg);
        }
        .dsh-cta::before {
          content: "";
          position: absolute;
          right: -80px;
          top: -120px;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(34, 165, 91, 0.35),
            transparent 65%
          );
        }
        @media (max-width: 900px) {
          .dsh-w::before {
            inset: 16px -6px -10px 14px;
          }
          .fl {
            right: 10px;
            font-size: 11px;
          }
        }
      `}</style>
    </section >
  );
}
