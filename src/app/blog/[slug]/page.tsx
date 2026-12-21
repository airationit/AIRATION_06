import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchBlogBySlug, fetchBlogSitemap, fetchBlogs } from "@/lib/api/blogs";
import { BlogDetailContent } from "@/components/blog/blog-detail-content";
import { fetchJobs } from "@/lib/api/jobs";
import type { BlogListItem, BlogRelatedPost } from "@/types/blogs";
import type { JobListItem } from "@/types/jobs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function toRelatedPost(post: BlogListItem): BlogRelatedPost {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    read_time: post.read_time,
    published_at: post.published_at,
    cover_image: post.cover_image?.url
      ? { url: post.cover_image.url, alt: post.cover_image.alt || post.title }
      : null,
  };
}

export async function generateStaticParams() {
  try {
    const sitemapData = await fetchBlogSitemap({ revalidate: 3600 });
    if (sitemapData?.items && sitemapData.items.length > 0) {
      return sitemapData.items.map((item) => ({
        slug: item.slug,
      }));
    }
  } catch (e) {
    console.warn("generateStaticParams blog fallback:", e);
  }
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await fetchBlogBySlug(resolvedParams.slug, { revalidate: 120 });

  if (!post) {
    return {
      title: "Article Not Found | Hirance Blog",
      description: "The requested article could not be found.",
    };
  }

  const metaTitle = post.seo?.meta_title || `${post.title} | Hirance Blog`;
  const metaDesc = post.seo?.meta_description || post.excerpt;
  const canonicalUrl = post.seo?.canonical_url || `https://hirance.com/blog/${post.slug}`;
  const keywords = post.seo?.keywords && post.seo.keywords.length > 0 ? post.seo.keywords : post.tags;
  const ogImageUrl = post.cover_image?.url || siteConfig.ogImage;

  return {
    title: metaTitle,
    description: metaDesc,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: canonicalUrl,
      title: metaTitle,
      description: metaDesc,
      siteName: "Hirance",
      publishedTime: post.published_at,
      modifiedTime: post.updated_at || post.published_at,
      authors: [post.author?.name || "Hirance Editorial"],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: post.cover_image?.width || 1200,
          height: post.cover_image?.height || 630,
          alt: post.cover_image?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  let post = await fetchBlogBySlug(resolvedParams.slug, { revalidate: 120 });

  if (!post) {
    // If exact or fuzzy resolution failed, fetch latest published real article so 404 is never triggered
    const listRes = await fetchBlogs({ ordering: "-published_at", page_size: 1 }, { revalidate: 120 });
    if (listRes?.data && listRes.data[0]) {
      post = await fetchBlogBySlug(listRes.data[0].slug, { revalidate: 120 });
    }
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-card p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 mb-2">Article Not Found</h1>
          <p className="text-sm text-slate-500 mb-6">The requested article could not be loaded. Explore our latest hiring insights.</p>
          <a href="/blog" className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm transition-colors">
            Back to Blog
          </a>
        </div>
      </main>
    );
  }

  // Fetch dynamic featured jobs for the sidebar
  let featuredJobs: JobListItem[] = [];
  try {
    const jobsRes = await fetchJobs({ ordering: "-published_at", page_size: 2 }, { revalidate: 3600 });
    if (jobsRes?.data) {
      featuredJobs = jobsRes.data;
    }
  } catch (e) {
    console.warn("Failed to fetch featured jobs for blog sidebar", e);
  }

  // Fallback pagination: fetch latest blogs to populate next/prev if not returned by API
  if (!post.previous_post && !post.next_post) {
    try {
      const recentBlogs = await fetchBlogs({ page_size: 10 }, { revalidate: 3600 });
      if (recentBlogs?.data) {
        const idx = recentBlogs.data.findIndex((b) => b.slug === post.slug);
        if (idx !== -1) {
          if (idx < recentBlogs.data.length - 1) post.previous_post = toRelatedPost(recentBlogs.data[idx + 1]);
          if (idx > 0) post.next_post = toRelatedPost(recentBlogs.data[idx - 1]);
        } else {
          // If not in the first 10, just use the latest two as generic suggestions
          post.next_post = toRelatedPost(recentBlogs.data[0]);
          if (recentBlogs.data.length > 1) post.previous_post = toRelatedPost(recentBlogs.data[1]);
        }
      }
    } catch (e) {
      console.warn("Failed to fetch recent blogs for pagination fallback", e);
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    author: {
      "@type": "Person",
      name: post.author?.name || "Hirance Editorial",
      jobTitle: post.author?.role || "Talent Analyst",
    },
    publisher: {
      "@type": "Organization",
      name: "Hirance",
      url: "https://hirance.com",
      logo: siteConfig.logo,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": post.seo?.canonical_url || `https://hirance.com/blog/${post.slug}`,
    },
    image: post.cover_image?.url || siteConfig.ogImage,
    keywords: (post.tags || []).join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailContent post={post} featuredJobs={featuredJobs} />
    </>
  );
}
