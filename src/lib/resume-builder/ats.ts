import {
  SKILL_SUGGESTIONS,
  getAllKeywords,
  keywordRegex,
} from "./data";

export interface AtsParsedDocument {
  text: string;
  src: "txt" | "pdf" | "docx" | "text";
  pages: number;
  tables: number;
  images: number;
}

export interface AtsCheckItem {
  cat: "Readability" | "Contact" | "Sections" | "Content" | "Keywords";
  pts: number;
  max: number;
  ok: boolean;
  good: string;
  fix: string;
}

export interface AtsKeywordMatch {
  src: string;
  need: string[];
  have: string[];
}

export interface AtsAnalysisResult {
  score: number;
  checks: AtsCheckItem[];
  categories: Record<string, { p: number; m: number }>;
  kw: AtsKeywordMatch | null;
  words: number;
  fresh: boolean;
}

const PDFJS_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const MAMMOTH_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js";

const ACTION_V = [
  "built", "led", "managed", "created", "developed", "designed", "improved",
  "increased", "reduced", "launched", "implemented", "handled", "trained",
  "achieved", "delivered", "analyzed", "analysed", "automated", "organized",
  "organised", "planned", "resolved", "sold", "closed", "won", "tested",
  "wrote", "set", "cut", "grew", "saved", "coordinated", "prepared",
  "maintained", "supported", "conducted", "negotiated", "mentored", "drove",
  "optimized", "optimised", "streamlined", "owned", "ran", "taught", "served",
  "processed", "completed", "generated", "presented", "researched", "added",
  "fixed", "migrated", "deployed", "integrated", "configured", "installed",
  "supervised", "scheduled", "reviewed", "audited", "recruited", "hired",
  "onboarded", "raised", "secured", "converted", "retained", "shipped",
  "assisted", "operated", "repaired", "collected", "verified", "updated",
];

const WEAK_P = [
  "responsible for",
  "worked on",
  "helped with",
  "duties included",
  "involved in",
  "hardworking",
  "team player",
  "go-getter",
  "dynamic personality",
];

const PERSONAL_P = [
  /date of birth|\bd\.?o\.?b\b/i,
  /marital status/i,
  /father'?s name|mother'?s name/i,
  /\breligion\b|\bcaste\b/i,
  /\bdeclaration\b/i,
  /\bnationality\b/i,
  /\bgender\b/i,
];

interface PdfTextItem {
  str: string;
  transform: number[];
}

interface PdfJsLib {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: { data: Uint8Array }) => {
    promise: Promise<{
      numPages: number;
      getPage: (n: number) => Promise<{
        getTextContent: () => Promise<{ items: PdfTextItem[] }>;
      }>;
    }>;
  };
}

interface MammothLib {
  extractRawText: (opts: { arrayBuffer: ArrayBuffer }) => Promise<{ value: string }>;
  convertToHtml: (opts: { arrayBuffer: ArrayBuffer }) => Promise<{ value: string }>;
}

declare global {
  interface Window {
    pdfjsLib?: PdfJsLib;
    mammoth?: MammothLib;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("load"));
    document.head.appendChild(script);
  });
}

export async function readResumeFile(file: File): Promise<AtsParsedDocument> {
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("This file is bigger than 5 MB. Please use a smaller file.");
  }

  if (ext === "txt") {
    return {
      text: await file.text(),
      src: "txt",
      pages: 0,
      tables: 0,
      images: 0,
    };
  }

  if (ext === "pdf") {
    await loadScript(PDFJS_URL);
    const lib = window.pdfjsLib;
    if (!lib) throw new Error("load");
    lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    const doc = await lib.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
    }).promise;
    const out: string[] = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const pg = await doc.getPage(p);
      const tc = await pg.getTextContent();
      let lastY: number | null = null;
      let line = "";
      tc.items.forEach((it) => {
        const y = Math.round(it.transform[5]);
        if (lastY !== null && Math.abs(y - lastY) > 2) {
          out.push(line);
          line = "";
        }
        const needsSpace = Boolean(line && !/\s$/.test(line) && !/^\s/.test(it.str));
        line += (needsSpace ? " " : "") + it.str;
        lastY = y;
      });
      if (line) out.push(line);
      out.push("");
    }
    return {
      text: out.join("\n"),
      src: "pdf",
      pages: doc.numPages,
      tables: 0,
      images: 0,
    };
  }

  if (ext === "docx") {
    await loadScript(MAMMOTH_URL);
    const mammoth = window.mammoth;
    if (!mammoth) throw new Error("load");
    const buf = await file.arrayBuffer();
    const [raw, html] = await Promise.all([
      mammoth.extractRawText({ arrayBuffer: buf }),
      mammoth.convertToHtml({ arrayBuffer: buf }),
    ]);
    const h = html.value || "";
    return {
      text: raw.value || "",
      src: "docx",
      pages: 0,
      tables: (h.match(/<table/g) || []).length,
      images: (h.match(/<img/g) || []).length,
    };
  }

  if (ext === "doc") {
    throw new Error(
      "Old .doc files cannot be read here. Save it as .docx or PDF and try again."
    );
  }

  throw new Error("Please upload a PDF, .docx or .txt file.");
}

export function analyzeAtsDocument(
  doc: AtsParsedDocument,
  fieldId: string,
  jd: string
): AtsAnalysisResult {
  const text = (doc.text || "").replace(/\u00a0/g, " ");
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const words = text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  const low = text.toLowerCase();

  const checks: AtsCheckItem[] = [];
  const add = (
    cat: AtsCheckItem["cat"],
    pts: number,
    max: number,
    ok: boolean,
    good: string,
    fix: string
  ) => {
    checks.push({ cat, pts: Math.max(0, Math.min(max, pts)), max, ok, good, fix });
  };

  /* Readability */
  const readable = words >= 40;
  add(
    "Readability",
    readable ? 12 : 0,
    12,
    readable,
    "Hiring software can read the text in your file",
    "We could read very little text. If your resume is a scanned image or a photo, hiring software cannot read it. Make it as a text PDF using the free builder."
  );

  const icons = (
    text.match(/[\uE000-\uF8FF\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu) || []
  ).length;
  add(
    "Readability",
    icons <= 6 ? 4 : icons <= 20 ? 2 : 0,
    4,
    icons <= 6,
    "No heavy use of icons or symbols",
    `Found ${icons} icons or special symbols. Some hiring software shows them as junk text. Use plain words like "Email:" and "Phone:".`
  );

  const tbl = doc.tables || 0;
  add(
    "Readability",
    tbl ? 0 : 4,
    4,
    !tbl,
    doc.src === "docx" ? "No tables in the layout" : "Simple text layout",
    `Found ${tbl} table${tbl > 1 ? "s" : ""}. Text inside tables is often read in the wrong order. Use a simple one-column layout.`
  );

  /* Contact */
  const email = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
  const phone =
    /(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/.test(text) ||
    /\+?\d[\d\s-]{9,14}\d/.test(text);
  const link = /linkedin\.com|github\.com|portfolio|behance|\.in\/|\.com\//i.test(text);

  add("Contact", email ? 5 : 0, 5, email, "Email address found", "Add your email address at the top.");
  add("Contact", phone ? 5 : 0, 5, phone, "Phone number found", "Add your 10-digit mobile number at the top.");
  add(
    "Contact",
    link ? 3 : 0,
    3,
    link,
    "LinkedIn or portfolio link found",
    "Add your LinkedIn profile link (and GitHub or portfolio if you have one)."
  );

  /* Sections */
  const hasHead = (re: RegExp) => lines.some((l) => l.length < 48 && re.test(l));
  const hExp = hasHead(/experience|employment|work history|internship|professional background/i);
  const hEdu = hasHead(/education|qualification|academic/i);
  const hSk = hasHead(/skills|technical skills|core competenc|expertise|tools/i);
  const hSum = hasHead(/summary|objective|profile|about me/i);
  const hProj = hasHead(/projects?\b/i);

  add(
    "Sections",
    hExp || hProj ? 6 : 0,
    6,
    hExp || hProj,
    "Experience, internship or projects section found",
    'Add a section named "Work Experience" (or "Internships" / "Projects" if you are a fresher).'
  );
  add(
    "Sections",
    hEdu ? 5 : 0,
    5,
    hEdu,
    "Education section found",
    'Add an "Education" section with degree, college and year.'
  );
  add(
    "Sections",
    hSk ? 5 : 0,
    5,
    hSk,
    "Skills section found",
    'Add a "Skills" section. Hiring software searches it for keywords.'
  );
  add(
    "Sections",
    hSum ? 4 : 0,
    4,
    hSum,
    "Summary or objective found",
    "Add a 2–3 line summary at the top about who you are and the job you want."
  );

  /* Content */
  const fresh =
    !/\b(19|20)\d{2}\s*[-–—to]+\s*((19|20)\d{2}|present|current|till date)/i.test(
      text
    ) || (/fresher|graduate|student/i.test(low) && words < 450);
  const minW = fresh ? 150 : 220;
  const okLen = words >= minW && words <= 950;
  add(
    "Content",
    okLen ? 6 : words >= minW * 0.6 && words <= 1200 ? 3 : 0,
    6,
    okLen,
    `Good length (${words} words)`,
    words < minW
      ? `Only ${words} words. Add more detail about your work, projects and results.`
      : `${words} words is long. Keep it to the most useful points (1–2 pages).`
  );

  if (doc.pages) {
    add(
      "Content",
      doc.pages <= 2 ? 4 : 1,
      4,
      doc.pages <= 2,
      `${doc.pages} page${doc.pages > 1 ? "s" : ""}`,
      `${doc.pages} pages is long. Keep it to 1 page for freshers and 2 for experienced.`
    );
  }

  const bulletRe = /^[•\-*▪●◦‣·\u2022\u25AA\u25CF\uF0B7\uF0A7]|^\d+[.)]\s/;
  const startsVerb = (l: string) => {
    const w = l.replace(/^[^a-z]+/i, "").split(/\s+/)[0] || "";
    return (
      ACTION_V.includes(w.toLowerCase()) ||
      (/^[A-Z][a-z]{2,}ed$/.test(w) && l.length > 20)
    );
  };
  const pts = lines.filter((l) => bulletRe.test(l) || (startsVerb(l) && l.length > 25));
  add(
    "Content",
    pts.length >= 5 ? 5 : pts.length >= 2 ? 2 : 0,
    5,
    pts.length >= 5,
    `${pts.length} bullet points found`,
    "Write your work as short bullet points, one achievement per line."
  );

  const nums = lines.filter(
    (l) =>
      l.length > 20 &&
      /\d/.test(l) &&
      !/^\s*[\d\s()+\-/.:–—a-z]{0,6}((19|20)\d{2})/i.test(l) &&
      /(\d+\s*%|₹|rs\.?\s?\d|\d+\+|\b\d{2,}\b|\d+x\b|lakh|crore|\bk\b)/i.test(l) &&
      !/@|\+91|linkedin|github/i.test(l)
  );
  add(
    "Content",
    nums.length >= 4 ? 7 : nums.length >= 2 ? 4 : nums.length ? 2 : 0,
    7,
    nums.length >= 4,
    `${nums.length} lines show numbers or results`,
    `${nums.length === 0 ? "No lines show" : nums.length === 1 ? "Only 1 line shows" : `Only ${nums.length} lines show`} numbers. Add results like "Cut errors by 30%" or "Handled 50 calls a day".`
  );

  const verbs = lines.filter(startsVerb).length;
  add(
    "Content",
    verbs >= 5 ? 4 : verbs >= 2 ? 2 : 0,
    4,
    verbs >= 5,
    "Points start with action words",
    "Start points with action words like Built, Managed, Sold, Reduced or Trained."
  );

  const weak = WEAK_P.filter((w) => low.includes(w));
  add(
    "Content",
    weak.length ? (weak.length === 1 ? 2 : 0) : 4,
    4,
    !weak.length,
    "No weak phrases",
    `Replace weak phrases: ${weak.map((w) => `"${w}"`).join(", ")}. Say what you did and the result.`
  );

  const pers = PERSONAL_P.filter((r) => r.test(text)).length;
  add(
    "Content",
    pers ? (pers <= 2 ? 2 : 0) : 4,
    4,
    !pers,
    "No extra personal details",
    'Remove date of birth, father\'s name, marital status, religion and the "Declaration". Companies don\'t need them and they take space.'
  );

  /* Keywords */
  let kw: AtsKeywordMatch | null = null;
  const allKws = getAllKeywords();
  const jdTrim = jd.trim();

  if (jdTrim.length >= 40) {
    const need = allKws.filter((k) => keywordRegex(k).test(jdTrim));
    if (need.length) {
      const have = need.filter((k) => keywordRegex(k).test(text));
      kw = { src: "job post", need, have };
      const pc = have.length / need.length;
      add(
        "Keywords",
        Math.round(16 * pc),
        16,
        pc >= 0.7,
        `${have.length} of ${need.length} job keywords found`,
        `Only ${have.length} of ${need.length} keywords from the job post are in your resume. Add the ones you really have.`
      );
    }
  }

  if (!kw) {
    const pool = fieldId && SKILL_SUGGESTIONS[fieldId] ? SKILL_SUGGESTIONS[fieldId] : null;
    if (pool) {
      const need = Array.from(new Set(pool)).slice(0, 16);
      const have = need.filter((k) => keywordRegex(k).test(text));
      kw = { src: "your field", need, have };
      const pc = Math.min(1, have.length / Math.min(8, need.length));
      add(
        "Keywords",
        Math.round(16 * pc),
        16,
        pc >= 0.75,
        `${have.length} common skills for your field found`,
        "Only a few common skills for this field were found. Add the ones you have to Skills and your work points."
      );
    } else {
      const have = allKws.filter((k) => keywordRegex(k).test(text));
      kw = { src: "", need: [], have };
      const pc = Math.min(1, have.length / 8);
      add(
        "Keywords",
        Math.round(16 * pc),
        16,
        pc >= 0.75,
        `${have.length} job skills found`,
        "Few job skills found. Add a Skills section with tools and skills for your job. Choose your field above for a better check."
      );
    }
  }

  const got = checks.reduce((a, c) => a + c.pts, 0);
  const max = checks.reduce((a, c) => a + c.max, 0);
  let score = Math.round((got / max) * 100);
  if (!readable) score = Math.min(score, 25);

  const categories: Record<string, { p: number; m: number }> = {};
  checks.forEach((c) => {
    const entry = categories[c.cat] || { p: 0, m: 0 };
    entry.p += c.pts;
    entry.m += c.max;
    categories[c.cat] = entry;
  });

  return { score, checks, categories, kw, words, fresh };
}
