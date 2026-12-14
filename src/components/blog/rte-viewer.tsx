import { stripHtml } from "@/lib/html-utils";

interface RTEViewerProps {
  content?: string | null;
  className?: string;
}

export interface RTEHeading {
  id: string;
  title: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  number: string;
}

const allowedTags = new Set([
  "a",
  "b",
  "blockquote",
  "br",
  "code",
  "em",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "img",
  "li",
  "ol",
  "p",
  "pre",
  "s",
  "strong",
  "u",
  "ul",
]);

const voidTags = new Set(["br", "hr", "img"]);

function normalizeContent(content: string): string {
  let normalized = content;
  for (let attempt = 0; attempt < 2; attempt++) {
    normalized = normalized.replace(/\\([^\w\s])/g, "$1");

    const trimmed = normalized.trim();
    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
      try {
        const decoded: unknown = JSON.parse(trimmed);
        if (typeof decoded === "string" && decoded !== normalized) {
          normalized = decoded;
          continue;
        }
      } catch {
        // Keep the source unchanged when it is not a JSON-encoded string.
      }
    }
    break;
  }

  return normalized
    .replace(/&quot;/gi, '"')
    .replace(/&lt;(\/?(?:p|strong|b|em|i|u|s|a|figure|figcaption|img|ul|ol|li|blockquote|h[1-6]|br|hr|pre|code)\b)/gi, "<$1")
    .replace(/&gt;/gi, ">");
}

export function getRteHeadings(content?: string | null): RTEHeading[] {
  if (!content) return [];

  const usedIds = new Map<string, number>();
  const levelCounts = Array.from({ length: 6 }, () => 0);

  return [...normalizeContent(content).matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)]
    .map((match) => {
      const title = stripHtml(match[2]);
      if (!title) return null;

      const level = Number(match[1]) as RTEHeading["level"];
      const levelIndex = level - 1;
      levelCounts[levelIndex] += 1;
      levelCounts.fill(0, levelIndex + 1);

      const baseId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || "section";
      const count = (usedIds.get(baseId) || 0) + 1;
      usedIds.set(baseId, count);

      return {
        id: count === 1 ? baseId : `${baseId}-${count}`,
        title,
        level,
        number: levelCounts.slice(0, level).filter((part) => part > 0).join("."),
      };
    })
    .filter((heading): heading is RTEHeading => heading !== null);
}

function decodeUrlForValidation(value: string): string {
  return value
    .replace(/&#(\d+);?/g, (_, code: string) => {
      const point = Number(code);
      return point <= 0x10ffff ? String.fromCodePoint(point) : "";
    })
    .replace(/&#x([\da-f]+);?/gi, (_, code: string) => {
      const point = parseInt(code, 16);
      return point <= 0x10ffff ? String.fromCodePoint(point) : "";
    })
    .replace(/&colon;/gi, ":")
    .replace(/[\u0000-\u0020]/g, "");
}

function isSafeUrl(value: string, isImage: boolean): boolean {
  const url = decodeUrlForValidation(value).trim();
  if (/^(https?:\/\/|\/)(?!\/)/i.test(url) || /^\.\.?\//.test(url)) return true;
  if (!isImage && /^(mailto:|tel:|#|\?)/i.test(url)) return true;

  return false;
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&(?!(?:#\d+|#x[\da-f]+|[a-z][\da-z]+);)/gi, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sanitizeAttributes(tag: string, rawAttributes: string): string {
  const attributes = new Map<string, string>();
  const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

  for (const match of rawAttributes.matchAll(attributePattern)) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? "";

    if (tag === "img" && (name === "src" || name === "alt" || name === "title" || name === "width" || name === "height")) {
      if (name === "src") {
        const markdownUrl = value.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
        const src = markdownUrl?.[2] ?? value;
        if (isSafeUrl(src, true)) attributes.set("src", src);
      } else if ((name === "width" || name === "height") && /^\d{1,4}$/.test(value)) {
        attributes.set(name, value);
      } else if (name === "alt" || name === "title") {
        attributes.set(name, value);
      }
    }

    if (tag === "a" && (name === "href" || name === "title" || name === "target")) {
      if (name === "href" && isSafeUrl(value, false)) attributes.set(name, value);
      if (name === "title") attributes.set(name, value);
      if (name === "target" && (value === "_blank" || value === "_self")) attributes.set(name, value);
    }
  }

  if (tag === "a" && attributes.get("target") === "_blank") {
    attributes.set("rel", "noopener noreferrer");
  }

  return [...attributes].map(([name, value]) => ` ${name}="${escapeAttribute(value)}"`).join("");
}

function sanitizeHtml(content: string): string {
  const normalized = normalizeContent(content).replace(
    /<(script|style|iframe|object|embed|svg|math|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    "",
  );
  const headings = getRteHeadings(normalized);
  let headingIndex = 0;

  return normalized.replace(/<\/?([a-z][\w-]*)\b([^>]*)>/gi, (match, rawTag: string, rawAttributes: string) => {
    const tag = rawTag.toLowerCase();
    if (!allowedTags.has(tag)) return "";

    const isClosing = /^<\//.test(match);
    if (isClosing) return voidTags.has(tag) ? "" : `</${tag}>`;

    const heading = /^h[1-6]$/.test(tag) ? headings[headingIndex++] : undefined;
    const headingId = heading ? ` id="${escapeAttribute(heading.id)}"` : "";
    const attributes = sanitizeAttributes(tag, rawAttributes);
    return `<${tag}${headingId}${attributes}${voidTags.has(tag) ? " /" : ""}>`;
  });
}

export function RTEViewer({ content, className = "" }: RTEViewerProps) {
  const value = content?.trim();
  if (!value) return null;

  const normalized = normalizeContent(value);
  const hasHtml = /<\/?[a-z][\w-]*(?:\s[^>]*)?\s*\/?>/i.test(normalized);
  const baseClassName = `text-[14px] leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[14px] sm:leading-7 ${className}`;

  if (!hasHtml) {
    const paragraphs = value.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean);

    return (
      <div className={`${baseClassName} space-y-4`}>
        {paragraphs.map((paragraph, index) => {
          const lines = paragraph.split("\n");
          if (lines.length > 2 && lines.every((line) => line.trim().length > 0 && line.length < 100)) {
            return (
              <ul key={index} className="my-4 space-y-2.5 pl-1">
                {lines.map((line, lineIndex) => {
                  const numberMatch = line.trim().match(/^(\d+)[.\)]\s*(.*)$/);
                  return (
                    <li key={lineIndex} className="flex items-start">
                      <span className="mr-2.5 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900 dark:bg-slate-200" aria-hidden="true" />
                      <span>{numberMatch ? `${numberMatch[1]}. ${numberMatch[2]}` : line}</span>
                    </li>
                  );
                })}
              </ul>
            );
          }

          return <p key={index} className="whitespace-pre-line">{paragraph}</p>;
        })}
      </div>
    );
  }

  const richTextClassName = [
    baseClassName,
    "[&_a]:font-medium [&_a]:text-blue-600 [&_a]:underline [&_a]:underline-offset-4",
    "[&_blockquote]:my-5 [&_blockquote]:border-l-2 [&_blockquote]:border-blue-500 [&_blockquote]:pl-4",
    "[&_figcaption]:mt-2 [&_figcaption]:text-center [&_figcaption]:text-xs [&_figcaption]:text-slate-500",
    "[&_figure]:my-6 [&_figure]:w-full",
    "[&_h1]:my-5 [&_h1]:text-xl [&_h1]:font-bold [&_h2]:my-5 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:my-4 [&_h3]:text-base [&_h3]:font-semibold",
    "[&_h4]:my-3 [&_h4]:text-sm [&_h4]:font-semibold [&_h5]:my-3 [&_h5]:text-sm [&_h5]:font-medium [&_h6]:my-2 [&_h6]:text-xs [&_h6]:font-semibold [&_h6]:uppercase [&_h6]:tracking-wide",
    "[&_img]:mx-auto [&_img]:h-auto [&_img]:max-h-64 [&_img]:max-w-full [&_img]:object-top [&_img]:rounded-xl sm:[&_img]:max-h-80",
    "[&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6",
    "[&_p]:my-3 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0",
    "[&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-slate-100 [&_pre]:p-4",
    "[&_strong]:font-semibold [&_u]:underline [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6",
  ].join(" ");

  return (
    <div
      className={richTextClassName}
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(value) }}
    />
  );
}
