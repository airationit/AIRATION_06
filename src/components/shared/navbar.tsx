"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname, useSelectedLayoutSegment } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Menu, X, ChevronRight, ChevronDown, ArrowRight } from "lucide-react"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { GooglePlayButton } from "./google-play-button"

const AtsCheckerContent = dynamic(
  () =>
    import("@/components/resume-builder/ats-checker-content").then(
      (m) => m.AtsCheckerContent
    ),
  { ssr: false }
)

interface NavbarProps {
  className?: string
}

const isExternalHref = (href: string) =>
  href.startsWith("http") || href.startsWith("mailto:")

const EMPLOYER_NAV = [
  { label: "Pricing", href: "/employers/pricing" },
  { label: "Get Demo", href: "/employers/demo" },
  { label: "Blog", href: "/blog" },
  {
    label: "For Candidates",
    href: "https://play.google.com/store/apps/details?id=com.hirance",
    external: true,
    withArrow: true,
  },
]

export function Navbar({ className }: NavbarProps) {
  const pathname = usePathname()
  // Detect the rendered page from the root layout, including during prerendering.
  const segment = useSelectedLayoutSegment()
  const isHome = segment === null
  const isEmployersPage = segment === "employers" || pathname === "/employers" || pathname?.startsWith("/employers")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [atsOpen, setAtsOpen] = useState(false)
  const [mobileJobsOpen, setMobileJobsOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const [actionsWidth, setActionsWidth] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const el = actionsRef.current
    if (!el) return

    const measure = () => setActionsWidth(el.offsetWidth)
    measure()

    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis
    if (menuOpen) {
      lenis?.stop()
    } else {
      lenis?.start()
    }
    return () => {
      document.body.style.overflow = ""
      lenis?.start()
    }
  }, [menuOpen])

  // Close menu or ATS modal on ESC key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false)
        setAtsOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const handleMenuToggle = () => {
    setMenuOpen((v) => !v)
  }

  const handleMenuClose = () => {
    setMenuOpen(false)
  }

  const employer = siteConfig.audiences.find((a) => a.id === "employers")
  const candidate = siteConfig.audiences.find((a) => a.id === "candidates")

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "w-full transition-all duration-300 ease-out",
          "sticky top-0 sm:relative z-50 py-4 sm:py-5",
          isHome
            ? scrolled
              ? "border-b border-border/50 bg-card shadow-2xs dark:bg-slate-950/95 dark:border-slate-800"
              : "border-b border-border/50 bg-card shadow-none dark:bg-slate-950/95 dark:border-slate-800"
            : "border-b border-border/50 bg-card shadow-2xs dark:border-slate-800 dark:bg-slate-950",
          "px-4 sm:px-10 lg:px-16 xl:px-24",
          className
        )}
      >
        <nav
          className="relative flex w-full items-center justify-between gap-4"
          aria-label="Primary"
        >
          <div className="flex min-w-0 items-center gap-6 lg:gap-10">
            <Link
              href="/"
              className="group relative flex shrink-0 items-center gap-1.5 sm:gap-2.5 select-none focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2"
              aria-label={`${siteConfig.name} home`}
              tabIndex={0}
            >
              <Image
                src="/images/icon.png"
                alt={`${siteConfig.name} icon`}
                width={36}
                height={36}
                loading="eager"
                fetchPriority="high"
                priority
                className="h-5.5 sm:h-6 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <Image
                src="/images/wordmark-navy.png"
                alt={siteConfig.name}
                width={110}
                height={28}
                loading="eager"
                fetchPriority="high"
                priority
                className="h-4 sm:h-5.5 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            {isEmployersPage ? (
              <div
                className="hidden items-center gap-1 lg:flex"
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {EMPLOYER_NAV.map((item, index) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href === "/blog" && pathname?.startsWith("/blog/"))
                  const isExternal = "external" in item && item.external
                  return (
                    <div key={item.label} onMouseEnter={() => setHoveredIndex(index)}>
                      <Link
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={cn(
                          "relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40",
                          isActive
                            ? "text-blue-600 font-semibold dark:text-blue-400"
                            : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                        )}
                        tabIndex={0}
                      >
                        {hoveredIndex === index && (
                          <motion.span
                            layoutId="navbar-hover-bg"
                            className="absolute inset-0 -z-10 rounded-full bg-brand-500/8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1">
                        {item.label}
                        {"withArrow" in item && item.withArrow === true && (
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        )}
                      </span>
                      </Link>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div
                className="hidden items-center gap-1 lg:flex"
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {siteConfig.nav.map((item, index) => {
                  const external = "external" in item && item.external
                  const hasSubNav = "subNav" in item && item.subNav
                  const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
                  const linkClass = cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40",
                    isActive
                      ? "text-blue-600 font-semibold dark:text-blue-400"
                      : "text-muted-foreground hover:text-foreground"
                  )

                  const label = (
                    <>
                      {hoveredIndex === index && (
                        <motion.span
                          layoutId="navbar-hover-bg"
                          className="absolute inset-0 -z-10 rounded-full bg-brand-500/8"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1">
                        {item.label}
                        {"withArrow" in item && item.withArrow === true && (
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        )}
                      </span>
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-blue-600" />
                      )}
                    </>
                  )

                  if (external || isExternalHref(item.href)) {
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHoveredIndex(index)}
                        className={linkClass}
                        aria-label={`${item.label} — open in new tab`}
                        tabIndex={0}
                      >
                        {label}
                      </a>
                    )
                  }

                  if (item.href === "/ats-checker") {
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => setAtsOpen(true)}
                        onMouseEnter={() => setHoveredIndex(index)}
                        className={linkClass}
                        tabIndex={0}
                      >
                        {label}
                      </button>
                    )
                  }

                  const linkElement = (
                    <Link
                      href={item.href}
                      className={linkClass}
                      tabIndex={0}
                    >
                      {label}
                    </Link>
                  )

                  if (hasSubNav) {
                    return (
                      <div
                        key={item.href}
                        className="relative group"
                        onMouseEnter={() => setHoveredIndex(index)}
                      >
                        {linkElement}
                        <div className="absolute top-full left-0 pt-2 hidden group-hover:block z-50">
                          <div className="flex w-[500px] bg-card rounded-2xl shadow-xl border border-border/50 p-5 divide-x divide-border/40 relative">
                            <div className="flex-1 flex flex-col gap-3.5 pr-4">
                              {item.subNav.leftSections ? (
                                item.subNav.leftSections.map((sec: any, secIdx: number) => (
                                  <div key={secIdx} className="flex flex-col gap-1.5">
                                    <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                                      {sec.title}
                                    </h4>
                                    <div className="flex flex-col gap-1">
                                      {sec.items.map((subItem: any) => (
                                        <Link
                                          key={subItem.href}
                                          href={subItem.href}
                                          className="text-xs font-medium text-slate-600 hover:text-brand-600 hover:translate-x-0.5 transition-all flex items-center justify-between"
                                        >
                                          <span>{subItem.label}</span>
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                ))
                              ) : null}
                            </div>
                            <div className="flex-1 flex flex-col gap-2 pl-4">
                              <h4 className="text-sm font-bold text-slate-900 tracking-tight mb-1">
                                Browse Directories
                              </h4>
                              <div className="flex flex-col gap-1.5">
                                {item.subNav.right.map((subItem: any) => (
                                  <div key={subItem.href} className="relative group/rightItem">
                                    <Link
                                      href={subItem.href}
                                      className="flex items-center justify-between text-xs font-medium text-slate-600 hover:text-brand-600 hover:translate-x-0.5 transition-all"
                                    >
                                      <span>{subItem.label}</span>
                                      {subItem.hasArrow && (
                                        <ChevronRight className="h-3.5 w-3.5 opacity-50 group-hover/rightItem:opacity-100 group-hover/rightItem:translate-x-0.5 transition-all text-slate-400" />
                                      )}
                                    </Link>

                                    {subItem.flyoutItems && (
                                      <div className="absolute top-0 left-full pl-2 hidden group-hover/rightItem:block z-50">
                                        <div className="w-[230px] bg-card rounded-xl shadow-xl border border-border/50 p-3 flex flex-col gap-1.5">
                                          <h5 className="text-xs font-bold text-slate-900 tracking-tight mb-0.5">
                                            Popular {subItem.label.replace(/^Jobs By /, "")}
                                          </h5>
                                          {subItem.flyoutItems.map((flyItem: any) => (
                                            <Link
                                              key={flyItem.href}
                                              href={flyItem.href}
                                              className="text-xs font-medium text-slate-600 hover:text-brand-600 hover:translate-x-0.5 transition-all py-0.5"
                                            >
                                              {flyItem.label}
                                            </Link>
                                          ))}

                                          {subItem.viewAllText && (
                                            <div className="pt-2 mt-1 border-t border-slate-100 flex justify-center">
                                              <Link
                                                href={subItem.viewAllHref || subItem.href}
                                                className="inline-flex items-center justify-between w-full rounded-2xl border border-blue-200/80 dark:border-blue-800/50 bg-blue-50/80 hover:bg-blue-100/80 dark:bg-blue-950/40 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-300 font-semibold text-xs py-2 px-3.5 transition-all hover:scale-[1.01] active:scale-[0.99]"
                                              >
                                                <span>{subItem.viewAllText}</span>
                                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400 ml-1.5" />
                                              </Link>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  }

                  return (
                    <div key={item.href} onMouseEnter={() => setHoveredIndex(index)}>
                      {linkElement}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Spacer to reserve layout space for the fixed desktop action buttons */}
          <div
            className="hidden h-10 shrink-0 lg:block"
            style={{ width: actionsWidth || 300 }}
            aria-hidden="true"
          />

          {/* Spacer to reserve layout space for the fixed mobile hamburger button */}
          <div className="h-10 w-10 shrink-0 lg:hidden" aria-hidden="true" />
        </nav>
      </motion.header>

      {/* Desktop action buttons — Always fixed on screen */}
      <div
        ref={actionsRef}
        className={cn(
          "pointer-events-auto fixed top-3.5 right-6 z-[60] hidden items-center gap-2 rounded-full px-2 py-1.5 transition-all duration-300 ease-out sm:top-4 sm:right-10 lg:flex lg:right-16 xl:right-24",
          scrolled
            ? "border border-border/50 bg-card/95 shadow-[0_10px_36px_-18px_rgba(15,23,42,0.22)] backdrop-blur-md dark:bg-slate-900/95"
            : "border border-transparent bg-transparent shadow-none"
        )}
      >
        {isEmployersPage ? (
          <div className="flex items-center gap-2.5">
            <a
              href={`${siteConfig.links.employer}login`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-[44px] px-7 items-center justify-center border border-[#CBD5E1] bg-white text-[15px] font-medium text-[#0F172A] transition-all hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800",
                scrolled ? "rounded-[26px]" : "rounded-xl"
              )}
              aria-label="Login to Hirance Employer"
              tabIndex={0}
            >
              Login
            </a>
            <a
              href={`${siteConfig.links.employer}jobs/new`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-[44px] w-[137px] items-center justify-center bg-black text-[15px] font-semibold text-white transition-all hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-500/40 shadow-xs",
                scrolled ? "rounded-[26px]" : "rounded-xl"
              )}
              aria-label="Post Jobs on Hirance"
              tabIndex={0}
            >
              Post Jobs
            </a>
          </div>
        ) : (
          <>
            {candidate && (
              <a
                href={candidate.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex h-10 items-center justify-center bg-black px-5 text-sm font-semibold text-white transition-all hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-500/40",
                  scrolled ? "rounded-[26px]" : "rounded-xl"
                )}
                aria-label="Download the Hirance App on Google Play"
                tabIndex={0}
              >
                {candidate.cta}
              </a>
            )}
            <Link
              href="/employers"
              className="inline-flex h-10 items-center gap-1.5 px-3.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40"
              aria-label="For Employers – open the Hirance employer platform"
              tabIndex={0}
            >
              For Employers
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </Link>
          </>
        )}
      </div>

      {/* Mobile & Tablet hamburger button — Always fixed on screen */}
      <button
        type="button"
        onClick={handleMenuToggle}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        tabIndex={0}
        className={cn(
          "fixed top-4 right-4 z-[60] flex h-10 w-10 items-center justify-center rounded-full border text-foreground transition-all duration-300 ease-out sm:top-5 sm:right-10 lg:hidden",
          "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40",
          scrolled || menuOpen
            ? "border-border/50 bg-card/95 shadow-[0_10px_36px_-18px_rgba(15,23,42,0.22)] backdrop-blur-md dark:bg-slate-900/95"
            : isHome
              ? "border-transparent bg-transparent hover:bg-card/30 dark:hover:bg-slate-900/30"
              : "border-border/40 bg-card/90 hover:bg-muted dark:bg-slate-900/90"
        )}
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Menu Overlay & Drawer — Always accessible at any scroll depth */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleMenuClose}
              className="fixed inset-0 z-50 bg-slate-950/20 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              data-lenis-prevent
              className="fixed inset-x-4 top-16 z-[65] flex flex-col max-h-[calc(100dvh-5rem)] sm:max-h-[calc(100dvh-6.5rem)] overflow-hidden rounded-2xl border border-border/50 bg-card dark:bg-slate-900 p-4 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.3)] sm:inset-x-10 sm:top-20 lg:hidden"
            >
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {isEmployersPage ? (
                  <div className="flex flex-col gap-1 py-1">
                    <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      Employers Navigation
                    </p>
                    {EMPLOYER_NAV.map((item) => {
                      const isExternal = "external" in item && item.external
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          onClick={handleMenuClose}
                          className="rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:bg-muted transition-colors"
                        >
                          {item.label}
                        </Link>
                      )
                    })}
                  </div>
                ) : (
                  <>
                    <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      Choose your path
                    </p>

                    <div className="grid gap-2">
                      {siteConfig.audiences.map((audience) => {
                        const content = (
                          <>
                            <span className="flex flex-col gap-0.5">
                              <span className="text-sm sm:text-base font-semibold text-foreground">
                                {audience.label}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {audience.hint} · {audience.cta}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-muted-foreground"
                              aria-hidden="true"
                            />
                          </>
                        )

                        const itemClass =
                          "flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/40 px-4 py-3.5 transition-colors hover:border-brand-500/30 hover:bg-brand-50/60 dark:hover:bg-brand-950/30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40"

                        if (audience.external) {
                          return (
                            <a
                              key={audience.id}
                              href={audience.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={handleMenuClose}
                              className={itemClass}
                              aria-label={`${audience.label}: ${audience.hint}`}
                              tabIndex={0}
                            >
                              {content}
                            </a>
                          )
                        }

                        return (
                          <Link
                            key={audience.id}
                            href={audience.href}
                            onClick={handleMenuClose}
                            className={itemClass}
                            aria-label={`${audience.label}: ${audience.hint}`}
                            tabIndex={0}
                          >
                            {content}
                          </Link>
                        )
                      })}
                    </div>

                    <div className="mt-2 sm:mt-3 flex flex-col gap-0.5 sm:gap-1 border-t border-border/60 pt-1.5 sm:pt-3">
                      {siteConfig.nav.map((item) => {
                        if ("subNav" in item && item.subNav) {
                          return (
                            <div key={item.href} className="flex flex-col">
                              <button
                                type="button"
                                onClick={() => setMobileJobsOpen((v) => !v)}
                                className="flex items-center justify-between rounded-xl px-3.5 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                              >
                                <span>{item.label}</span>
                                <ChevronDown
                                  className={cn(
                                    "h-4 w-4 transition-transform duration-200",
                                    mobileJobsOpen && "rotate-180 text-brand-600"
                                  )}
                                />
                              </button>
                              {mobileJobsOpen && (
                                <div
                                  data-lenis-prevent
                                  className="pl-3 pb-2 flex flex-col gap-2 border-l-2 border-brand-500/20 ml-4 mt-1 max-h-[200px] sm:max-h-[220px] overflow-y-auto no-scrollbar touch-pan-y overscroll-contain pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                                >
                                  {item.subNav.leftSections ? (
                                    item.subNav.leftSections.map((sec: any, secIdx: number) => (
                                      <div key={secIdx} className="flex flex-col gap-1 pt-1">
                                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 px-3">
                                          {sec.title}
                                        </span>
                                        {sec.items.map((sub: any) => (
                                          <Link
                                            key={sub.href}
                                            href={sub.href}
                                            onClick={handleMenuClose}
                                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                                          >
                                            {sub.label}
                                          </Link>
                                        ))}
                                      </div>
                                    ))
                                  ) : null}
                                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100 pt-2 px-3">
                                    Browse Directories
                                  </span>
                                  {item.subNav.right.map((sub: any) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      onClick={handleMenuClose}
                                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between"
                                    >
                                      <span>{sub.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          )
                        }

                        if (item.href === "/ats-checker") {
                          return (
                            <button
                              key={item.href}
                              type="button"
                              onClick={() => {
                                handleMenuClose()
                                setAtsOpen(true)
                              }}
                              className="w-full rounded-xl px-3.5 sm:px-4 py-2 sm:py-3 text-left text-sm sm:text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40"
                              tabIndex={0}
                            >
                              {item.label}
                            </button>
                          )
                        }

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={handleMenuClose}
                            className="rounded-xl px-3.5 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/40"
                            tabIndex={0}
                          >
                            {item.label}
                          </Link>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>

              <div className="mt-2 sm:mt-3 shrink-0 border-t border-border/60 pt-2.5 sm:pt-3">
                {isEmployersPage ? (
                  <div className="flex flex-col gap-2">
                    <a
                      href={`${siteConfig.links.employer}jobs/new`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      Post Jobs
                    </a>
                    <a
                      href={`${siteConfig.links.employer}login`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-card dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 transition-colors"
                    >
                      Login
                    </a>
                    <Link
                      href="/employers/demo"
                      onClick={handleMenuClose}
                      className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-card dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 transition-colors"
                    >
                      Get Demo
                    </Link>
                  </div>
                ) : (
                  <GooglePlayButton className="w-full justify-center" />
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {atsOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-900/55 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Check your resume's ATS score"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAtsOpen(false)
          }}
        >
          <div
            data-lenis-prevent
            className="relative max-h-[90dvh] w-full max-w-[640px] overflow-y-auto overscroll-contain rounded-[20px] bg-white shadow-2xl"
          >
            <AtsCheckerContent embedded onClose={() => setAtsOpen(false)} />
          </div>
        </div>
      )}
    </>
  )
}
