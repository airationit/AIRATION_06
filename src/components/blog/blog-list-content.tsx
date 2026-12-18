"use client";

import { useCallback, useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Share2,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  FileText,
  Copy,
  Link2,
} from "lucide-react";
import { BlogCategory, BlogListItem, BlogTag } from "@/types/blogs";
import { useBlogsStore } from "@/store/blogs-store";
import { formatBlogReadTime } from "@/lib/api/blogs";
import { Footer } from "@/components/shared";
import { BlogHiringCta } from "./blog-hiring-cta";

const blogBadgeStyles = [
  "bg-orange-50 text-orange-700",
  "bg-blue-50 text-blue-700",
  "bg-fuchsia-50 text-fuchsia-700",
];

interface BlogListContentProps {
  initialBlogs: BlogListItem[];
  totalCount: number;
  initialCategories: BlogCategory[];
  initialTags: BlogTag[];
  currentPage: number;
  totalPages: number;
  initialCategory?: string;
  initialSearch?: string;
  initialTag?: string;
  initialLoadSucceeded: boolean;
  initialLoadError?: string;
}

function updateBlogUrl(category: string, search: string, page: number, tag = "") {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  if (url.pathname.startsWith("/blog/category/")) url.pathname = "/blog";

  if (category && category !== "all") url.searchParams.set("category", category);
  else url.searchParams.delete("category");

  if (search) url.searchParams.set("search", search);
  else url.searchParams.delete("search");

  if (tag) url.searchParams.set("tag", tag);
  else url.searchParams.delete("tag");

  if (page > 1) url.searchParams.set("page", String(page));
  else url.searchParams.delete("page");

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl !== currentUrl) window.history.pushState(null, "", nextUrl);
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

// Fallback high-fidelity articles matching the design screenshot
const FALLBACK_ARTICLES: BlogListItem[] = [
  {
    id: "fb-1",
    slug: "ats-rejection-truth-ai-resume-screening",
    title: "The ATS Rejection Truth: How AI Matching is Changing Resumes in 2026",
    excerpt:
      "Your resume may be strong, but if an applicant tracking system cannot properly read or match it, a recruiter may never see it. Learn how ATS parsing and AI matching work in 2026.",
    category: {
      id: "ai-future",
      name: "AI & FUTURE OF HIRING",
      slug: "ai-future-of-hiring",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/374d81e3-2c27-4373-b185-b6ccd5240da6.webp",
      alt: "ATS AI Resume Screening",
    },
    published_at: "2026-09-30T14:57:00Z",
    read_time: "9",
    featured: true,
    views_count: 1420,
    tags: ["ATS", "AI Resume", "Hiring"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
  {
    id: "fb-2",
    slug: "2026-return-to-office-hybrid-work-india",
    title: "The 2026 Return-to-Office Debate: Why Hybrid Work Still Matters for...",
    excerpt:
      "India's workplace is changing again. As companies strengthen their return-to-office policies, hybrid work models are evolving, and employees are looking for flexibility. Here's what to expect in 2026.",
    category: {
      id: "future-work",
      name: "FUTURE OF WORK & HIRING TRENDS",
      slug: "future-of-work-hiring-trends",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/41a115c4-134f-4a7f-a1c2-654a3f3e3763.webp",
      alt: "Return to Office Debate",
    },
    published_at: "2026-09-30T10:30:00Z",
    read_time: "8",
    featured: false,
    views_count: 980,
    tags: ["Hybrid Work", "RTO", "Work Culture"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
  {
    id: "fb-3",
    slug: "salesforce-cloud-architect-salaries-india",
    title: "The Hidden Goldmine: Salesforce and Cloud Architect Salaries in India...",
    excerpt:
      "Salesforce and cloud architecture are becoming important career paths for technology professionals in India. Explore salary ranges, in-demand skills, and growth opportunities.",
    category: {
      id: "salesforce-cloud",
      name: "SALESFORCE & CLOUD CAREERS",
      slug: "salesforce-cloud-careers",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/149ea062-78dc-44e6-b285-c7fee5d99476.webp",
      alt: "Salesforce Cloud Architect Salaries",
    },
    published_at: "2026-09-28T12:00:00Z",
    read_time: "6",
    featured: false,
    views_count: 1120,
    tags: ["Salesforce", "Cloud Architect", "Salary Trends"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
  {
    id: "fb-4",
    slug: "salesforce-cloud-architect-careers-india",
    title: "The Hidden Goldmine: Salesforce and Cloud Architect Careers in India",
    excerpt:
      "Salesforce and cloud architecture are becoming important career paths for technology professionals in India. Explore salary ranges, in-demand skills, and growth opportunities.",
    category: {
      id: "cloud-enterprise",
      name: "CLOUD & ENTERPRISE CAREERS",
      slug: "cloud-enterprise-careers",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/a2d6079d-9dde-466a-ad73-b663d584149a.webp",
      alt: "Cloud Architect Careers",
    },
    published_at: "2026-09-28T09:15:00Z",
    read_time: "6",
    featured: false,
    views_count: 890,
    tags: ["Cloud", "Enterprise", "Career Growth"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
  {
    id: "fb-5",
    slug: "how-to-prepare-for-job-interview-2026",
    title: "How to Prepare for a Job Interview in 2026: Complete Guide for Freshers...",
    excerpt:
      "Preparing for a job interview is about more than memorizing answers. Learn how to research, showcase your skills, and make a lasting impression.",
    category: {
      id: "interview-prep",
      name: "INTERVIEW PREPARATION",
      slug: "interview-preparation",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/d04d161e-23e5-4cc6-b4a7-25bb77f9b560.webp",
      alt: "Job Interview Guide",
    },
    published_at: "2026-09-28T08:00:00Z",
    read_time: "5",
    featured: false,
    views_count: 1340,
    tags: ["Interview", "Freshers", "Hiring Tips"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
  {
    id: "fb-6",
    slug: "ai-jobs-in-india-2026-top-career-opportunities",
    title: "AI Jobs in India 2026: Top Career Opportunities, Skills & How Freshers...",
    excerpt:
      "AI is transforming India's job market in 2026. Discover the fastest-growing AI career opportunities, required skills, and how freshers can get started.",
    category: {
      id: "career-adv",
      name: "CAREER ADVICE",
      slug: "career-advice",
    },
    cover_image: {
      url: "https://cdn.hirance.com/blogs/covers/926e13b4-a52f-40b2-a292-6b929ab9c13e.webp",
      alt: "AI Jobs in India 2026",
    },
    published_at: "2026-09-28T07:30:00Z",
    read_time: "6",
    featured: false,
    views_count: 2100,
    tags: ["AI Jobs", "Freshers", "Tech Careers"],
    author: {
      id: "a-1",
      name: "Neelam S.",
      role: "Backend Engineer",
      avatar: "https://cdn.hirance.com/blogs/authors/18a9aa5d-3023-4b88-9bd1-135c9388e5b0.webp",
    },
  },
];

// Helper to generate dynamic pagination with ellipsis windowing
function getPageNumbers(currentPage: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [];
  pages.push(1);

  if (currentPage <= 4) {
    for (let p = 2; p <= 5; p++) {
      pages.push(p);
    }
    pages.push("...");
    pages.push(totalPages);
  } else if (currentPage >= totalPages - 3) {
    pages.push("...");
    for (let p = totalPages - 4; p <= totalPages; p++) {
      pages.push(p);
    }
  } else {
    pages.push("...");
    pages.push(currentPage - 1);
    pages.push(currentPage);
    pages.push(currentPage + 1);
    pages.push("...");
    pages.push(totalPages);
  }

  return pages;
}

export function BlogListContent({
  initialBlogs,
  totalCount,
  initialCategories,
  initialTags,
  currentPage: serverPage,
  totalPages: serverTotalPages,
  initialCategory,
  initialSearch,
  initialTag,
  initialLoadSucceeded,
  initialLoadError,
}: BlogListContentProps) {
  const topicListRef = useRef<HTMLDivElement>(null);

  const {
    blogs,
    categories,
    totalBlogs,
    currentPage,
    totalPages,
    isLoading,
    hasLoaded,
    hydrationKey,
    error,
    filters,
    hydrate,
    setSearch,
    setPage,
    applyFilters,
    resetFilters,
    loadBlogs,
  } = useBlogsStore();

  const [searchDraft, setSearchDraft] = useState({
    routeSearch: initialSearch || "",
    value: initialSearch || "",
  });
  const routeSearch = initialSearch || "";
  const searchInput = searchDraft.routeSearch === routeSearch ? searchDraft.value : routeSearch;
  const setSearchInput = useCallback((value: string) => setSearchDraft({ routeSearch, value }), [routeSearch]);
  const initialDataKey = `${serverPage}|${initialCategory || ""}|${routeSearch}|${initialTag || ""}|${totalCount}|${initialBlogs.map((blog) => blog.id).join(",")}`;
  const [shareTarget, setShareTarget] = useState<{
    title: string;
    url: string;
    slug?: string;
    category?: string;
    image?: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Close share modal on Escape key
  useEffect(() => {
    if (!shareTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShareTarget(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shareTarget]);

  // Hydrate the client store with the exact filters and results used for SSR.
  useEffect(() => {
    const hasInitialBlogs = Boolean(initialBlogs && initialBlogs.length > 0);
    const dataToHydrate = hasInitialBlogs
      ? initialBlogs
      : initialLoadSucceeded
        ? []
        : FALLBACK_ARTICLES;
    const countToHydrate = totalCount || (hasInitialBlogs ? initialBlogs.length : initialLoadSucceeded ? 0 : FALLBACK_ARTICLES.length);
    const pagesToHydrate = serverTotalPages > 0 ? serverTotalPages : Math.max(1, Math.ceil(countToHydrate / 10));

    hydrate(
      dataToHydrate,
      countToHydrate,
      initialCategories,
      initialTags,
      serverPage || 1,
      pagesToHydrate,
      null,
      { category: initialCategory || "all", search: initialSearch || "", tag: initialTag || "" },
      initialLoadSucceeded,
      initialLoadError || null,
      initialDataKey
    );
  }, [initialBlogs, totalCount, initialCategories, initialTags, serverPage, serverTotalPages, initialCategory, initialSearch, initialTag, initialLoadSucceeded, initialLoadError, initialDataKey, hydrate]);

  const commitSearch = useCallback((value: string) => {
    const nextSearch = value.trim();
    setSearchInput(nextSearch);
    if (nextSearch === filters.search && currentPage === 1) return;

    setSearch(nextSearch);
    updateBlogUrl(filters.category, nextSearch, 1, filters.tag);
  }, [currentPage, filters.category, filters.search, filters.tag, setSearch, setSearchInput]);

  const handleCategoryChange = useCallback((category: string) => {
    const nextCategory = filters.category === category ? "all" : category;
    applyFilters({ category: nextCategory, tag: "" }, 1);
    updateBlogUrl(nextCategory, filters.search, 1);
  }, [applyFilters, filters.category, filters.search]);

  useEffect(() => {
    const nextSearch = searchInput.trim();
    if (nextSearch === filters.search) return;

    const timer = setTimeout(() => {
      commitSearch(searchInput);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, filters.search, commitSearch]);

  useEffect(() => {
    const restoreFilters = () => {
      const url = new URL(window.location.href);
      const pathCategory = url.pathname.match(/^\/blog\/category\/([^/]+)/)?.[1];
      const category = url.searchParams.get("category") || (pathCategory ? decodeURIComponent(pathCategory) : "all");
      const search = url.searchParams.get("search") || "";
      const parsedPage = Number(url.searchParams.get("page") || 1);
      const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

      setSearchInput(search);
      applyFilters({ category, search, tag: url.searchParams.get("tag") || "" }, page);
    };

    window.addEventListener("popstate", restoreFilters);
    return () => window.removeEventListener("popstate", restoreFilters);
  }, [applyFilters, setSearchInput]);

  // Open rich share modal
  const openShare = (
    e: React.MouseEvent,
    target: { title: string; slug?: string; category?: string; image?: string; url?: string }
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : "https://hirance.com";
    const url = target.url || `${origin}/blog/${target.slug || ""}`;
    setCopiedLink(false);
    setShareTarget({
      title: target.title,
      url,
      slug: target.slug,
      category: target.category,
      image: target.image,
    });
  };

  // Filter display posts (use store blogs or initial SSR blogs, fallback if empty)
  const hasAppliedFilter = filters.category !== "all" || Boolean(filters.search) || Boolean(filters.tag);
  const displayPosts = useMemo(() => {
    if (hydrationKey !== initialDataKey) {
      return initialLoadSucceeded ? initialBlogs : FALLBACK_ARTICLES;
    }
    if (hasLoaded) return blogs;

    const isCategoryMatch = (postCatSlug: string, postCatName: string, targetCat: string) => {
      if (targetCat === "all") return true;
      const target = targetCat.toLowerCase();
      const pSlug = (postCatSlug || "").toLowerCase();
      const pName = (postCatName || "").toLowerCase();
      if (pSlug === target || pName === target) return true;
      if (pSlug.includes(target) || target.includes(pSlug)) return true;
      if (pName.includes(target) || target.includes(pName)) return true;
      // Match words (e.g., 'interview' in 'interview-advice' matches 'interview-prep')
      const targetWords = target.split(/[-_\s]+/).filter((w) => w.length > 3);
      if (targetWords.some((w) => pSlug.includes(w) || pName.includes(w))) return true;
      return false;
    };

    // If store has blogs
    if (blogs && blogs.length > 0) {
      if (!hasAppliedFilter) return blogs;
      const filtered = blogs.filter((post) => {
        const matchCat = isCategoryMatch(post.category?.slug || "", post.category?.name || "", filters.category);
        const matchSearch =
          !filters.search ||
          post.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          post.excerpt?.toLowerCase().includes(filters.search.toLowerCase());
        return matchCat && matchSearch;
      });
      if (filtered.length > 0) return filtered;
    }

    // Gracefully fallback to initial SSR blogs or fallback articles
    const source = blogs.length > 0 ? blogs : initialLoadSucceeded ? initialBlogs : FALLBACK_ARTICLES;
    if (!hasAppliedFilter) return source;

    return source.filter((post) => {
      const matchCat = isCategoryMatch(post.category?.slug || "", post.category?.name || "", filters.category);
      const matchSearch =
        !filters.search ||
        `${post.title} ${post.excerpt || ""} ${post.category?.name || ""} ${(post.tags || []).join(" ")} ${post.author?.name || ""}`.toLowerCase().includes(filters.search.toLowerCase());
      const matchTag = !filters.tag || (post.tags || []).some((tag) => tag.toLowerCase() === filters.tag.toLowerCase());
      return matchCat && matchSearch && matchTag;
    });
  }, [blogs, hasLoaded, hasAppliedFilter, hydrationKey, initialDataKey, initialBlogs, initialLoadSucceeded, filters.category, filters.search, filters.tag]);

  // Calculate truthful total articles and total pages (supports SSR & client store)
  const effectiveTotalBlogs = hasLoaded
    ? totalBlogs
    : hasAppliedFilter
      ? displayPosts.length
      : totalCount || displayPosts.length;

  const effectiveTotalPages = hasLoaded
    ? Math.max(1, totalPages)
    : Math.max(1, Math.ceil(effectiveTotalBlogs / 10));

  const pageNumbers = useMemo(() => {
    return getPageNumbers(currentPage, effectiveTotalPages);
  }, [currentPage, effectiveTotalPages]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > effectiveTotalPages || newPage === currentPage || isLoading) return;
    setPage(newPage);
    updateBlogUrl(filters.category, filters.search, newPage, filters.tag);
    if (typeof window !== "undefined") {
      const feedElement = document.getElementById("blog-feed");
      if (feedElement) {
        feedElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Dynamically derive backend categories from store / initialCategories
  const allBackendCategories = useMemo(() => {
    const list = (categories && categories.length > 0) ? categories : (initialCategories || []);
    // Ensure "All" is at the start
    const allItem = list.find((c) => c.slug === "all") || {
      id: null,
      name: "All",
      slug: "all",
      img: "",
      post_count: totalBlogs || displayPosts.length,
    };
    const rest = list.filter((c) => c.slug !== "all");
    const topicOrder = ["hiring & recruitment", "resume & interview", "career growth", "tech & jobs", "industry trends"];
    const priority = (category: BlogCategory) => {
      const label = `${category.name} ${category.slug}`.toLowerCase();
      const index = topicOrder.findIndex((topic) => label.includes(topic));
      return index < 0 ? topicOrder.length : index;
    };
    rest.sort((a, b) => priority(a) - priority(b) || (b.post_count || 0) - (a.post_count || 0));
    return [allItem, ...rest];
  }, [categories, initialCategories, totalBlogs, displayPosts.length]);
  return (
    <main className="min-h-dvh overflow-x-clip bg-[#f8f9fa] font-montserrat text-slate-900">
      <header className="px-4 pb-7 pt-10 sm:px-6 sm:pb-7 sm:pt-[5.125rem]">
        <div className="mx-auto flex max-w-[80rem] flex-col items-center text-center">
          <h1 className="text-balance font-montserrat text-[1.875rem] font-semibold leading-tight tracking-[-0.0375rem] sm:text-[2.5rem] sm:leading-[2.875rem] sm:tracking-[-0.05rem]">Jobs, News & Career Advice</h1>
          <form onSubmit={(event) => { event.preventDefault(); commitSearch(searchInput); }} className="mt-4 w-full max-w-[35rem] pt-2" role="search" aria-label="Search blog articles">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-[0.4375rem] shadow-[0_0.125rem_0.3125rem_rgba(15,23,42,0.04)] focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/15">
              <Search className="ml-3 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search articles, topics, or guides..." aria-label="Search articles, topics, or guides" className="min-w-0 flex-1 bg-transparent px-1 py-2 text-[0.8125rem] outline-none placeholder:text-slate-500" />
              {searchInput && <button type="button" onClick={() => commitSearch("")} className="rounded-full p-1 text-slate-400 hover:text-slate-700" aria-label="Clear search"><X className="h-4 w-4" /></button>}
              <button type="submit" className="shrink-0 rounded-full bg-[#15803d] px-6 py-2.5 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700">Search</button>
            </div>
          </form>
        </div>
      </header>

      <section aria-label="Browse topics" className="mx-auto w-full max-w-[83rem] px-4 sm:px-6">
        <div className="relative">
          <div ref={topicListRef} className="flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {allBackendCategories.filter((item) => item.slug !== "all").map((category) => {
              const active = filters.category === category.slug.toLowerCase();
              return <button key={category.slug} type="button" onClick={() => handleCategoryChange(category.slug)} aria-pressed={active} className={active ? "w-[min(78%,15rem)] shrink-0 snap-start overflow-hidden rounded-xl border border-emerald-700 bg-white p-[0.4375rem] text-left shadow-2xs" : "w-[min(78%,15rem)] shrink-0 snap-start overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-[0.4375rem] text-left shadow-2xs transition-shadow hover:shadow-md"}>
                <div className="relative aspect-[227/88] overflow-hidden rounded bg-slate-100">{category.img && <Image src={category.img} alt="" fill sizes="(max-width: 20rem) 78vw, 14rem" className="object-cover object-top" />}</div>
                <span className="block wrap-break-word px-2 pt-2.5 text-[0.8125rem] font-semibold leading-snug text-gray-900">{category.name}</span>
                <span className="block px-2 pb-2 pt-1 text-xs leading-normal text-gray-500">{category.post_count ?? 0} articles</span>
              </button>;
            })}
          </div>
          {allBackendCategories.filter((item) => item.slug !== "all").length > 5 && <button type="button" onClick={() => topicListRef.current?.scrollBy({ left: topicListRef.current?.clientWidth ?? 0, behavior: "smooth" })} className="absolute right-0 2xl:-right-10 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:flex" aria-label="Show more topics"><ChevronRight className="h-4 w-4" /></button>}
        </div>
      </section>

      <section id="blog-feed" className="mx-auto w-full max-w-[83rem] px-4 pb-10 pt-12 sm:px-6">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="font-montserrat text-[1.5rem] font-semibold leading-tight tracking-[-0.025rem] sm:text-[2rem] sm:leading-[2.875rem] sm:tracking-[-0.04rem]">Recent Blogs</h2>
        </div>
        {error ? <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-rose-200 bg-white px-5 text-center" role="alert"><p className="font-semibold text-slate-900">Articles couldn&apos;t be loaded</p><p className="mt-1 max-w-lg text-sm text-slate-500">{error}</p><button type="button" onClick={() => { void loadBlogs(); }} className="mt-4 rounded-full bg-[#15803d] px-4 py-2 text-sm font-semibold text-white">Try again</button></div>
          : isLoading ? <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-slate-500" role="status"><Loader2 className="h-5 w-5 animate-spin text-emerald-700" />Loading articles...</div>
            : displayPosts.length === 0 ? <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white text-center"><p className="font-semibold">No articles found</p><p className="mt-1 text-sm text-slate-500">Try another search or browse all topics.</p><button type="button" onClick={() => { setSearchInput(""); resetFilters(); updateBlogUrl("all", "", 1); }} className="mt-4 rounded-full bg-[#15803d] px-4 py-2 text-sm font-semibold text-white">Reset filters</button></div>
              : <>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,1.27fr)_minmax(0,1fr)] lg:gap-6">
                  {displayPosts[0] && <article className="relative overflow-hidden rounded-2xl border border-[#ededed] bg-white shadow-2xs transition-shadow hover:shadow-md"><Link href={"/blog/" + displayPosts[0].slug} className="group flex h-full flex-col p-4 sm:p-5 lg:p-6">
                    <div className="aspect-[16/7] w-full shrink-0 overflow-hidden rounded-sm bg-slate-100 lg:aspect-[3.38/1]">{displayPosts[0].cover_image?.url && <img src={displayPosts[0].cover_image.url} alt={displayPosts[0].cover_image.alt || displayPosts[0].title} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />}</div>
                    <div className="pt-4"><p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[#4c4c4c]">{displayPosts[0].category?.name || "Hiring & Recruitment"}</p><h3 className="mt-1.5 line-clamp-2 text-sm sm:text-lg font-semibold leading-snug transition-colors group-hover:text-[#15803d] sm:text-xl">{displayPosts[0].title}</h3><p className="mt-5 pr-10 text-[0.8125rem] text-slate-500">{formatDate(displayPosts[0].published_at)} · {formatBlogReadTime(displayPosts[0].read_time)}</p></div>
                  </Link><button type="button" onClick={(event) => openShare(event, { title: displayPosts[0].title, slug: displayPosts[0].slug, category: displayPosts[0].category?.name, image: displayPosts[0].cover_image?.url })} aria-label={"Share " + displayPosts[0].title} className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"><Share2 className="h-4 w-4" /></button></article>}
                  <div className="flex flex-col justify-between divide-y divide-slate-100 rounded-2xl border border-[#ededed] bg-white px-4 py-2 shadow-2xs sm:px-6 lg:py-3">
                    {displayPosts.slice(1, 4).map((post) => <article key={post.id} className="py-2"><Link href={"/blog/" + post.slug} className="group flex min-h-[4.25rem] items-center gap-3 sm:gap-4">
                      <div className="aspect-[104/68] w-[clamp(4rem,24%,6.5rem)] shrink-0 overflow-hidden rounded-md bg-slate-100">{post.cover_image?.url && <img src={post.cover_image.url} alt={post.cover_image.alt || post.title} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />}</div>
                      <div className="min-w-0"><p className="text-[0.625rem] font-semibold uppercase tracking-wider text-[#4c4c4c]">{post.category?.name || "Career insights"}</p><h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-[#15803d]">{post.title}</h3><p className="mt-1 text-xs text-slate-500">{formatDate(post.published_at)} · {formatBlogReadTime(post.read_time)}</p></div>
                    </Link></article>)}
                  </div>
                </div>

                <div className="mt-10 grid auto-rows-fr gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {displayPosts.slice(4, 10).map((post, index) => <article key={post.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#ededed] bg-white shadow-2xs transition-shadow hover:shadow-md">
                    <Link href={"/blog/" + post.slug} className="flex min-h-0 flex-1 flex-col">
                      <div className="aspect-[2.22/1] w-full shrink-0 overflow-hidden bg-slate-100">{post.cover_image?.url && <img src={post.cover_image.url} alt={post.cover_image.alt || post.title} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" loading="lazy" />}</div>
                      <div className="flex-1 p-5 sm:px-6 sm:pb-4 sm:pt-6">
                        <p className={`inline-flex items-center rounded-md px-2.5 py-1 text-[0.6875rem] font-semibold ${blogBadgeStyles[index % blogBadgeStyles.length]}`}>{post.category?.name || "Career advice"}</p>
                        <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-[#15803d]">{post.title}</h3>
                        <p className="mt-2.5 line-clamp-4 text-[0.8125rem] leading-relaxed text-slate-600">{post.excerpt}</p>
                      </div>
                    </Link>
                    <div className="flex shrink-0 items-center justify-between border-t border-slate-100 px-5 py-4 sm:px-6">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {post.author?.avatar ? <img src={post.author.avatar} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover object-top" loading="lazy" /> : <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600" aria-hidden="true">{post.author?.name?.charAt(0) || "H"}</span>}
                        <span className="min-w-0"><span className="block truncate text-[0.625rem] font-semibold text-slate-800">{post.author?.name || "Hirance Editorial"}</span><span className="mt-0.5 block text-[0.5625rem] text-slate-500">{formatDate(post.published_at)} · {formatBlogReadTime(post.read_time)}</span></span>
                      </div>
                      <button type="button" onClick={(event) => openShare(event, { title: post.title, slug: post.slug, category: post.category?.name, image: post.cover_image?.url })} aria-label={"Share " + post.title} className="ml-2 shrink-0 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"><Share2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </article>)}
                </div>

                <nav aria-label="Blog pagination" className="mt-8 flex min-h-10 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.625rem] text-slate-600">Page <strong>{currentPage}</strong> of <strong>{effectiveTotalPages}</strong> ({effectiveTotalBlogs} articles)</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button type="button" disabled={currentPage <= 1 || isLoading} onClick={() => handlePageChange(currentPage - 1)} className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-[0.625rem] disabled:opacity-40" aria-label="Previous page"><ChevronLeft className="h-3 w-3" />Prev</button>
                    {pageNumbers.map((number, index) => number === "..." ? <span key={"ellipsis-" + index} className="px-1 text-[0.625rem] text-slate-400">…</span> : <button key={number} type="button" disabled={isLoading} onClick={() => handlePageChange(number)} aria-current={number === currentPage ? "page" : undefined} aria-label={"Page " + number} className={number === currentPage ? "grid h-7 w-7 place-items-center rounded-md bg-slate-900 text-[0.625rem] text-white" : "grid h-7 w-7 place-items-center rounded-md border border-slate-200 bg-white text-[0.625rem]"}>{number}</button>)}
                    <button type="button" disabled={currentPage >= effectiveTotalPages || isLoading} onClick={() => handlePageChange(currentPage + 1)} className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-[0.625rem] disabled:opacity-40" aria-label="Next page">Next<ChevronRight className="h-3 w-3" /></button>
                  </div>
                </nav>
              </>}
      </section>
      <BlogHiringCta className="pb-12 pt-0" />
      {/* ========================================================
          SHARE MODAL (Sleek, Modern & Humanized)
          ======================================================== */}
      <AnimatePresence>
        {shareTarget && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setShareTarget(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[26.25rem] overflow-hidden rounded-[1.75rem] border border-slate-200/90 dark:border-border/80 bg-card dark:bg-card p-6 shadow-[0_1.5rem_3.125rem_-0.75rem_rgba(0,0,0,0.18)] dark:shadow-[0_1.5rem_3.125rem_-0.75rem_rgba(0,0,0,0.6)]"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 shadow-2xs">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 id="share-modal-title" className="text-[1.0625rem] font-bold text-slate-900 dark:text-white leading-tight">
                      Share Article
                    </h3>
                    <p className="text-[0.75rem] text-slate-500 dark:text-slate-400 mt-0.5">
                      Share this insight with your network
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShareTarget(null)}
                  className="rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-muted/50 transition-colors cursor-pointer shrink-0"
                  aria-label="Close dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Article Preview Card */}
              <div className="my-5 flex items-center gap-3.5 rounded-2xl border border-slate-200/70 dark:border-border/60 bg-slate-50/70 dark:bg-muted/20 p-3">
                {shareTarget.image ? (
                  <img
                    src={shareTarget.image}
                    alt={shareTarget.title}
                    className="h-12 w-12 rounded-xl object-cover object-top shrink-0 border border-slate-200/80 dark:border-border/50"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 dark:bg-blue-950/50 text-blue-600 shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  {shareTarget.category && (
                    <span className="text-[0.625rem] font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase block truncate">
                      {shareTarget.category}
                    </span>
                  )}
                  <h4 className="text-[0.8125rem] font-semibold text-slate-900 dark:text-white line-clamp-2 leading-snug mt-0.5">
                    {shareTarget.title}
                  </h4>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="space-y-2">
                <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Share to
                </span>
                <div className="grid grid-cols-4 gap-2.5 pt-0.5">
                  {/* WhatsApp */}
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareTarget.title)}%20${encodeURIComponent(shareTarget.url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-1.5 rounded-2xl border border-slate-100 dark:border-border/40 p-2.5 hover:border-emerald-200 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-all cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-xs group-hover:scale-105 transition-transform">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    </div>
                    <span className="text-[0.6875rem] font-semibold text-slate-700 dark:text-slate-300">WhatsApp</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareTarget.url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-1.5 rounded-2xl border border-slate-100 dark:border-border/40 p-2.5 hover:border-blue-200 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-all cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A66C2] text-white shadow-xs group-hover:scale-105 transition-transform">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                    </div>
                    <span className="text-[0.6875rem] font-semibold text-slate-700 dark:text-slate-300">LinkedIn</span>
                  </a>

                  {/* X (Twitter) */}
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareTarget.url)}&text=${encodeURIComponent(shareTarget.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-1.5 rounded-2xl border border-slate-100 dark:border-border/40 p-2.5 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-muted/40 transition-all cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black dark:bg-card text-white dark:text-black shadow-xs group-hover:scale-105 transition-transform">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </div>
                    <span className="text-[0.6875rem] font-semibold text-slate-700 dark:text-slate-300">X</span>
                  </a>

                  {/* Facebook */}
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareTarget.url)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-1.5 rounded-2xl border border-slate-100 dark:border-border/40 p-2.5 hover:border-blue-200 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-all cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-xs group-hover:scale-105 transition-transform">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                    </div>
                    <span className="text-[0.6875rem] font-semibold text-slate-700 dark:text-slate-300">Facebook</span>
                  </a>
                </div>
              </div>

              {/* Copy Link Container */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-border/60">
                <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
                  Copy Link
                </span>
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200/90 dark:border-border bg-slate-50 dark:bg-muted/30 p-1.5 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-950 transition-all">
                  <Link2 className="h-4 w-4 text-slate-400 shrink-0 ml-2.5" />
                  <input
                    type="text"
                    readOnly
                    value={shareTarget.url}
                    className="w-full bg-transparent px-2 text-xs text-slate-700 dark:text-slate-300 outline-none truncate font-medium select-all"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(shareTarget.url);
                        setCopiedLink(true);
                        setTimeout(() => setCopiedLink(false), 2200);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all shrink-0 cursor-pointer ${copiedLink
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-xs active:scale-95"
                      }`}
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          4. FOOTER (Shared Hirance Global Footer)
          ======================================================== */}
      <Footer />
    </main>
  );
}
