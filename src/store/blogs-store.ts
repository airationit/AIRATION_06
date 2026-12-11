"use client";

import { create } from "zustand";
import {
  BlogCategory,
  BlogListItem,
  BlogSearchParams,
  BlogTag,
} from "@/types/blogs";
import {
  fetchBlogs as apiFetchBlogs,
  fetchBlogCategories as apiFetchCategories,
  fetchBlogTags as apiFetchTags,
} from "@/lib/api/blogs";

interface BlogFilterState {
  category: string;
  tag: string;
  search: string;
  ordering: string;
  featured?: boolean;
}

interface BlogsStoreState {
  // Data
  blogs: BlogListItem[];
  featuredBlog: BlogListItem | null;
  categories: BlogCategory[];
  tags: BlogTag[];
  totalBlogs: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  isLoading: boolean;
  hasLoaded: boolean;
  hydrationKey: string | null;
  error: string | null;

  // Filters
  filters: BlogFilterState;

  // Actions
  hydrate: (
    initialBlogs: BlogListItem[],
    totalCount: number,
    categories?: BlogCategory[],
    tags?: BlogTag[],
    page?: number,
    totalPages?: number,
    featuredBlog?: BlogListItem | null,
    filters?: Partial<BlogFilterState>,
    hasLoaded?: boolean,
    error?: string | null,
    hydrationKey?: string
  ) => void;
  applyFilters: (filters: Partial<BlogFilterState>, page?: number) => void;
  setCategory: (category: string) => void;
  setTag: (tag: string) => void;
  setSearch: (search: string) => void;
  setOrdering: (ordering: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
  loadBlogs: () => Promise<void>;
  loadCategoriesAndTags: () => Promise<void>;
}

const initialFilters: BlogFilterState = {
  category: "all",
  tag: "",
  search: "",
  ordering: "-published_at",
  featured: undefined,
};

let blogRequestId = 0;

export const useBlogsStore = create<BlogsStoreState>((set, get) => ({
  blogs: [],
  featuredBlog: null,
  categories: [],
  tags: [],
  totalBlogs: 0,
  currentPage: 1,
  totalPages: 1,
  pageSize: 10,
  isLoading: false,
  hasLoaded: false,
  hydrationKey: null,
  error: null,
  filters: initialFilters,

  hydrate: (
    initialBlogs,
    totalCount,
    categories = [],
    tags = [],
    page = 1,
    totalPages = 1,
    featuredBlog = null,
    filters = {},
    hasLoaded = true,
    error = null,
    hydrationKey = ""
  ) => {
    blogRequestId += 1;
    // Determine featured blog if not provided
    const featured =
      featuredBlog ||
      initialBlogs.find((b) => b.featured) ||
      initialBlogs[0] ||
      null;

    set({
      blogs: initialBlogs,
      totalBlogs: totalCount,
      categories: categories.length > 0 ? categories : get().categories,
      tags: tags.length > 0 ? tags : get().tags,
      currentPage: page,
      totalPages: totalPages > 0 ? totalPages : Math.ceil(totalCount / get().pageSize) || 1,
      featuredBlog: featured,
      filters: {
        ...initialFilters,
        ...filters,
        category: filters.category?.trim().toLowerCase() || "all",
        search: filters.search?.trim() || "",
        tag: filters.tag?.trim() || "",
      },
      isLoading: false,
      hasLoaded,
      hydrationKey,
      error,
    });
  },

  applyFilters: (nextFilters, page = 1) => {
    const current = get();
    const filters = {
      ...current.filters,
      ...nextFilters,
      category: nextFilters.category?.trim().toLowerCase() ?? current.filters.category,
      search: nextFilters.search?.trim() ?? current.filters.search,
      tag: nextFilters.tag?.trim() ?? current.filters.tag,
    };
    const nextPage = Math.max(1, Math.floor(page));
    const hasChanged =
      filters.category !== current.filters.category ||
      filters.search !== current.filters.search ||
      filters.tag !== current.filters.tag ||
      filters.ordering !== current.filters.ordering ||
      filters.featured !== current.filters.featured ||
      nextPage !== current.currentPage;

    if (!hasChanged) return;

    set({ filters, currentPage: nextPage });
    void get().loadBlogs();
  },

  setCategory: (category: string) => {
    const selectedCategory = category.trim().toLowerCase();
    const current = get().filters.category;
    get().applyFilters({
      category: selectedCategory === current ? "all" : selectedCategory,
      tag: "",
    }, 1);
  },

  setTag: (tag: string) => {
    const selectedTag = tag.trim();
    const current = get().filters.tag;
    get().applyFilters({ tag: current.toLowerCase() === selectedTag.toLowerCase() ? "" : selectedTag }, 1);
  },

  setSearch: (search: string) => {
    get().applyFilters({ search: search.trim() }, 1);
  },

  setOrdering: (ordering: string) => {
    get().applyFilters({ ordering }, 1);
  },

  setPage: (page: number) => {
    const { totalPages } = get();
    const safePage = Math.max(1, Math.min(page, Math.max(1, totalPages)));
    set({ currentPage: safePage });
    get().loadBlogs();
  },

  resetFilters: () => {
    const current = get();
    const wasAlreadyReset =
      current.filters.category === initialFilters.category &&
      current.filters.search === initialFilters.search &&
      current.filters.tag === initialFilters.tag &&
      current.filters.ordering === initialFilters.ordering &&
      current.filters.featured === initialFilters.featured &&
      current.currentPage === 1;
    if (wasAlreadyReset) void current.loadBlogs();
    else current.applyFilters(initialFilters, 1);
  },

  loadBlogs: async () => {
    const requestId = ++blogRequestId;
    const { filters, currentPage, pageSize } = get();
    set({ isLoading: true, error: null });

    try {
      const params: BlogSearchParams = {
        page: currentPage,
        page_size: pageSize,
        category: filters.category !== "all" ? filters.category : undefined,
        tag: filters.tag || undefined,
        search: filters.search || undefined,
        ordering: filters.ordering || undefined,
        featured: filters.featured,
      };

      const response = await apiFetchBlogs(params, { revalidate: 30 });

      if (requestId !== blogRequestId) return;

      if (response.success) {
        // If on page 1 with no filters, update featured post as well
        const isDefaultView = filters.category === "all" && !filters.tag && !filters.search && currentPage === 1;
        const newFeatured = isDefaultView
          ? response.data.find((b) => b.featured) || response.data[0] || null
          : get().featuredBlog;

        const count = response.pagination?.count ?? (response.data?.length || 0);
        const computedTotalPages =
          response.pagination?.total_pages && response.pagination.total_pages > 0
            ? response.pagination.total_pages
            : Math.max(1, Math.ceil(count / pageSize));

        set({
          blogs: response.data || [],
          totalBlogs: count,
          totalPages: computedTotalPages,
          currentPage: response.pagination?.current_page ?? currentPage,
          featuredBlog: newFeatured,
          isLoading: false,
          hasLoaded: true,
          error: null,
        });
      } else {
        set({
          blogs: [],
          totalBlogs: 0,
          totalPages: 1,
          currentPage,
          isLoading: false,
          hasLoaded: true,
          error: response.message || "Unable to load articles. Please try again.",
        });
      }
    } catch (error) {
      if (requestId !== blogRequestId) return;
      set({
        blogs: [],
        totalBlogs: 0,
        totalPages: 1,
        currentPage,
        isLoading: false,
        hasLoaded: true,
        error: error instanceof Error ? error.message : "Unable to load articles. Please try again.",
      });
    }
  },

  loadCategoriesAndTags: async () => {
    try {
      const [categories, tags] = await Promise.all([
        apiFetchCategories({ revalidate: 3600 }),
        apiFetchTags({ revalidate: 3600 }),
      ]);

      set({ categories, tags });
    } catch (error) {
      console.error("Error loading blog categories and tags:", error);
    }
  },
}));
