"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface CategoryCard {
  title: string;
  overlay: string;
  tone: "b" | "g";
  img?: string;
}

const CATEGORIES: CategoryCard[] = [
  {
    title: "Software Development",
    overlay:
      "Frontend Developer · Backend Developer · Full Stack Developer · +2 more",
    tone: "b",
    img: "/images/employers/categories/software-development.jpg",
  },
  {
    title: "AI & Machine Learning",
    overlay: "ML Engineer · Data Scientist · NLP Engineer · +1 more",
    tone: "g",
    img: "/images/employers/categories/ai-machine-learning.jpg",
  },
  {
    title: "Design & Creative",
    overlay: "UI/UX Designer · Graphic Designer · Video Editor · +1 more",
    tone: "b",
    img: "/images/employers/categories/design-creative.jpg",
  },
  {
    title: "Data Analytics",
    overlay: "Data Analyst · BI Developer · MIS Executive · +1 more",
    tone: "g",
    img: "/images/employers/categories/data-analytics.jpg",
  },
  {
    title: "Sales & Marketing",
    overlay: "Sales Executive · Digital Marketer · SEO Executive · +1 more",
    tone: "b",
    img: "/images/employers/categories/sales-marketing.jpg",
  },
  {
    title: "HR & Admin",
    overlay: "HR Executive · Recruiter · Admin Executive · +1 more",
    tone: "g",
    img: "/images/employers/categories/hr-admin.jpg",
  },
  {
    title: "Finance & Accounts",
    overlay: "Accountant · Accounts Executive · GST Executive · +1 more",
    tone: "b",
    img: "/images/employers/categories/finance-accounts.jpg",
  },
  {
    title: "Customer Support",
    overlay: "Customer Support · Telecaller · Chat Support · +1 more",
    tone: "g",
    img: "/images/employers/categories/customer-support.jpg",
  },
];

function CategorySvg({ index }: { index: number }) {
  if (index === 3) {
    return (
      <svg
        viewBox="0 0 220 141"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cgG1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3FC68B" />
            <stop offset="1" stopColor="#C6F0DA" />
          </linearGradient>
        </defs>
        <rect width="220" height="141" fill="url(#cgG1)" />
        <rect x="38" y="20" width="144" height="102" rx="14" fill="#fff" />
        <rect x="52" y="32" width="46" height="7" rx="3.5" fill="#DCE5F3" />
        <circle
          cx="160"
          cy="38"
          r="11"
          fill="none"
          stroke="#E3EAF8"
          strokeWidth="6"
        />
        <path
          d="M160 27a11 11 0 0 1 11 11"
          fill="none"
          stroke="#22A55B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="54" y="78" width="16" height="30" rx="4" fill="#1E63F0" />
        <rect x="78" y="62" width="16" height="46" rx="4" fill="#22A55B" />
        <rect x="102" y="72" width="16" height="36" rx="4" fill="#6C93F2" />
        <rect x="126" y="50" width="16" height="58" rx="4" fill="#22A55B" />
        <rect x="150" y="66" width="16" height="42" rx="4" fill="#1E63F0" />
        <rect x="50" y="110" width="120" height="2.5" rx="1.2" fill="#E3EAF8" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg
        viewBox="0 0 220 141"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cgB1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#76B0F4" />
            <stop offset="1" stopColor="#CDE3FB" />
          </linearGradient>
        </defs>
        <rect width="220" height="141" fill="url(#cgB1)" />
        <rect x="34" y="22" width="152" height="100" rx="14" fill="#fff" />
        <path
          d="M52 100H168M52 78H168M52 56H168"
          stroke="#E8EEF8"
          strokeWidth="2"
        />
        <polyline
          points="54,98 80,80 104,88 130,58 160,42"
          fill="none"
          stroke="#22A55B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M150 38l14 3-3 14"
          fill="none"
          stroke="#22A55B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="80"
          cy="80"
          r="5"
          fill="#fff"
          stroke="#22A55B"
          strokeWidth="3"
        />
        <circle
          cx="130"
          cy="58"
          r="5"
          fill="#fff"
          stroke="#22A55B"
          strokeWidth="3"
        />
        <circle cx="178" cy="30" r="13" fill="#1E63F0" />
        <path
          d="M178 24v12M172 30h12"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (index === 5) {
    return (
      <svg
        viewBox="0 0 220 141"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cgG2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3FC68B" />
            <stop offset="1" stopColor="#C6F0DA" />
          </linearGradient>
        </defs>
        <rect width="220" height="141" fill="url(#cgG2)" />
        <circle cx="62" cy="64" r="12" fill="#fff" fillOpacity="0.85" />
        <path
          d="M40 112c0-17 10-27 22-27s22 10 22 27z"
          fill="#fff"
          fillOpacity="0.85"
        />
        <circle cx="158" cy="64" r="12" fill="#fff" fillOpacity="0.85" />
        <path
          d="M136 112c0-17 10-27 22-27s22 10 22 27z"
          fill="#fff"
          fillOpacity="0.85"
        />
        <circle cx="110" cy="54" r="16" fill="#fff" />
        <path d="M80 122c0-23 14-37 30-37s30 14 30 37z" fill="#1E63F0" />
        <circle cx="134" cy="36" r="11" fill="#fff" />
        <path
          d="M129 36l4 4 7-8"
          fill="none"
          stroke="#22A55B"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (index === 6) {
    return (
      <svg
        viewBox="0 0 220 141"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cgB2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#76B0F4" />
            <stop offset="1" stopColor="#CDE3FB" />
          </linearGradient>
        </defs>
        <rect width="220" height="141" fill="url(#cgB2)" />
        <rect x="66" y="14" width="88" height="116" rx="13" fill="#fff" />
        <rect x="77" y="25" width="66" height="28" rx="7" fill="#0F172A" />
        <rect x="104" y="33" width="29" height="5" rx="2.5" fill="#4ADE80" />
        <rect
          x="104"
          y="42"
          width="20"
          height="4"
          rx="2"
          fill="#4ADE80"
          fillOpacity="0.5"
        />
        <g fill="#DCE8FF">
          <rect x="77" y="64" width="18" height="14" rx="4.5" />
          <rect x="101" y="64" width="18" height="14" rx="4.5" />
          <rect x="77" y="85" width="18" height="14" rx="4.5" />
          <rect x="101" y="85" width="18" height="14" rx="4.5" />
          <rect x="77" y="106" width="18" height="14" rx="4.5" />
          <rect x="101" y="106" width="18" height="14" rx="4.5" />
        </g>
        <g fill="#22A55B">
          <rect x="125" y="64" width="18" height="35" rx="4.5" />
          <rect x="125" y="106" width="18" height="14" rx="4.5" />
        </g>
        <circle cx="172" cy="104" r="15" fill="#22A55B" />
        <circle
          cx="172"
          cy="104"
          r="9"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 141"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cgG3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3FC68B" />
          <stop offset="1" stopColor="#C6F0DA" />
        </linearGradient>
      </defs>
      <rect width="220" height="141" fill="url(#cgG3)" />
      <path
        d="M68 82a42 42 0 0 1 84 0"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <rect x="58" y="76" width="18" height="34" rx="9" fill="#fff" />
      <rect x="144" y="76" width="18" height="34" rx="9" fill="#fff" />
      <path
        d="M153 108c0 14-14 18-30 18"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="120" cy="126" r="7" fill="#1E63F0" />
      <rect x="132" y="14" width="56" height="34" rx="12" fill="#fff" />
      <path d="M146 48l-6 12 16-12z" fill="#fff" />
      <g fill="#22A55B">
        <circle cx="146" cy="31" r="4" />
        <circle cx="160" cy="31" r="4" />
        <circle cx="174" cy="31" r="4" />
      </g>
    </svg>
  );
}

export function EmployerCategoryCarousel() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [barStyle, setBarStyle] = useState({ width: "30%", left: "0%" });
  const [fadedCards, setFadedCards] = useState<Record<number, boolean>>({});
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const dragRef = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    moved: 0,
    paused: false,
    visible: true,
    timer: null as ReturnType<typeof setInterval> | null,
  });

  const syncProgress = useCallback(() => {
    const row = rowRef.current;
    if (!row || row.scrollWidth === 0) return;
    const width = Math.min(100, (row.clientWidth / row.scrollWidth) * 100);
    const left = (row.scrollLeft / row.scrollWidth) * 100;
    setBarStyle({ width: `${width}%`, left: `${left}%` });
    setCanPrev(row.scrollLeft >= 4);
    setCanNext(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  }, []);

  const scrollByCards = useCallback((dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: dir * (264 * 2), behavior: "smooth" });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const drag = dragRef.current;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const isVis = entries.some((e) => e.isIntersecting);
          drag.visible = isVis;
          if (isVis) setInView(true);
        },
        { threshold: 0.15 }
      );
      io.observe(row);
      const fallback = setTimeout(() => setInView(true), 2500);

      const startTimer = () => {
        if (drag.timer) clearInterval(drag.timer);
        if (rm) return;
        drag.timer = setInterval(() => {
          if (drag.paused || !drag.visible || document.hidden || drag.down) return;
          const first = row.children[0] as HTMLElement | undefined;
          const stepW = (first?.offsetWidth ?? 244) + 20;
          if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 6) {
            row.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            row.scrollBy({ left: stepW, behavior: "smooth" });
          }
        }, 2800);
      };

      startTimer();
      syncProgress();
      window.addEventListener("resize", syncProgress);

      const handleMove = (e: PointerEvent) => {
        if (!drag.down) return;
        const delta = e.clientX - drag.startX;
        drag.moved = Math.max(drag.moved, Math.abs(delta));
        row.style.scrollSnapType = "none";
        row.scrollLeft = drag.scrollLeft - delta;
      };
      const handleUp = () => {
        if (!drag.down) return;
        drag.down = false;
        row.style.scrollSnapType = "";
      };
      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);

      return () => {
        io.disconnect();
        clearTimeout(fallback);
        if (drag.timer) clearInterval(drag.timer);
        window.removeEventListener("resize", syncProgress);
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
      };
    }

    const raf = requestAnimationFrame(() => {
      setInView(true);
      syncProgress();
    });
    return () => cancelAnimationFrame(raf);
  }, [syncProgress]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || !("IntersectionObserver" in window)) return;

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        setFadedCards((prev) => {
          let changed = false;
          const next = { ...prev };
          const rootRight = row.getBoundingClientRect().right;
          for (const entry of entries) {
            const idxAttr = (entry.target as HTMLElement).dataset.cardIdx;
            if (idxAttr === undefined) continue;
            const idx = Number(idxAttr);
            const clippedRight =
              entry.intersectionRatio < 0.98 &&
              entry.boundingClientRect.right > rootRight - 1;
            if (Boolean(next[idx]) !== clippedRight) {
              next[idx] = clippedRight;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { root: row, threshold: [0, 0.98, 1] }
    );

    cardRefs.current.forEach((el) => {
      if (el) fadeObserver.observe(el);
    });

    return () => fadeObserver.disconnect();
  }, []);

  return (
    <section
      id="cat"
      aria-label="Hire by category"
      className="emp-cat relative mx-auto w-full max-w-7xl overflow-x-clip px-4 sm:px-6 lg:px-8 pt-11 pb-2 font-[family-name:var(--font-poppins),sans-serif] max-[900px]:pt-7 max-[900px]:pb-0"
    >
      <div className="mb-5.5 flex items-end justify-end gap-4.5">

        <div className="flex shrink-0 gap-2.5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => scrollByCards(-1)}
            aria-label="Previous"
            className="grid h-11.5 w-11.5 cursor-pointer place-items-center rounded-full border border-[#DDE3EE] bg-white text-[#0F172A] transition-all hover:enabled:-translate-y-0.5 hover:enabled:bg-[#0F172A] hover:enabled:text-white hover:enabled:shadow-[0_10px_20px_-10px_rgba(15,23,42,0.5)] disabled:cursor-default disabled:opacity-35"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => scrollByCards(1)}
            aria-label="Next"
            className="grid h-11.5 w-11.5 cursor-pointer place-items-center rounded-full border border-[#DDE3EE] bg-white text-[#0F172A] transition-all hover:enabled:-translate-y-0.5 hover:enabled:bg-[#0F172A] hover:enabled:text-white hover:enabled:shadow-[0_10px_20px_-10px_rgba(15,23,42,0.5)] disabled:cursor-default disabled:opacity-35"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        role="list"
        onScroll={syncProgress}
        onMouseEnter={() => {
          dragRef.current.paused = true;
        }}
        onMouseLeave={() => {
          dragRef.current.paused = false;
        }}
        onFocus={() => {
          dragRef.current.paused = true;
        }}
        onBlur={() => {
          dragRef.current.paused = false;
        }}
        onTouchStart={() => {
          dragRef.current.paused = true;
        }}
        onTouchEnd={() => {
          setTimeout(() => {
            dragRef.current.paused = false;
          }, 4000);
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !rowRef.current) return;
          dragRef.current.down = true;
          dragRef.current.moved = 0;
          dragRef.current.startX = e.clientX;
          dragRef.current.scrollLeft = rowRef.current.scrollLeft;
        }}
        onClickCapture={(e) => {
          if (dragRef.current.moved > 6) {
            e.preventDefault();
            dragRef.current.moved = 0;
          }
        }}
        className="-mx-1.5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1.5 pt-3 pb-5.5 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORIES.map((cat, idx) => {
          const isFadeCandidate = idx >= 4;
          const cardLink = (
            <a
              key={cat.title}
              role={isFadeCandidate ? undefined : "listitem"}
              href={siteConfig.links.employer}
              target="_blank"
              rel="noopener noreferrer"
              style={{ transitionDelay: inView ? "0s" : `${idx * 0.07}s` }}
              className={cn(
                "emp-cat-c group flex flex-col overflow-hidden rounded-[26px] border border-[#E3EAF6] bg-white text-[#0F172A] no-underline shadow-[0_16px_34px_-20px_rgba(15,23,42,0.4)] transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1E63F0]",
                isFadeCandidate
                  ? "w-full"
                  : "flex-[0_0_244px] snap-start max-[900px]:flex-[0_0_200px]",
                cat.tone === "b"
                  ? "hover:border-[#9DB8FF]"
                  : "hover:border-[#7FD6A7]",
                inView
                  ? "translate-y-0 opacity-100 hover:-translate-y-2 hover:shadow-[0_30px_44px_-22px_rgba(15,23,42,0.5)]"
                  : "translate-y-5 opacity-0"
              )}
            >
              <div className="relative h-42.5 overflow-hidden bg-[#D6E6FB] after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-8.5 after:bg-linear-to-b after:from-transparent after:to-white/20 after:content-[''] max-[900px]:h-32.5">
                {cat.img ? (
                  <img
                    src={cat.img}
                    alt=""
                    width={220}
                    height={141}
                    className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]">
                    <CategorySvg index={idx} />
                  </div>
                )}
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 translate-y-2.5 bg-linear-to-b from-transparent to-[#0A1020]/82 px-3.5 pt-7.5 pb-3 text-center text-xs leading-[1.45] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {cat.overlay}
                </div>
              </div>

              <div
                className={cn(
                  "flex h-19.5 shrink-0 items-center justify-center px-4 max-[900px]:h-17",
                  cat.tone === "b"
                    ? "bg-linear-to-b from-[#EAF2FF] to-[#E2ECFD]"
                    : "bg-linear-to-b from-[#E6FAEF] to-[#DAF4E6]"
                )}
              >
                <div className="emp-cat-t flex items-center text-center text-sm sm:text-lg leading-[1.2] font-medium tracking-normal max-[900px]:text-base">
                  {cat.title}
                </div>
              </div>
            </a>
          );

          if (!isFadeCandidate) return cardLink;

          return (
            <div
              key={cat.title}
              role="listitem"
              data-card-idx={idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="relative flex flex-[0_0_244px] snap-start max-[900px]:flex-[0_0_200px]"
            >
              {cardLink}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-4 -right-4 -bottom-4 left-[40%] z-10 bg-linear-to-r from-transparent via-background/70 to-background transition-opacity duration-300",
                  fadedCards[idx] ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
          );
        })}
      </div>

      <div
        className="relative mx-auto h-1 max-w-55 rounded-xs bg-[#E3EAF6]"
        aria-hidden="true"
      >
        <i
          className="absolute top-0 bottom-0 block rounded-xs bg-[#22A55B] transition-[left,width] duration-150"
          style={barStyle}
        />
      </div>

      <style jsx>{`
        .emp-cat::before {
          content: "";
          position: absolute;
          left: -60px;
          top: -10px;
          width: 420px;
          height: 300px;
          background: radial-gradient(
            closest-side,
            rgba(34, 165, 91, 0.14),
            transparent
          );
          z-index: -1;
          pointer-events: none;
        }
        .emp-cat::after {
          content: "";
          position: absolute;
          right: -40px;
          top: 60px;
          width: 420px;
          height: 320px;
          background: radial-gradient(
            closest-side,
            rgba(30, 99, 240, 0.12),
            transparent
          );
          z-index: -1;
          pointer-events: none;
        }
        .emp-cat-t::after {
          content: "→";
          max-width: 0;
          margin-left: 0;
          opacity: 0;
          overflow: hidden;
          color: #1a8f4c;
          font-weight: 700;
          transition:
            max-width 0.3s,
            margin 0.3s,
            opacity 0.3s;
        }
        .emp-cat-c:hover .emp-cat-t::after {
          max-width: 24px;
          margin-left: 8px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
