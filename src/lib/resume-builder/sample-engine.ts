import rawData from "./sample-data.json";
import type {
  ExperienceLevel,
  ResumeField,
  ResumeLayoutVariant,
  ResumeState,
  SampleResumePreset,
  TemplateId,
} from "./data";

interface DomainItem {
  ind: string;
  app: string;
  biz: string;
  u: string;
  co: string;
}

interface BankEntry {
  ft: string[];
  et: string[];
  deg: string[];
  proj: [string, string, string][];
  job: string[];
  intern: [string, string];
  cert: [string, string][];
  ach: string[];
}

interface Bank2Entry {
  ft: string[];
  et: string[];
  deg?: string[];
  proj: [string, string][];
  job: string[];
  cert: [string, string][];
  ach?: string[];
}

interface KitEntry {
  ft: string[];
  et: string[];
  pj: [string, string, string][];
  jb: string[];
  ce: [string, string][];
}

interface RawSampleData {
  ALL_NAMES: string[];
  CITIES: string[];
  BANK: Record<string, BankEntry>;
  GROUP_DEF: Record<string, { deg: string[]; ach: string[] }>;
  BANK2: Record<string, Bank2Entry>;
  GROUP_OF: Record<string, string>;
  DOMAINS: DomainItem[];
  BASIC_DOM: Record<string, number[]>;
  KIT: Record<string, KitEntry>;
  HOBBY_POOL: string[];
  CITY_LANG: Record<string, string>;
  ACH_EXTRA: Record<string, string[]>;
  PEX: Record<string, string[]>;
  CLOSE_FR: string[];
  CLOSE_EX: string[];
  RICH_SLOTS: number[];
  PRO_AC: string[];
  SAMPLE_LOOKS: [TemplateId, number, number][];
}

const DATA = rawData as unknown as RawSampleData;

const PRO_T = ["pband", "pdark", "ptime", "psplit", "pspot", "pserif"] as const;
type ProTemplateId = (typeof PRO_T)[number];

const PRO_VARIANT_MAP: Record<ProTemplateId, ResumeLayoutVariant> = {
  pband: "headerBand",
  pdark: "darkSidebar",
  ptime: "timeline",
  psplit: "splitColumn",
  pspot: "spotlight",
  pserif: "serif",
};

const PRO_BASE_TEMPLATE: Record<ProTemplateId, TemplateId> = {
  pband: "modern",
  pdark: "sidebar",
  ptime: "modern",
  psplit: "sidebar",
  pspot: "modern",
  pserif: "modern",
};

const PRO_NAME: Record<ProTemplateId, string> = {
  pband: "Header Band",
  pdark: "Dark Sidebar",
  ptime: "Timeline",
  psplit: "Split Column",
  pspot: "Spotlight",
  pserif: "Elegant Serif",
};

const BASE_LABEL: Record<TemplateId, string> = {
  classic: "Classic ATS",
  modern: "Modern",
  sidebar: "Two-column",
};

const STATE_BOARD: Record<string, string> = {
  "Uttar Pradesh": "UP Board",
  Haryana: "HBSE",
  Karnataka: "Karnataka State Board",
  Maharashtra: "Maharashtra State Board",
  Rajasthan: "RBSE",
  "Madhya Pradesh": "MP Board",
  Telangana: "Telangana State Board",
};

const FIELD_GROUP_FALLBACK: Record<string, string> = {
  swdev: "tech",
  qa: "qa",
  datasci: "data",
  sales: "sales",
  hr: "people",
  general: "basic",
};

const STOPW = new Set([
  "with",
  "from",
  "that",
  "this",
  "every",
  "into",
  "over",
  "under",
  "their",
  "using",
  "used",
  "more",
  "than",
  "across",
  "each",
  "after",
  "before",
  "within",
  "daily",
  "weekly",
  "zero",
  "team",
  "teams",
  "clear",
  "sample",
]);

const FEMALE_NAMES = new Set([
  "Ananya Gupta",
  "Sneha Yadav",
  "Pooja Mishra",
  "Neha Tiwari",
  "Riya Saxena",
  "Kavya Reddy",
  "Priyanka Rawat",
  "Shruti Agarwal",
  "Isha Kapoor",
  "Megha Bansal",
  "Tanya Bhatt",
  "Simran Kaur",
  "Nidhi Jain",
  "Aditi Nair",
  "Komal Shukla",
  "Ayesha Khan",
  "Pallavi Kulkarni",
  "Sakshi Chaudhary",
  "Shreya Ghosh",
  "Fatima Sheikh",
  "Nisha Pal",
  "Lakshmi Pillai",
  "Divya Rathore",
  "Anjali Prasad",
  "Swati Pandey",
  "Meera Hegde",
  "Ritika Sen",
  "Zoya Mirza",
  "Bhavna Patel",
  "Jyoti Verma",
  "Priya Nair",
  "Sneha Kapoor",
]);

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function fmtDate(ym: string): string {
  if (!ym) return "";
  const m = /^(\d{4})-(\d{2})$/.exec(ym);
  if (!m) return ym;
  const idx = Number(m[2]) - 1;
  return `${MONTH_NAMES[idx] || m[2]} ${m[1]}`;
}

function rng(seed: number): () => number {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

function shuffled<T>(arr: T[], seed: number): T[] {
  const r = rng(seed);
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(r() * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
}

function fixA(t: string): string {
  return String(t || "").replace(
    /\b([Aa]) ([A-Za-z][\w.\-&/]*)/g,
    (m, a: string, w: string) => {
      const vowel =
        /^[aeiou]/i.test(w) && !/^(uni|use|usu|one|eu|ufo)/i.test(w);
      const acr =
        (/^[A-Z]{2,}/.test(w) || /^M\.|^MSc|^MBA|^MCA/.test(w)) &&
        /^[AEFHILMNORSX]/.test(w);
      return vowel || acr ? `${a}n ${w}` : m;
    }
  );
}

function titleC(t: string): string {
  return t.replace(/\b([a-z])([\w-]*)/g, (m, c: string, r: string, o: number) =>
    o > 0 && /^(a|an|of|for|and|the|to|in|on|at|by)$/.test(c + r)
      ? m
      : c.toUpperCase() + r
  );
}

function fillT(t: string, D: DomainItem): string {
  return String(t)
    .replace(/Rs\.\s?/g, "₹")
    .replace(/\{app\}/g, D.app)
    .replace(/\{biz\}/g, D.biz)
    .replace(/\{u\}/g, D.u)
    .replace(/\{ind\}/g, D.ind.charAt(0).toUpperCase() + D.ind.slice(1));
}

function lcFirst(t: string): string {
  return t ? t.charAt(0).toLowerCase() + t.slice(1) : t;
}

function jit(line: string, seed: number): string {
  const f = 0.82 + rng(seed)() * 0.4;
  if (Math.abs(f - 1) < 0.03) return line;
  return line.replace(
    /(^|[^\w.₹,])(\d{1,3}(?:,\d{2,3})+|\d+)(?![\w.\-])(\s?%|\+)?/g,
    (m, pre: string, num: string, suf: string | undefined, off: number, str: string) => {
      const n = Number(num.replace(/,/g, ""));
      const before = str.slice(Math.max(0, off - 10), off + pre.length);
      if (
        n < 10 ||
        (n >= 1990 && n <= 2035) ||
        /(Class|Windows|Office|ISO|Top|grade|Level|of|to|out of|NCVT|within|under|in|every|after|first)\s?$/i.test(
          before
        )
      ) {
        return m;
      }
      let v = n * f;
      v =
        v < 100
          ? Math.round(v)
          : v < 1000
            ? Math.round(v / 5) * 5
            : Math.round(v / Math.pow(10, String(Math.round(v)).length - 2)) *
              Math.pow(10, String(Math.round(v)).length - 2);
      if (suf && suf.trim() === "%" && n < 100) v = Math.min(v, 97);
      return `${pre}${v >= 1000 ? v.toLocaleString("en-IN") : String(v)}${suf || ""}`;
    }
  );
}

function boardFor(city: string, k: number): string {
  const st = city.split(", ")[1] || "";
  return k % 2 && STATE_BOARD[st] ? STATE_BOARD[st] : "CBSE";
}

function schoolFor(city: string, k: number): string {
  const t = city.split(",")[0];
  const up = /Uttar Pradesh/.test(city);
  return `Sample ${up && k % 3 === 0 ? "Inter College" : ["Public School", "Senior Secondary School", "Convent School"][k % 3]}, ${t}`;
}

function collegeFor(deg: string, k: number): string {
  if (/B\.?Tech|BCA|MCA|B\.Sc|M\.Sc|Computer|Engineering/i.test(deg)) {
    return ["Institute of Technology", "School of Engineering", "University", "College"][k % 4];
  }
  if (/BBA|MBA|Management|BMM/i.test(deg)) {
    return ["Institute of Management", "School of Business", "University", "College"][k % 4];
  }
  if (/B\.Des|BFA|Design|Multimedia/i.test(deg)) {
    return ["School of Design", "Institute of Design", "College of Arts", "University"][k % 4];
  }
  return ["College", "University", "Degree College", "College of Commerce and Arts"][k % 4];
}

function sigOf(l: string): Set<string> {
  return new Set(
    (l.match(/[A-Za-z][A-Za-z&/+.-]*/g) || [])
      .filter((w) => w.length >= 4 || /^[A-Z]{2,}$/.test(w))
      .map((w) => w.toLowerCase().slice(0, 5))
      .filter((w) => !STOPW.has(w))
  );
}

function internOK(l: string): boolean {
  return !/₹|crore|lakh|Led |Managed |team of|years|budget|Promoted|Mentored|Hired|territory|key accounts|renewal rate|\b1\d\d%/i.test(
    l
  );
}

function scaleDown(l: string): string {
  return l.replace(
    /(^|[^\w.,₹])(\d{1,3}(?:,\d{3})+|\d{3,})(?![\w.%])/g,
    (_m, p: string, n: string) => {
      const v = Math.max(
        20,
        Math.round((Number(n.replace(/,/g, "")) * 0.08) / 5) * 5
      );
      return p + v;
    }
  );
}

export function avatarSVGExact(name: string, seed: number): string {
  const r = rng(seed);
  const pick = <T,>(a: T[]): T => a[Math.floor(r() * a.length)];
  const f = FEMALE_NAMES.has(name);
  const skin = pick(["#F3CFAE", "#E6B48C", "#D19A6E", "#B97E55", "#94613F"]);
  const sh = skin;
  const hair = pick(["#1B1716", "#241C19", "#2E221C", "#3B2A20"]);
  const bg = pick(["#E7ECF3", "#EEE8E0", "#E5EFE9", "#EFE7EE", "#ECEBF6", "#F1EDE4"]);
  const top = pick(
    f
      ? ["#7A3E5B", "#2F5D62", "#5B4B8A", "#B05A3C", "#24476B", "#8C6D3F"]
      : ["#1F3A5F", "#3B4A5A", "#2F5D50", "#4A4E69", "#5A3E36", "#EDEFF2"]
  );
  const light = top === "#EDEFF2";
  const glasses = r() < 0.25;
  const beard = !f && r() < 0.3;
  const style = Math.floor(r() * 3);
  let back = "";
  let front = "";
  if (f) {
    if (style === 0) {
      back = `<path d="M31 46C29 25 42 19 51 19C63 19 71 27 69 46L71 74C63 79 37 79 29 74Z" fill="${hair}"/>`;
      front = `<path d="M34 42C35 29 44 25 51 25C60 25 66 31 66 41C60 33 47 31 34 42Z" fill="${hair}"/>`;
    } else if (style === 1) {
      back = `<circle cx="50" cy="20" r="7" fill="${hair}"/><path d="M32 46C30 27 43 22 51 22C61 22 70 28 68 46L69 68C63 72 59 70 58 62H42C41 70 37 72 31 68Z" fill="${hair}"/>`;
      front = `<path d="M35 40C38 29 46 27 51 27C58 27 64 31 65 39C59 33 46 32 35 40Z" fill="${hair}"/>`;
    } else {
      back = `<path d="M32 46C30 26 42 20 51 20C62 20 70 27 68 46L70 66C69 72 66 76 62 76L60 60H40L38 76C34 76 31 72 30 66Z" fill="${hair}"/>`;
      front = `<path d="M34 41C36 28 46 25 52 25C60 26 65 31 66 42C62 35 55 30 48 31C42 32 37 36 34 41Z" fill="${hair}"/>`;
    }
  } else {
    front =
      style === 0
        ? `<path d="M35 42C33 26 43 21 51 22C62 22 68 29 66 42C64 34 59 30 51 30C43 30 38 34 35 42Z" fill="${hair}"/>`
        : style === 1
          ? `<path d="M35 41C34 27 42 21 52 22C61 23 67 28 66 40C63 33 57 29 49 30C46 28 40 31 35 41Z" fill="${hair}"/>`
          : `<path d="M35 39C35 28 43 24 51 24C60 24 66 29 65 39C61 33 56 31 50 31C44 31 39 33 35 39Z" fill="${hair}"/>`;
  }
  const collar = f
    ? `<path d="M43 71C45 77 55 77 57 71" fill="none" stroke="${sh}" stroke-width="4"/>`
    : `<path d="M42 70L50 81L58 70" fill="${light ? "#C9CED6" : "#F4F5F7"}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="13 9 74 74"><rect width="100" height="100" fill="${bg}"/>${back}
<path d="M12 100C14 80 30 70 50 70C70 70 86 80 88 100Z" fill="${top}"/>${collar}
<rect x="44" y="56" width="12" height="15" rx="5" fill="${sh}"/><path d="M44 63C47 66 53 66 56 63" fill="#000" opacity=".08"/>
<ellipse cx="35" cy="46" rx="3" ry="4.2" fill="${skin}"/><ellipse cx="65" cy="46" rx="3" ry="4.2" fill="${skin}"/>
<ellipse cx="50" cy="44" rx="15" ry="18" fill="${skin}"/>${beard ? `<path d="M36 47C37 60 44 63 50 63C56 63 63 60 64 47C61 55 56 57 50 57C44 57 39 55 36 47Z" fill="${hair}" opacity=".85"/>` : ""}${front}
<path d="M41 40Q44 38.5 47 40M53 40Q56 38.5 59 40" stroke="${hair}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<circle cx="44" cy="45" r="1.5" fill="#2a2120"/><circle cx="56" cy="45" r="1.5" fill="#2a2120"/>
<path d="M49.5 47.5L48.5 51.5H51" stroke="#000" stroke-opacity=".18" stroke-width="1" fill="none"/>
<path d="M45.5 54.5Q50 57.5 54.5 54.5" stroke="#8a4b3c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${glasses ? `<g fill="none" stroke="#2b2b2b" stroke-width="1.2"><rect x="39" y="41.5" width="9.5" height="7" rx="3"/><rect x="51.5" y="41.5" width="9.5" height="7" rx="3"/><path d="M48.5 44.5H51.5"/></g>` : ""}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function uniqJson<T>(arr: T[]): T[] {
  return arr.filter(
    (x, k) =>
      arr.findIndex((y) => JSON.stringify(y) === JSON.stringify(x)) === k
  );
}

function getBank(
  fieldId: string,
  field: ResumeField,
  skillSuggest: Record<string, string[]>
): BankEntry {
  if (DATA.BANK[fieldId]) return DATA.BANK[fieldId];
  const m = DATA.BANK2[fieldId];
  const g = DATA.GROUP_DEF[DATA.GROUP_OF[fieldId]] || DATA.GROUP_DEF.biz;
  const fallbackSkills = (skillSuggest[fieldId] || []).slice(0, 3).join(", ");
  return {
    deg: m.deg || g.deg,
    ach: m.ach || g.ach,
    ft: m.ft,
    et: m.et,
    job: m.job,
    cert: m.cert,
    intern: [
      m.ft[0] + (field.basic ? " (Part-time)" : " Intern"),
      m.job[0]
        .split("\n")
        .slice(0, 2)
        .join("\n")
        .replace(/ (in|for|over) (the last )?\d+ (years?|months?)/g, "")
        .replace(/ for \d+ months/g, ""),
    ],
    proj: m.proj.map(([t, d]) => [
      t,
      field.basic ? "Sample Skill Centre" : fallbackSkills,
      d,
    ]),
  };
}

function getPools(
  fieldId: string,
  field: ResumeField,
  skillSuggest: Record<string, string[]>
) {
  const B = getBank(fieldId, field, skillSuggest);
  const K = DATA.KIT[fieldId] || { ft: [], et: [], pj: [], jb: [], ce: [] };
  const g = DATA.GROUP_OF[fieldId] || FIELD_GROUP_FALLBACK[fieldId] || "biz";
  const bullets = uniqJson([...B.job.flatMap((j) => j.split("\n")), ...K.jb]);
  return {
    B,
    g,
    ft: uniqJson([...B.ft, ...K.ft]),
    et: uniqJson([...B.et, ...K.et]),
    proj: [...K.pj, ...B.proj],
    bullets,
    certs: uniqJson([...B.cert, ...K.ce]),
    ach: uniqJson([...B.ach, ...(DATA.ACH_EXTRA[g] || DATA.ACH_EXTRA.biz)]),
    pex: DATA.PEX[g] || DATA.PEX.biz,
  };
}

export function buildFieldSamplesExact(
  fieldId: string,
  level: ExperienceLevel,
  fields: ResumeField[],
  skillSuggest: Record<string, string[]>,
  accents: readonly string[]
): SampleResumePreset[] {
  const field = fields.find((x) => x.id === fieldId) || fields[0];
  const fi = Math.max(0, fields.indexOf(field));
  const fr = level === "fresher";
  const basicF = Boolean(field.basic);
  const Pl = getPools(field.id, field, skillSuggest);
  const B = Pl.B;
  const PREM_AT = 10; // 3 free + 5 social + 2 app
  const TOTAL = 20; // 3 free + 5 social + 2 app + 10 premium

  const seenLooks = new Set<string>();

  return Array.from({ length: TOTAL }, (_, i): SampleResumePreset => {
    const prem = i >= PREM_AT;
    const seed = fi * 7919 + i * 104729 + (fr ? 0 : 15485863);
    const domIdx =
      basicF && DATA.BASIC_DOM[field.id]
        ? DATA.BASIC_DOM[field.id]
        : DATA.DOMAINS.map((_d, k) => k);
    const di = (k: number) =>
      DATA.DOMAINS[domIdx[(i * 7 + fi * 3 + (fr ? 0 : 5) + k) % domIdx.length]];
    const D = di(0);
    const D2 = di(11);
    const D3 = di(17);

    const name = DATA.ALL_NAMES[(fi * 11 + i + (fr ? 0 : 30)) % DATA.ALL_NAMES.length];
    const city = DATA.CITIES[(fi * 3 + i * 7) % DATA.CITIES.length];
    const town = city.split(",")[0];
    const coAt = (d: DomainItem, k: number) =>
      basicF && DATA.BASIC_DOM[field.id]
        ? `${d.co}, ${DATA.CITIES[(fi + i + k) % DATA.CITIES.length].split(",")[0]}`
        : d.co;
    const slug = name.toLowerCase().replace(/[^a-z]+/g, "");
    const tl = fr ? Pl.ft : Pl.et;
    const title = tl[(i + fi) % tl.length];
    const skills = shuffled(skillSuggest[field.id] || [], seed + 1).slice(
      0,
      (fr ? 8 : 10) + (prem ? 2 : 0)
    );
    const g = Pl.g;
    const portfolio =
      ["tech", "data", "qa"].includes(g) ||
      ["swdev", "datasci", "qa"].includes(field.id)
        ? `github.com/${slug}`
        : g === "design"
          ? `behance.net/${slug}`
          : "";

    const look = DATA.SAMPLE_LOOKS[i % DATA.SAMPLE_LOOKS.length];
    let template: TemplateId = look[0];
    let variant = look[1];
    let accent = accents[(look[2] + fi) % accents.length];
    let proId: ProTemplateId | null = null;
    let photo = "";

    if (template !== "classic" && (i * 7 + fi * 3) % 10 < (basicF ? 6 : 4)) {
      photo = avatarSVGExact(name, seed + 9);
    }

    const bl = shuffled(Pl.bullets, seed + 2);
    let tk = 0;
    const usedSig: Set<string>[] = [];
    const near = (l: string) => {
      const s1 = sigOf(l);
      return usedSig.some((s2) => {
        let c = 0;
        s1.forEach((w) => {
          if (s2.has(w)) c++;
        });
        return c >= 2;
      });
    };
    const take = (
      n: number,
      ok?: ((l: string) => boolean) | null,
      Dx: DomainItem = D
    ): string[] => {
      const out: string[] = [];
      for (const strict of [true, false]) {
        for (let k = 0; k < bl.length && out.length < n; k++) {
          if ((!ok || ok(bl[k])) && (!strict || !near(bl[k]))) {
            usedSig.push(sigOf(bl[k]));
            out.push(jit(fillT(bl[k], Dx), seed + 50 + tk++));
            bl.splice(k, 1);
            k--;
          }
        }
      }
      return out;
    };

    const projs = shuffled(Pl.proj, seed + 3).map(([t, tech, d], idx) => ({
      id: `p_${i}_${idx}`,
      title: titleC(fillT(t, D)),
      tech,
      link: "",
      desc: jit(fillT(d, D), seed + 7),
    }));
    const certs = shuffled(Pl.certs, seed + 4).filter(
      (c, k, arr) => arr.findIndex((d) => d[0] === c[0]) === k
    );
    const achs = shuffled(Pl.ach, seed + 5);
    const pex = shuffled(Pl.pex, seed + 6);
    const deg = B.deg[(i + fi) % B.deg.length];

    const internLines = (n: number, Dx: DomainItem = D3): string[] => {
      const x = [
        ...take(1, (l) => /\d/.test(l) && internOK(l), Dx),
        ...take(n, internOK, Dx),
      ]
        .slice(0, n)
        .map(scaleDown);
      return x.length ? x : take(n, null, Dx).map(scaleDown);
    };

    let languages = `English, Hindi${DATA.CITY_LANG[town] ? `, ${DATA.CITY_LANG[town]}` : ""}`;
    const sk = (k: number) => skills.slice(0, k).join(", ");

    let education: ResumeState["education"] = [];
    let experience: ResumeState["experience"] = [];
    let projects: ResumeState["projects"] = [];
    let internships: ResumeState["internships"] = [];
    let certItems: ResumeState["certs"] = [];
    let achievements = "";
    let summary = "";

    if (fr) {
      const endY = 2025 + (i % 2);
      const intern = {
        id: `int_${i}_0`,
        role: basicF
          ? `${Pl.ft[(i + 1) % Pl.ft.length]} (Part-time)`
          : i % 3 === 0
            ? B.intern[0]
            : `${tl[(i + 2) % tl.length].replace(/ (Intern|Trainee)$/, "")} Intern`,
        company: coAt(D3, 1),
        start: fmtDate(`${endY}-01`),
        end: fmtDate(`${endY}-${basicF ? "06" : "04"}`),
        desc: "",
      };

      if (basicF) {
        const sch = /ITI/.test(deg)
          ? `Sample Government ITI, ${town}`
          : /Diploma/.test(deg)
            ? `Sample Polytechnic, ${town}`
            : /^Class/.test(deg)
              ? schoolFor(city, i + fi)
              : `Sample Degree College, ${town}`;
        education = [
          {
            id: `ed_${i}_0`,
            degree: deg,
            school: sch,
            score: `${58 + ((i * 7 + fi) % 30)}%`,
            start: "",
            end: fmtDate(`${endY}-05`),
          },
        ];
        if (!/Class 10/.test(deg)) {
          education.push({
            id: `ed_${i}_1`,
            degree: "Class 10",
            school: `Sample High School, ${town} · ${boardFor(city, i)}`,
            score: `${60 + ((i * 3) % 28)}%`,
            start: "",
            end: fmtDate(`${endY - (/Class 12/.test(deg) ? 2 : 3)}-05`),
          });
        }
        intern.desc = internLines(2).join("\n");
        internships = [intern];
        projects = projs.slice(0, 2);
      } else {
        const coll = collegeFor(deg, i + fi);
        const xiiSchool = schoolFor(city, i + fi);
        const xiiBoard = boardFor(city, i + fi);
        education = [
          {
            id: `ed_${i}_0`,
            degree: deg,
            school: `Sample ${coll}, ${town}`,
            score: `${(6.8 + ((i * 3 + fi) % 10) * 0.25).toFixed(1)} CGPA`,
            start: fmtDate(`${endY - 3}-07`),
            end: fmtDate(`${endY}-06`),
          },
          {
            id: `ed_${i}_1`,
            degree: "Class XII",
            school: `${xiiSchool} · ${xiiBoard}`,
            score: `${72 + ((i * 5 + fi) % 24)}%`,
            start: "",
            end: fmtDate(`${endY - 3}-05`),
          },
          {
            id: `ed_${i}_2`,
            degree: "Class X",
            school: `${xiiSchool} · ${xiiBoard}`,
            score: `${75 + ((i * 7) % 22)}%`,
            start: "",
            end: fmtDate(`${endY - 5}-05`),
          },
        ];
        projects = projs.slice(0, 2).map((p) => ({
          ...p,
          link: portfolio.startsWith("github")
            ? `${portfolio}/${p.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`
            : "",
        }));
        if (i % 2 === 0 || prem) {
          intern.desc = i % 3 === 0 ? B.intern[1] : internLines(2).join("\n");
          internships = [intern];
        }
      }

      // Match fillToPage() step 2: append one extra line to the first project under 3 lines
      let pexUsed = false;
      projects = projects.map((p) => {
        if (pexUsed || !pex[0]) return p;
        const lineCount = p.desc.split("\n").filter(Boolean).length;
        if (lineCount < 3) {
          pexUsed = true;
          return { ...p, desc: `${p.desc}\n${pex[0]}` };
        }
        return p;
      });

      certItems = certs.slice(0, prem ? 2 : 1).map((c, k) => ({
        id: `c_${i}_${k}`,
        name: c[0],
        org: c[1],
        year: String(endY - 1 - k),
      }));
      achievements = achs.slice(0, prem ? 2 : 1).join("\n");

      const p0 = projects[0]?.title || "";
      const w = internships[0];
      const T = basicF
        ? [
            `Completed ${deg} with skills in ${sk(3)}. Worked as ${w.role.replace(/ \(Part-time\)/, "")} (part-time) and completed ${p0}. Looking for a ${title} role where I can learn quickly and grow with the company.`,
            `Hard-working ${deg} pass-out from ${town}. Trained in ${sk(2)} and worked part-time at ${w.company.split(",")[0]}. Looking for a ${title} job with a reliable team.`,
            `Punctual and polite ${title} with training in ${p0}. Good at ${sk(3)}. Ready to work in shifts and learn quickly.`,
            `${deg} with hands-on work as ${w.role.replace(/ \(Part-time\)/, "")} at ${w.company.split(",")[0]}. Skilled in ${sk(3)}. Looking for a stable ${title} job close to ${town}.`,
          ]
        : [
            `${deg} graduate with hands-on skills in ${sk(3)}. Completed ${projects.length} projects including ${p0}. Looking for an entry-level ${title} role where I can learn fast and add value from day one.`,
            `Recent ${deg} graduate skilled in ${sk(3)}. My ${p0}${/project$/i.test(p0) ? "" : " project"} gave me real practice with ${skills[0]}. I want to start my career as a ${title} and grow with a team that values quality work.`,
            `${title} fresher (${deg}) with strong basics in ${sk(3)}${certItems[0] ? ` and a certification in ${certItems[0].name}` : ""}. Keen to work on ${D.ind} products and learn from experienced teams.`,
            `${deg} pass-out with ${projects.length} hands-on projects${w ? ` and a ${w.role.replace(/ Intern$/, " internship")} at ${w.company}` : ""}. Comfortable with ${sk(3)}. Looking for a ${title} role where I can solve real problems.`,
          ];
      summary = T[(i + fi) % T.length];
      if (prem) summary += ` ${DATA.CLOSE_FR[(i + fi) % DATA.CLOSE_FR.length]}`;
      else if (summary.split(/\s+/).length < 24) {
        summary += ` ${DATA.CLOSE_FR[(i + fi + 2) % DATA.CLOSE_FR.length]}`;
      }
    } else {
      const yrs = 2 + ((i + fi) % 6);
      const curStart = 2026 - Math.max(1, Math.ceil(yrs / 2));
      const prevStart = 2026 - yrs;
      const mm = String(1 + ((i + fi) % 9)).padStart(2, "0");
      const b1 = take(prem ? 4 : 3, null, D);
      const b2 = take(prem ? 3 : 2, null, D2);
      experience = [
        {
          id: `ex_${i}_0`,
          role: title,
          company: coAt(D, 0),
          city: town,
          start: fmtDate(`${curStart}-${mm}`),
          end: "",
          current: true,
          desc: b1.join("\n"),
        },
        {
          id: `ex_${i}_1`,
          role: Pl.ft[(i + fi + 1) % Pl.ft.length],
          company: coAt(D2, 2),
          city: DATA.CITIES[(fi + i * 3 + 2) % DATA.CITIES.length].split(",")[0],
          start: fmtDate(`${prevStart}-07`),
          end: fmtDate(`${curStart}-${mm}`),
          current: false,
          desc: b2.join("\n"),
        },
      ];
      const sch = basicF
        ? /ITI/.test(deg)
          ? `Sample Government ITI, ${town}`
          : /^Class/.test(deg)
            ? schoolFor(city, i + fi)
            : `Sample College, ${town}`
        : `Sample ${collegeFor(deg, i + fi)}, ${DATA.CITIES[(fi + i * 4) % DATA.CITIES.length].split(",")[0]}`;
      education = [
        {
          id: `ed_${i}_0`,
          degree: deg,
          school: sch,
          score: `${62 + ((i * 7 + fi) % 26)}%`,
          start: basicF ? "" : fmtDate(`${prevStart - 3}-07`),
          end: fmtDate(`${prevStart}-05`),
        },
      ];
      certItems = certs.slice(0, prem ? 3 : 2).map((c, k) => ({
        id: `c_${i}_${k}`,
        name: c[0],
        org: c[1],
        year: String(2022 + k),
      }));
      if ((i % 3 === 1 || prem) && !basicF) projects = [projs[0]];
      if (basicF && prem) projects = [projs[0]];
      achievements = i % 2 || prem ? achs.slice(0, prem ? 2 : 1).join("\n") : "";
      const L1 = (b1[0] || "").replace(/\.$/, "");
      const L2 = (b2[0] || b1[1] || "").replace(/\.$/, "");
      const T = [
        `${title} with ${yrs}+ years of experience in ${sk(3)}. ${L1}. Looking for a role where I can take ownership and deliver measurable results.`,
        `${yrs}+ years as a ${title} in ${D.ind}. Strong in ${sk(3)}. Recent win: ${lcFirst(L1)}.`,
        `Results-focused ${title} with ${yrs} years across ${D.ind} and ${D2.ind}, strong in ${sk(2)}. ${L1}, and ${lcFirst(L2)}.`,
        `${title} (${yrs}+ years) known for clear communication and reliable delivery. Hands-on with ${sk(3)}; ${lcFirst(L1)}.`,
      ];
      summary = T[(i + fi) % T.length];
      if (prem) summary += ` ${DATA.CLOSE_EX[(i + fi) % DATA.CLOSE_EX.length]}`;
      else if (summary.split(/\s+/).length < 24) {
        summary += ` ${DATA.CLOSE_EX[(i + fi + 2) % DATA.CLOSE_EX.length]}`;
      }
    }

    const rk = DATA.RICH_SLOTS.indexOf(i);
    if (rk >= 0) {
      proId = PRO_T[(rk + fi) % PRO_T.length];
      template = PRO_BASE_TEMPLATE[proId];
      variant = 0;
      accent = DATA.PRO_AC[(rk * 3 + fi) % DATA.PRO_AC.length];
      if (proId !== "pserif" || (rk + fi) % 2 === 0) {
        photo = photo || avatarSVGExact(name, seed + 9);
      } else {
        photo = "";
      }
      const ln = languages.split(", ");
      languages = ln
        .map(
          (l, k) =>
            `${l} (${k === 0 ? "Fluent" : ln.length > 2 ? (k === 1 ? "Fluent" : "Native") : "Native"})`
        )
        .join(", ");
      if (achievements.split("\n").filter(Boolean).length < 3) {
        achievements = achs.slice(0, 3).join("\n");
      }
    }

    // Match uniqLooks() from HTML
    const palette = proId ? DATA.PRO_AC : accents;
    const lookKey = () =>
      `${proId || template}${variant}${accent}${photo ? "p" : ""}`;
    let n = 0;
    while (
      seenLooks.has(lookKey()) &&
      n < palette.length &&
      template !== "classic"
    ) {
      accent = palette[(palette.indexOf(accent) + 1) % palette.length];
      n++;
    }
    seenLooks.add(lookKey());

    // Match fillToPage() deterministic additions so all 20 sample cards fill A4 cleanly
    const hobbies = DATA.HOBBY_POOL[seed % DATA.HOBBY_POOL.length];

    // 1. Ensure 3 projects (and 4 for pro or sidebar layouts when available)
    const targetProjects = proId || template === "sidebar" ? 4 : 3;
    while (projects.length < targetProjects && projs[projects.length]) {
      const pNext = projs[projects.length];
      projects = [
        ...projects,
        {
          ...pNext,
          link:
            portfolio.startsWith("github") && !basicF
              ? `${portfolio}/${pNext.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`
              : "",
        },
      ];
    }

    // 2. Ensure at least 3 bullets per project using pex extras where available
    let pexIdx = 0;
    projects = projects.map((p) => {
      const lines = p.desc.split("\n").filter(Boolean);
      while (lines.length < 3 && pex[pexIdx]) {
        const extra = pex[pexIdx++];
        if (!lines.includes(extra)) lines.push(extra);
      }
      return { ...p, desc: lines.join("\n") };
    });

    // 3. Ensure internships fill the main column on non-basic fresher samples
    if (fr && !basicF) {
      const endY = 2025 + (i % 2);
      if (internships.length === 0) {
        internships = [
          {
            id: `int_${i}_fill_0`,
            role: `${tl[(i + 2) % tl.length].replace(/ (Intern|Trainee)$/, "")} Intern`,
            company: coAt(D3, 1),
            start: fmtDate(`${endY}-01`),
            end: fmtDate(`${endY}-04`),
            desc: internLines(2).join("\n"),
          },
        ];
      }
      if (template === "sidebar" && internships.length < 2) {
        internships = [
          ...internships,
          {
            id: `int_${i}_fill_1`,
            role: `${tl[(i + 3) % tl.length].replace(/ (Intern|Trainee)$/, "")} Trainee`,
            company: coAt(D2, 2),
            start: fmtDate(`${endY - 1}-06`),
            end: fmtDate(`${endY - 1}-09`),
            desc: internLines(2).join("\n"),
          },
        ];
      }
    }

    // 3b. For experienced samples, ensure fuller education (adds Class XII) and a 3rd role when helpful
    if (!fr && !basicF) {
      if (education.length < 2) {
        const endYear = 2026 - (2 + ((i + fi) % 6)) - 3;
        education = [
          ...education,
          {
            id: `ed_${i}_xii`,
            degree: "Class XII",
            school: `${schoolFor(city, i + fi)} · ${boardFor(city, i + fi)}`,
            score: `${78 + ((i * 5 + fi) % 18)}%`,
            start: "",
            end: fmtDate(`${endYear}-05`),
          },
        ];
      }
      if (experience.length < 3 && (template === "sidebar" || proId)) {
        const prev = experience[experience.length - 1];
        const prevStartYear = parseInt((prev?.start || "2020").slice(-4), 10) || 2020;
        experience = [
          ...experience,
          {
            id: `ex_${i}_2`,
            role: `${Pl.ft[(i + fi + 2) % Pl.ft.length].replace(/ (Intern|Trainee)$/, "")} Associate`,
            company: coAt(D3, 3),
            city: DATA.CITIES[(fi + i * 5 + 3) % DATA.CITIES.length].split(",")[0],
            start: fmtDate(`${Math.max(2016, prevStartYear - 2)}-07`),
            end: fmtDate(`${prevStartYear}-06`),
            current: false,
            desc: take(2, null, D3).join("\n"),
          },
        ];
      }
    }

    // 4. Fill certifications (3 for base, up to 4 for pro/sidebar layouts)
    const targetCerts = proId ? 4 : 3;
    if (certItems.length < targetCerts && certs.length > certItems.length) {
      const endYear = 2025 + (i % 2);
      while (certItems.length < targetCerts && certs[certItems.length]) {
        const k = certItems.length;
        const c = certs[k];
        certItems = [
          ...certItems,
          {
            id: `c_${i}_${k}`,
            name: c[0],
            org: c[1],
            year: String(endYear - k),
          },
        ];
      }
    }

    // 5. Fill achievements (3 for base, up to 6 for sidebar/pro layouts)
    const targetAch = template === "sidebar" ? 6 : proId ? 4 : 3;
    const achArr = achievements.split("\n").filter(Boolean);
    while (achArr.length < targetAch && achs[achArr.length]) {
      achArr.push(achs[achArr.length]);
    }
    const extraAchFallback = [
      "Mentored 5+ junior peers on best practices and project reviews",
      "Recognised for consistent on-time delivery and team collaboration",
      "Active contributor to open-source documentation and peer learning",
    ];
    let eai = 0;
    while (achArr.length < targetAch && extraAchFallback[eai]) {
      const cand = extraAchFallback[eai++];
      if (!achArr.includes(cand)) achArr.push(cand);
    }
    achievements = achArr.join("\n");

    const layoutVariant: ResumeLayoutVariant = proId
      ? PRO_VARIANT_MAP[proId]
      : template;
    const label = proId ? PRO_NAME[proId] : BASE_LABEL[template];

    const polishedSummary = fixA(summary);
    const polishedExp = experience.map((e) => ({
      ...e,
      desc: fixA(e.desc),
    }));
    const polishedInt = internships.map((e) => ({
      ...e,
      desc: fixA(e.desc),
    }));
    const polishedProj = projects.map((p) => ({
      ...p,
      title: fixA(p.title),
      desc: fixA(p.desc),
    }));
    const polishedAch = fixA(achievements);

    const resume: ResumeState = {
      field: field.id,
      level,
      step: 0,
      template,
      accent: template === "classic" && !proId ? "#111111" : accent,
      photo,
      showPhoto: Boolean(photo) && layoutVariant !== "classic",
      personal: {
        name,
        title,
        email: `${slug}@email.com`,
        phone: `+91 90000 ${String(10000 + fi * 100 + i).slice(-5)}`,
        city,
        linkedin: `linkedin.com/in/${slug}`,
        portfolio,
        summary: polishedSummary,
      },
      education,
      projects: polishedProj,
      internships: polishedInt,
      experience: polishedExp,
      certs: certItems,
      skills,
      languages,
      achievements: polishedAch,
      hobbies,
      jd: "",
    };

    return {
      id: `${field.id}_${level}_${i}`,
      fieldId: field.id,
      level,
      label,
      role: title,
      template,
      accent: template === "classic" && !proId ? "#111111" : accent,
      variant,
      layoutVariant,
      darkSidebar: layoutVariant === "darkSidebar",
      headerBand: layoutVariant === "headerBand",
      serif: layoutVariant === "serif",
      score: 100,
      avatarSeed: i,
      resume,
    };
  });
}
