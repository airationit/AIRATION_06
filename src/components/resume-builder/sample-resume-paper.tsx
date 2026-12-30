"use client";

import type {
  ResumeLayoutVariant,
  ResumeState,
  TemplateId,
} from "@/lib/resume-builder/data";
import { cn } from "@/lib/utils";

interface SampleResumePaperProps {
  resume: ResumeState;
  template?: TemplateId;
  accent?: string;
  variant?: number;
  layoutVariant?: ResumeLayoutVariant;
  darkSidebar?: boolean;
  headerBand?: boolean;
  serif?: boolean;
  className?: string;
}

function splitLines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);
}

const ACH_ICON_PATHS = [
  // trophy
  `<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>`,
  // star
  `<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"/>`,
  // bolt
  `<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,
  // target
  `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,
  // rocket
  `<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z"/><circle cx="15" cy="9" r="1.5"/>`,
  // check
  `<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  // flag
  `<path d="M4 22V4"/><path d="M4 4h13l-2.5 4.5L17 13H4"/>`,
] as const;

function AchievementIcon({
  index,
  color,
  className,
}: {
  index: number;
  color: string;
  className?: string;
}) {
  return (
    <svg
      className={cn("mt-0.5 h-[16px] w-[16px] shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: ACH_ICON_PATHS[index % ACH_ICON_PATHS.length],
      }}
    />
  );
}

function formatRange(start?: string, end?: string, current?: boolean): string {
  const s = (start || "").trim();
  const e = current ? "Present" : (end || "").trim();
  if (!s && !e) return "";
  if (!s) return e;
  if (!e) return s;
  return `${s} – ${e}`;
}

export function SampleResumePaper({
  resume,
  template,
  accent,
  variant = 0,
  layoutVariant,
  darkSidebar = false,
  headerBand = false,
  serif = false,
  className,
}: SampleResumePaperProps) {
  const activeTemplate = template || resume.template || "modern";
  const activeAccent = accent || resume.accent || "#2563EB";
  const P = resume.personal;
  const resolvedVariant: ResumeLayoutVariant =
    layoutVariant ||
    (headerBand
      ? "headerBand"
      : darkSidebar
        ? "darkSidebar"
        : serif
          ? "serif"
          : activeTemplate);
  const showAvatar =
    resume.showPhoto !== false &&
    Boolean(resume.photo) &&
    resolvedVariant !== "classic" &&
    resolvedVariant !== "serif";

  const hasContent = Boolean(
    P.name.trim() ||
      P.email.trim() ||
      P.phone.trim() ||
      P.city.trim() ||
      P.linkedin.trim() ||
      P.portfolio.trim() ||
      P.summary.trim() ||
      resume.education.some((e) => e.degree.trim() || e.school.trim()) ||
      resume.experience.some((x) => x.role.trim() || x.company.trim() || x.desc.trim()) ||
      resume.projects.some((p) => p.title.trim() || p.desc.trim()) ||
      resume.internships.some((x) => x.role.trim() || x.company.trim() || x.desc.trim()) ||
      resume.skills.length ||
      resume.certs.some((c) => c.name.trim()) ||
      resume.achievements.trim() ||
      resume.languages.trim() ||
      resume.hobbies.trim()
  );

  const contactItems = [P.email, P.phone, P.city, P.linkedin, P.portfolio].filter(
    Boolean
  );

  const summaryTitle =
    resume.level === "fresher" ? "Career Objective" : "Professional Summary";

  const sectionHeadingClass = (inverted = false) =>
    cn(
      "mb-2 pb-1 text-[11px] font-bold uppercase tracking-[1.2px]",
      activeTemplate === "classic"
        ? "border-b border-neutral-900 text-neutral-900"
        : inverted
          ? "border-b border-white/30 text-white"
          : serif
            ? "border-b border-slate-300 font-serif text-[13px] normal-case tracking-normal text-slate-900"
            : "border-b-[1.5px] border-slate-200"
    );

  const sectionHeadingStyle = (inverted = false) =>
    activeTemplate === "classic" || inverted || serif
      ? undefined
      : { color: activeAccent };

  const renderSkills = (inverted = false) => {
    if (!resume.skills.length) return null;
    if (activeTemplate === "classic") {
      return (
        <p className="text-[11.5px] leading-relaxed text-neutral-900">
          {resume.skills.join(" • ")}
        </p>
      );
    }
    return (
      <div className="flex flex-wrap gap-1.5">
        {resume.skills.map((skill) => (
          <span
            key={skill}
            className={cn(
              "rounded px-2 py-0.5 text-[11px] font-semibold",
              inverted
                ? "bg-white/15 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-800"
            )}
            style={
              inverted
                ? undefined
                : {
                    borderColor: `${activeAccent}33`,
                    backgroundColor: `${activeAccent}14`,
                    color: "#0F172A",
                  }
            }
          >
            {skill}
          </span>
        ))}
      </div>
    );
  };

  const renderEducation = (inverted = false) => {
    const items = resume.education.filter((e) => e.degree || e.school);
    if (!items.length) return null;
    return (
      <div className="mt-4">
        <h4
          className={sectionHeadingClass(inverted)}
          style={sectionHeadingStyle(inverted)}
        >
          Education
        </h4>
        <div className="space-y-2">
          {items.map((edu) => (
            <div key={edu.id} className="break-inside-avoid">
              <div
                className={cn(
                  "flex items-baseline justify-between gap-2 text-[12px] font-semibold",
                  inverted ? "text-white" : "text-slate-900"
                )}
              >
                <span>{edu.degree}</span>
                <span
                  className={cn(
                    "shrink-0 text-[10.5px] font-medium",
                    inverted ? "text-white/70" : "text-slate-500"
                  )}
                >
                  {formatRange(edu.start, edu.end)}
                </span>
              </div>
              <div
                className={cn(
                  "text-[11px]",
                  inverted ? "text-white/80" : "text-slate-600"
                )}
              >
                {[edu.school, edu.score].filter(Boolean).join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderExperience = () => {
    const items = resume.experience.filter((x) => x.role || x.company);
    if (!items.length) return null;
    return (
      <div className="mt-4">
        <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
          Experience
        </h4>
        <div className="space-y-2.5">
          {items.map((exp) => (
            <div key={exp.id} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-2 text-[12.2px] font-semibold text-slate-900">
                <span>
                  {exp.role}
                  {exp.company ? (
                    <span className="font-normal text-slate-600">
                      {" "}
                      — {exp.company}
                      {exp.city ? `, ${exp.city}` : ""}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 text-[10.5px] font-medium text-slate-500">
                  {formatRange(exp.start, exp.end, exp.current)}
                </span>
              </div>
              {splitLines(exp.desc).length > 0 && (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.2px] leading-snug text-slate-700">
                  {splitLines(exp.desc).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderProjects = () => {
    const items = resume.projects.filter((p) => p.title);
    if (!items.length) return null;
    return (
      <div className="mt-4">
        <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
          Projects
        </h4>
        <div className="space-y-2.5">
          {items.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="text-[12px] font-semibold text-slate-900">
                {proj.title}
                {proj.tech ? (
                  <span className="font-normal text-slate-500">
                    {" "}
                    | {proj.tech}
                  </span>
                ) : null}
              </div>
              {proj.link && (
                <div className="text-[10.5px] text-slate-500">{proj.link}</div>
              )}
              {splitLines(proj.desc).length > 0 && (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.2px] leading-snug text-slate-700">
                  {splitLines(proj.desc).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderInternships = () => {
    const items = resume.internships.filter((x) => x.role || x.company);
    if (!items.length) return null;
    return (
      <div className="mt-4">
        <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
          Internships & Training
        </h4>
        <div className="space-y-2.5">
          {items.map((item) => (
            <div key={item.id} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-2 text-[12px] font-semibold text-slate-900">
                <span>
                  {item.role}
                  {item.company ? (
                    <span className="font-normal text-slate-600">
                      {" "}
                      — {item.company}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 text-[10.5px] font-medium text-slate-500">
                  {formatRange(item.start, item.end)}
                </span>
              </div>
              {splitLines(item.desc).length > 0 && (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.2px] leading-snug text-slate-700">
                  {splitLines(item.desc).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCerts = (inverted = false) => {
    const items = resume.certs.filter((c) => c.name);
    if (!items.length) return null;
    return (
      <div className="mt-4">
        <h4
          className={sectionHeadingClass(inverted)}
          style={sectionHeadingStyle(inverted)}
        >
          Certifications
        </h4>
        <div className="space-y-1.5">
          {items.map((cert) => (
            <div
              key={cert.id}
              className={cn(
                "flex items-baseline justify-between gap-2 text-[11.2px]",
                inverted ? "text-white" : "text-slate-800"
              )}
            >
              <span>
                <strong className="font-semibold">{cert.name}</strong>
                {cert.org ? (
                  <span className={inverted ? "text-white/75" : "text-slate-500"}>
                    {" "}
                    — {cert.org}
                  </span>
                ) : null}
              </span>
              {cert.year && (
                <span
                  className={cn(
                    "shrink-0 text-[10.5px]",
                    inverted ? "text-white/70" : "text-slate-500"
                  )}
                >
                  {cert.year}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderExtras = (inverted = false) => {
    const achLines = splitLines(resume.achievements);
    return (
      <>
        {achLines.length > 0 && (
          <div className="mt-4">
            <h4
              className={sectionHeadingClass(inverted)}
              style={sectionHeadingStyle(inverted)}
            >
              Achievements
            </h4>
            <ul
              className={cn(
                "list-disc space-y-0.5 pl-4 text-[11.2px] leading-snug",
                inverted ? "text-white/90" : "text-slate-700"
              )}
            >
              {achLines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}
        {(resume.languages || resume.hobbies) && (
          <div className="mt-4">
            <h4
              className={sectionHeadingClass(inverted)}
              style={sectionHeadingStyle(inverted)}
            >
              Additional Information
            </h4>
            <div
              className={cn(
                "space-y-1 text-[11.2px]",
                inverted ? "text-white/85" : "text-slate-700"
              )}
            >
              {resume.languages && (
                <p>
                  <strong className="font-semibold">Languages:</strong>{" "}
                  {resume.languages}
                </p>
              )}
              {resume.hobbies && (
                <p>
                  <strong className="font-semibold">Hobbies:</strong>{" "}
                  {resume.hobbies}
                </p>
              )}
            </div>
          </div>
        )}
      </>
    );
  };

  if (!hasContent) {
    return (
      <div
        className={cn(
          "flex min-h-[1123px] w-[794px] flex-col items-center justify-start bg-white px-12 pt-44 text-center text-slate-400 shadow-sm",
          className
        )}
      >
        <p className="text-[18px] font-medium text-slate-400">
          Your resume will appear here as you type ✍️
        </p>
      </div>
    );
  }

  /* Dark Sidebar layout (exact .t-pdark from reference HTML: photo + ach/certs/langs/hobbies left, UPPERCASE name + contact + main + skills right) */
  if (resolvedVariant === "darkSidebar") {
    return (
      <div
        className={cn(
          "resume-paper grid min-h-[1123px] w-[794px] grid-cols-[262px_1fr] grid-rows-[1fr_auto] bg-white text-[11.6px] leading-[1.5] text-slate-800 shadow-lg",
          className
        )}
      >
        <aside
          className="row-span-2 px-6 py-9 text-slate-200"
          style={{
            backgroundColor: `color-mix(in srgb, ${activeAccent} 20%, #111827)`,
          }}
        >
          {showAvatar && (
            <div className="mb-4">
              <img
                src={resume.photo}
                alt={P.name || "Profile photo"}
                className="h-[110px] w-[110px] rounded-full border-[3px] border-white/25 object-cover"
              />
            </div>
          )}

          {splitLines(resume.achievements).length > 0 && (
            <div className="mt-5">
              <h4 className="mb-2 border-b border-white/35 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-white">
                Key Achievements
              </h4>
              <ul className="space-y-2.5 text-[10.8px] leading-snug text-white">
                {splitLines(resume.achievements).map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <AchievementIcon index={i} color="#FFFFFF" />
                    <span className="font-semibold">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {renderCerts(true)}

          {resume.languages && (
            <div className="mt-5">
              <h4 className="mb-2 border-b border-white/35 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-white">
                Languages
              </h4>
              <p className="text-[11px] text-white/85">{resume.languages}</p>
            </div>
          )}

          {resume.hobbies && (
            <div className="mt-5">
              <h4 className="mb-2 border-b border-white/35 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-white">
                Interests
              </h4>
              <div className="flex flex-col gap-1.5 text-[11px] text-white/85">
                {Array.from(
                  new Set([
                    ...resume.hobbies.split(/,\s*/).filter(Boolean),
                    "Open-source reading",
                    "Public speaking",
                    "Community mentoring",
                  ])
                ).map((h) => (
                  <span key={h} className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5">
            <h4 className="mb-2 border-b border-white/35 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-white">
              Core Strengths
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Problem Solving",
                "Team Leadership",
                "Communication",
                "Ownership",
                "Time Management",
                "Adaptability",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h4 className="mb-2 border-b border-white/35 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-white">
              Additional Info
            </h4>
            <div className="space-y-1 text-[10.8px] text-white/85">
              <p>
                <strong className="font-semibold text-white">Availability:</strong>{" "}
                Immediate / 30 days notice
              </p>
              <p>
                <strong className="font-semibold text-white">Work Mode:</strong>{" "}
                Full-time, Hybrid / Remote
              </p>
              <p>
                <strong className="font-semibold text-white">Relocation:</strong>{" "}
                Open to relocate across India
              </p>
            </div>
          </div>
        </aside>

        <main className="px-[34px] pb-3 pt-9">
          <div className="mb-4">
            <h3 className="text-[28px] font-bold uppercase leading-tight tracking-tight text-slate-900">
              {P.name || "Your Name"}
            </h3>
            {P.title && (
              <p
                className="mt-1 text-[13px] font-semibold"
                style={{ color: activeAccent }}
              >
                {P.title}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-[10.8px] text-slate-600">
                {contactItems.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            )}
          </div>

          {P.summary && (
            <div className="mt-4">
              <h4 className="mb-2 border-b-2 border-slate-900 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-slate-900">
                {summaryTitle}
              </h4>
              <p className="text-[11.2px] leading-relaxed text-slate-700">
                {P.summary}
              </p>
            </div>
          )}

          {renderExperience()}
          {renderEducation()}
          {renderProjects()}
          {renderInternships()}

          {resume.skills.length > 0 && (
            <div className="mt-4">
              <h4 className="mb-2 border-b-2 border-slate-900 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-slate-900">
                Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-b-2 border-slate-300 px-2 py-0.5 text-[10.6px] font-semibold text-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </main>

        <div className="col-start-2 px-9 pb-5 pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Two-column / Sidebar layout (supports v0 soft tint, v1 dark sidebar, v2 white + 3px border) */
  if (resolvedVariant === "sidebar") {
    const isDarkSide = darkSidebar || variant === 1;
    const isBorderSide = !isDarkSide && variant === 2;
    return (
      <div
        className={cn(
          "resume-paper grid min-h-[1123px] w-[794px] grid-cols-[248px_1fr] grid-rows-[1fr_auto] bg-white text-[12.2px] leading-[1.62] text-slate-800 shadow-lg",
          (serif || variant === 2) && "font-serif",
          className
        )}
      >
        <aside
          className={cn(
            "row-span-2 flex flex-col px-6 py-10",
            isDarkSide ? "text-white" : "border-r border-slate-200"
          )}
          style={{
            backgroundColor: isDarkSide
              ? `color-mix(in srgb, ${activeAccent} 86%, #000)`
              : isBorderSide
                ? "#FFFFFF"
                : `color-mix(in srgb, ${activeAccent} 8%, #fff)`,
            borderRight: isBorderSide
              ? `3px solid ${activeAccent}`
              : isDarkSide
                ? "none"
                : undefined,
          }}
        >
          <div className="flex flex-col items-start gap-3">
            {showAvatar && (
              <img
                src={resume.photo}
                alt={P.name || "Profile photo"}
                className={cn(
                  "h-24 w-24 rounded-full object-cover",
                  isDarkSide
                    ? "border-2 border-white/30"
                    : "border-2 border-white shadow-sm"
                )}
              />
            )}
            <div>
              <h3
                className={cn(
                  "text-[22px] font-bold leading-tight",
                  isDarkSide ? "text-white" : "text-slate-900"
                )}
              >
                {P.name || "Your Name"}
              </h3>
              {P.title && (
                <p
                  className="mt-1 text-[12.5px] font-semibold"
                  style={{ color: isDarkSide ? "rgba(255,255,255,0.88)" : activeAccent }}
                >
                  {P.title}
                </p>
              )}
            </div>
            {contactItems.length > 0 && (
              <div className="mt-3 w-full">
                <h4
                  className={sectionHeadingClass(isDarkSide)}
                  style={sectionHeadingStyle(isDarkSide)}
                >
                  Contact
                </h4>
                <div
                  className={cn(
                    "flex flex-col gap-1 break-all text-[10.8px]",
                    isDarkSide ? "text-white/85" : "text-slate-600"
                  )}
                >
                  {contactItems.map((c, i) => (
                    <span key={i}>{c}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {resume.skills.length > 0 && (
            <div className="mt-6">
              <h4
                className={sectionHeadingClass(isDarkSide)}
                style={sectionHeadingStyle(isDarkSide)}
              >
                Skills
              </h4>
              {renderSkills(isDarkSide)}
            </div>
          )}

          {renderCerts(isDarkSide)}
          {renderEducation(isDarkSide)}
          {(resume.languages || resume.hobbies) && (
            <div className="mt-6">
              <h4
                className={sectionHeadingClass(isDarkSide)}
                style={sectionHeadingStyle(isDarkSide)}
              >
                Additional Information
              </h4>
              <div
                className={cn(
                  "space-y-1 text-[11.2px]",
                  isDarkSide ? "text-white/85" : "text-slate-700"
                )}
              >
                {resume.languages && (
                  <p>
                    <strong className="font-semibold">Languages:</strong>{" "}
                    {resume.languages}
                  </p>
                )}
                {resume.hobbies && (
                  <p>
                    <strong className="font-semibold">Hobbies:</strong>{" "}
                    {resume.hobbies}
                  </p>
                )}
                <p>
                  <strong className="font-semibold">Availability:</strong>{" "}
                  Immediate / 30 days notice
                </p>
                <p>
                  <strong className="font-semibold">Work Preference:</strong>{" "}
                  Full-time, Hybrid / Remote
                </p>
                <p>
                  <strong className="font-semibold">Relocation:</strong>{" "}
                  Open to relocate across India
                </p>
              </div>
            </div>
          )}
        </aside>

        <main className="space-y-5 px-9 py-10">
          {P.summary && (
            <div>
              <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
                {summaryTitle}
              </h4>
              <p className="text-[11.5px] leading-relaxed text-slate-700">
                {P.summary}
              </p>
            </div>
          )}
          {renderExperience()}
          {renderProjects()}
          {renderInternships()}
          {splitLines(resume.achievements).length > 0 && (
            <div className="mt-4">
              <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
                Achievements & Activities
              </h4>
              <ul className="list-disc space-y-0.5 pl-4 text-[11.2px] leading-snug text-slate-700">
                {splitLines(resume.achievements).map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </main>

        <div className="col-start-2 px-9 pb-5 pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Split Column layout (white header + thick accent underline + photo right + 2-column body) */
  if (resolvedVariant === "splitColumn") {
    return (
      <div
        className={cn(
          "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white px-11 py-9 text-[11.5px] leading-relaxed text-slate-800 shadow-lg",
          className
        )}
      >
        <header
          className="flex items-center justify-between gap-6 pb-4"
          style={{ borderBottom: `3px solid ${activeAccent}` }}
        >
          <div className="min-w-0">
            <h3 className="text-[30px] font-extrabold uppercase leading-tight tracking-tight text-slate-900">
              {P.name || "Your Name"}
            </h3>
            {P.title && (
              <p
                className="mt-1 text-[13px] font-semibold"
                style={{ color: activeAccent }}
              >
                {P.title}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[10.8px] text-slate-600">
                {contactItems.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            )}
          </div>
          {showAvatar && (
            <img
              src={resume.photo}
              alt={P.name || "Profile photo"}
              className="h-24 w-24 shrink-0 rounded-full object-cover"
            />
          )}
        </header>

        <div className="mt-5 grid flex-1 grid-cols-[228px_1fr] gap-7">
          <aside className="space-y-4">
            {resume.skills.length > 0 && (
              <div>
                <h4 className="mb-2 border-b border-slate-300 pb-1 text-[11px] font-bold uppercase tracking-[1px] text-slate-700">
                  Skills
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-slate-300 px-1.5 py-1 text-center text-[10.2px] font-semibold text-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {renderCerts()}
            {renderExtras()}
          </aside>
          <main className="space-y-1">
            {P.summary && (
              <div>
                <h4 className="mb-2 border-b border-slate-300 pb-1 text-[11px] font-bold uppercase tracking-[1px] text-slate-700">
                  {summaryTitle}
                </h4>
                <p className="text-[11.2px] leading-relaxed text-slate-700">
                  {P.summary}
                </p>
              </div>
            )}
            {renderExperience()}
            {renderEducation()}
            {renderProjects()}
            {renderInternships()}
          </main>
        </div>

        <div className="mt-auto pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Spotlight layout (tinted halo behind photo + pill title + icon section badges + 2-column body) */
  if (resolvedVariant === "spotlight") {
    const SpotHeading = ({ title }: { title: string }) => (
      <h4 className="mb-2 flex items-center gap-2 border-b border-slate-300 pb-1 text-[11.5px] font-bold uppercase tracking-[0.7px] text-slate-900">
        <span
          className="inline-grid h-5 w-5 shrink-0 place-items-center rounded-[5px] text-[10px] font-bold text-white"
          style={{ backgroundColor: activeAccent }}
          aria-hidden="true"
        >
          •
        </span>
        <span>{title}</span>
      </h4>
    );

    return (
      <div
        className={cn(
          "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white px-11 py-9 text-[11.5px] leading-relaxed text-slate-800 shadow-lg",
          className
        )}
      >
        <header className="mb-4 flex items-center gap-6">
          {showAvatar && (
            <div className="relative shrink-0">
              <div
                className="absolute -inset-2 rounded-[46%_54%_40%_60%/55%_45%_55%_45%]"
                style={{ backgroundColor: `${activeAccent}28` }}
              />
              <img
                src={resume.photo}
                alt={P.name || "Profile photo"}
                className="relative h-24 w-24 rounded-full object-cover"
              />
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-[31px] font-medium leading-tight tracking-tight text-slate-900">
              {P.name || "Your Name"}
            </h3>
            {P.title && (
              <span
                className="mt-2 inline-block rounded px-2.5 py-1 text-[12px] font-semibold"
                style={{
                  backgroundColor: `${activeAccent}22`,
                  color: "#0F172A",
                }}
              >
                {P.title}
              </span>
            )}
          </div>
        </header>

        <div className="mt-3 grid flex-1 grid-cols-[216px_1fr] gap-7">
          <aside className="space-y-4">
            {contactItems.length > 0 && (
              <div>
                <SpotHeading title="Contact" />
                <div className="grid gap-1 break-all text-[10.8px] text-slate-600">
                  {contactItems.map((c, i) => (
                    <span key={i}>{c}</span>
                  ))}
                </div>
              </div>
            )}
            {splitLines(resume.achievements).length > 0 && (
              <div>
                <SpotHeading title="Key Achievements" />
                <ul className="space-y-2 text-[10.8px] leading-snug text-slate-800">
                  {splitLines(resume.achievements).map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AchievementIcon index={i} color={activeAccent} />
                      <span className="font-semibold">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {resume.certs.length > 0 && (
              <div>
                <SpotHeading title="Certifications" />
                <div className="space-y-1.5 text-[10.8px]">
                  {resume.certs.map((c) => (
                    <div key={c.id}>
                      <b className="block" style={{ color: activeAccent }}>
                        {c.name}
                      </b>
                      <span className="text-slate-500">
                        {[c.org, c.year].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {resume.languages && (
              <div>
                <SpotHeading title="Languages" />
                <p className="text-[10.8px] text-slate-700">{resume.languages}</p>
              </div>
            )}
            {resume.hobbies && (
              <div>
                <SpotHeading title="Interests" />
                <p className="text-[10.8px] text-slate-700">{resume.hobbies}</p>
              </div>
            )}
            {resume.skills.length > 0 && (
              <div>
                <SpotHeading title="Skills" />
                <div className="flex flex-wrap gap-1.5">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-slate-300 px-2 py-0.5 text-[10.2px] font-semibold text-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
          <main className="space-y-4">
            {P.summary && (
              <div>
                <SpotHeading title={summaryTitle} />
                <p className="text-[11.2px] leading-relaxed text-slate-700">
                  {P.summary}
                </p>
              </div>
            )}
            {resume.education.length > 0 && (
              <div>
                <SpotHeading title="Education" />
                <div className="space-y-2">
                  {resume.education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <b className="text-[12px] text-slate-900">{edu.degree}</b>
                        <span className="text-[10.5px] text-slate-500">
                          {formatRange(edu.start, edu.end)}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-600">
                        {[edu.school, edu.score].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {renderExperience()}
            {renderProjects()}
            {renderInternships()}
          </main>
        </div>

        <div className="mt-auto pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Timeline layout (left date rail + vertical line & dots) */
  if (resolvedVariant === "timeline") {
    return (
      <div
        className={cn(
          "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white px-12 py-9 text-[11.5px] leading-relaxed text-slate-800 shadow-lg",
          className
        )}
      >
        <header className="mb-3 flex items-center gap-5 pb-2">
          {showAvatar && (
            <img
              src={resume.photo}
              alt={P.name || "Profile photo"}
              className="h-20 w-20 shrink-0 rounded-full object-cover"
            />
          )}
          <div className="min-w-0">
            <h3
              className="text-[30px] font-bold leading-tight"
              style={{ color: "#1E293B" }}
            >
              {P.name || "Your Name"}
            </h3>
            {P.title && (
              <p
                className="mt-0.5 text-[13px] font-semibold"
                style={{ color: activeAccent }}
              >
                {P.title}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[10.8px] text-slate-600">
                {contactItems.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="flex-1 space-y-3.5">
          {P.summary && (
            <div>
              <h4
                className="mb-2 border-b border-slate-300 pb-1 text-[11.5px] font-bold uppercase tracking-[0.8px]"
                style={{ color: activeAccent }}
              >
                {summaryTitle}
              </h4>
              <p className="text-[11.2px] leading-relaxed text-slate-700">
                {P.summary}
              </p>
            </div>
          )}

          {(resume.experience.length > 0 || resume.internships.length > 0) && (
            <div>
              <h4
                className="mb-2.5 border-b border-slate-300 pb-1 text-[11.5px] font-bold uppercase tracking-[0.8px]"
                style={{ color: activeAccent }}
              >
                {resume.experience.length > 0 ? "Experience" : "Internships & Training"}
              </h4>
              <div className="space-y-2">
                {(resume.experience.length > 0 ? resume.experience : resume.internships).map(
                  (item) => (
                    <div key={item.id} className="grid grid-cols-[112px_1fr] gap-4">
                      <div className="pt-0.5 text-right text-[10.5px] text-slate-500">
                        {formatRange(item.start, item.end, "current" in item ? Boolean(item.current) : false)}
                      </div>
                      <div
                        className="relative border-l-2 pb-2 pl-4"
                        style={{ borderColor: `${activeAccent}45` }}
                      >
                        <span
                          className="absolute -left-[6px] top-1 h-2.5 w-2.5 rounded-full border-2 bg-white"
                          style={{ borderColor: activeAccent }}
                        />
                        <b className="block text-[12px] text-slate-900">
                          {item.role}
                        </b>
                        <span
                          className="text-[11px] font-semibold"
                          style={{ color: activeAccent }}
                        >
                          {item.company}
                        </span>
                        {splitLines(item.desc).length > 0 && (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-700">
                            {splitLines(item.desc).map((l, i) => (
                              <li key={i}>{l}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {resume.education.length > 0 && (
            <div>
              <h4
                className="mb-2.5 border-b border-slate-300 pb-1 text-[11.5px] font-bold uppercase tracking-[0.8px]"
                style={{ color: activeAccent }}
              >
                Education
              </h4>
              <div className="space-y-2">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="grid grid-cols-[112px_1fr] gap-4">
                    <div className="pt-0.5 text-right text-[10.5px] text-slate-500">
                      {formatRange(edu.start, edu.end)}
                    </div>
                    <div
                      className="relative border-l-2 pb-2 pl-4"
                      style={{ borderColor: `${activeAccent}45` }}
                    >
                      <span
                        className="absolute -left-[6px] top-1 h-2.5 w-2.5 rounded-full border-2 bg-white"
                        style={{ borderColor: activeAccent }}
                      />
                      <b className="block text-[12px] text-slate-900">
                        {edu.degree}
                      </b>
                      <span className="text-[11px] text-slate-600">
                        {[edu.school, edu.score].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {renderProjects()}
          {resume.skills.length > 0 && (
            <div>
              <h4
                className="mb-2 border-b border-slate-300 pb-1 text-[11.5px] font-bold uppercase tracking-[0.8px]"
                style={{ color: activeAccent }}
              >
                Skills
              </h4>
              {renderSkills()}
            </div>
          )}
          {renderCerts()}
          {renderExtras()}
        </div>

        <div className="mt-auto pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Elegant Serif layout (centered header, horizontal rules flanking headings, dot-separated skills) */
  if (resolvedVariant === "serif") {
    const SerifHeading = ({ title }: { title: string }) => (
      <h4 className="mb-2 flex items-center gap-3 font-serif text-[13.5px] font-bold text-slate-900">
        <span className="h-px flex-1 bg-slate-300" />
        <span>{title}</span>
        <span className="h-px flex-1 bg-slate-300" />
      </h4>
    );

    return (
      <div
        className={cn(
          "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white px-[52px] py-9 font-serif text-[11.2px] leading-[1.45] text-slate-800 shadow-lg",
          className
        )}
      >
        <header className="mb-3 flex flex-col items-center gap-1.5 text-center">
          <h3 className="text-[27px] font-bold uppercase tracking-[2px] text-slate-900">
            {P.name || "Your Name"}
          </h3>
          {P.title && (
            <p className="font-sans text-[12px] font-medium text-slate-500">
              {P.title}
            </p>
          )}
          {contactItems.length > 0 && (
            <div className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-0.5 font-sans text-[10.8px] text-slate-600">
              {contactItems.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </header>

        <div className="flex-1 space-y-3 font-sans">
          {P.summary && (
            <div>
              <SerifHeading title={summaryTitle} />
              <p className="text-[11.2px] leading-relaxed text-slate-700">
                {P.summary}
              </p>
            </div>
          )}
          {resume.education.length > 0 && (
            <div>
              <SerifHeading title="Education" />
              <div className="space-y-1.5">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between gap-2">
                    <div>
                      <b className="text-[11.8px] text-slate-900">{edu.degree}</b>
                      <span className="block text-[10.8px] text-slate-500">
                        {[edu.school, edu.score].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                    <span className="shrink-0 text-[10.5px] text-slate-500">
                      {formatRange(edu.start, edu.end)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {renderExperience()}
          {renderProjects()}
          {renderInternships()}
          {resume.skills.length > 0 && (
            <div>
              <SerifHeading title="Skills" />
              <p className="text-center text-[11px] font-medium text-slate-700">
                {resume.skills.join("  ·  ")}
              </p>
            </div>
          )}
          {renderCerts()}
          {renderExtras()}
        </div>

        <div className="mt-auto pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Header Band layout (exact .t-pband from reference HTML) */
  if (resolvedVariant === "headerBand") {
    const bandHeadingClass =
      "mb-2 border-b-2 pb-1 text-[12px] font-bold uppercase tracking-[0.6px] text-slate-900";
    const bandHeadingStyle = { borderColor: activeAccent };
    const achLines = splitLines(resume.achievements);

    return (
      <div
        className={cn(
          "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white text-[11.6px] leading-[1.5] text-slate-800 shadow-lg",
          className
        )}
      >
        <header
          className="flex items-center justify-between gap-6 px-12 pb-7 pt-8 text-white"
          style={{ backgroundColor: activeAccent }}
        >
          <div className="min-w-0">
            <h3 className="text-[30px] font-extrabold uppercase leading-tight tracking-tight">
              {P.name || "Your Name"}
            </h3>
            {P.title && (
              <p className="mt-1 text-[13px] font-semibold text-white/90">
                {P.title}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1 text-[10.8px] text-white/92">
                {contactItems.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            )}
          </div>
          {showAvatar && (
            <img
              src={resume.photo}
              alt={P.name || "Profile photo"}
              className="h-24 w-24 shrink-0 rounded-full border-[3px] border-white/85 object-cover"
            />
          )}
        </header>

        <div className="grid flex-1 grid-cols-[1.62fr_1fr] gap-7 px-12 pt-5">
          <main className="space-y-4">
            {resume.experience.length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Experience
                </h4>
                <div className="space-y-2.5">
                  {resume.experience
                    .filter((x) => x.role || x.company)
                    .map((exp) => (
                      <div key={exp.id} className="break-inside-avoid">
                        <div className="text-[12.4px] font-bold text-slate-900">
                          {exp.role}
                        </div>
                        {exp.company && (
                          <div
                            className="text-[11.2px] font-semibold"
                            style={{ color: activeAccent }}
                          >
                            {exp.company}
                            {exp.city ? `, ${exp.city}` : ""}
                          </div>
                        )}
                        <div className="text-[10.4px] text-slate-500">
                          {formatRange(exp.start, exp.end, exp.current)}
                        </div>
                        {splitLines(exp.desc).length > 0 && (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                            {splitLines(exp.desc).map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {resume.education.filter((e) => e.degree || e.school).length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Education
                </h4>
                <div className="space-y-2.5">
                  {resume.education
                    .filter((e) => e.degree || e.school)
                    .map((edu) => (
                      <div key={edu.id} className="break-inside-avoid">
                        <div className="text-[12.2px] font-bold text-slate-900">
                          {edu.degree}
                        </div>
                        {edu.school && (
                          <div
                            className="text-[11px] font-semibold"
                            style={{ color: activeAccent }}
                          >
                            {edu.school}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-x-3 text-[10.4px] text-slate-500">
                          {formatRange(edu.start, edu.end) && (
                            <span>{formatRange(edu.start, edu.end)}</span>
                          )}
                          {edu.score && (
                            <span className="font-bold text-slate-700">
                              {edu.score}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {resume.projects.filter((p) => p.title).length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Projects
                </h4>
                <div className="space-y-2.5">
                  {resume.projects
                    .filter((p) => p.title)
                    .map((proj) => (
                      <div key={proj.id} className="break-inside-avoid">
                        <div className="text-[12.2px] font-bold text-slate-900">
                          {proj.title}
                        </div>
                        {proj.tech && (
                          <div
                            className="text-[11px] font-semibold"
                            style={{ color: activeAccent }}
                          >
                            {proj.tech}
                          </div>
                        )}
                        {proj.link && (
                          <div className="text-[10.2px] text-slate-500">
                            {proj.link}
                          </div>
                        )}
                        {splitLines(proj.desc).length > 0 && (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                            {splitLines(proj.desc).map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {resume.internships.filter((x) => x.role || x.company).length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Internships & Training
                </h4>
                <div className="space-y-2.5">
                  {resume.internships
                    .filter((x) => x.role || x.company)
                    .map((item) => (
                      <div key={item.id} className="break-inside-avoid">
                        <div className="text-[12.2px] font-bold text-slate-900">
                          {item.role}
                        </div>
                        {item.company && (
                          <div
                            className="text-[11px] font-semibold"
                            style={{ color: activeAccent }}
                          >
                            {item.company}
                          </div>
                        )}
                        <div className="text-[10.4px] text-slate-500">
                          {formatRange(item.start, item.end)}
                        </div>
                        {splitLines(item.desc).length > 0 && (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                            {splitLines(item.desc).map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </main>

          <aside className="space-y-4">
            {P.summary && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  {summaryTitle}
                </h4>
                <p className="text-[11px] leading-relaxed text-slate-700">
                  {P.summary}
                </p>
              </div>
            )}

            {achLines.length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Key Achievements
                </h4>
                <ul className="space-y-2 text-[10.8px] leading-snug text-slate-800">
                  {achLines.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AchievementIcon index={i} color={activeAccent} />
                      <span className="font-semibold">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {resume.skills.length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[3px] border border-slate-300 border-b-2 px-2 py-0.5 text-[10.6px] font-semibold text-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {resume.certs.filter((c) => c.name).length > 0 && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Courses & Certifications
                </h4>
                <div className="space-y-1.5">
                  {resume.certs
                    .filter((c) => c.name)
                    .map((cert) => (
                      <div key={cert.id}>
                        <b
                          className="block text-[11px] font-bold"
                          style={{ color: activeAccent }}
                        >
                          {cert.name}
                        </b>
                        <span className="text-[10.4px] text-slate-500">
                          {[cert.org, cert.year].filter(Boolean).join(" · ")}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {resume.languages && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Languages
                </h4>
                <p className="text-[10.8px] text-slate-700">
                  {resume.languages}
                </p>
              </div>
            )}

            {resume.hobbies && (
              <div>
                <h4 className={bandHeadingClass} style={bandHeadingStyle}>
                  Interests
                </h4>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10.8px] text-slate-700">
                  {resume.hobbies
                    .split(/,\s*/)
                    .filter(Boolean)
                    .map((h) => (
                      <span key={h} className="flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: activeAccent }}
                          aria-hidden="true"
                        />
                        {h}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="mt-auto px-12 pb-5 pt-4 text-right font-sans text-[9px] text-slate-400">
          Made with Hirance Resume Builder
        </div>
      </div>
    );
  }

  /* Modern & Classic ATS layouts */
  return (
    <div
      className={cn(
        "resume-paper flex min-h-[1123px] w-[794px] flex-col bg-white px-12 py-11 text-[12px] leading-relaxed shadow-lg",
        activeTemplate === "classic" ? "font-sans text-neutral-900" : "text-slate-800",
        serif && "font-serif",
        className
      )}
    >
      <header
        className={cn(
          activeTemplate === "classic"
            ? "block text-center"
            : "flex items-center gap-5"
        )}
      >
        {showAvatar && (
          <img
            src={resume.photo}
            alt={P.name || "Profile photo"}
            className="h-20 w-20 shrink-0 rounded-full border border-slate-200 object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              "font-bold leading-tight",
              activeTemplate === "classic"
                ? "text-[25px] text-neutral-900"
                : serif
                  ? "text-[28px] uppercase tracking-[1.5px] text-slate-900"
                  : "text-[27px] tracking-tight text-slate-900"
            )}
          >
            {P.name || "Your Name"}
          </h3>
          {P.title && (
            <p
              className="mt-0.5 text-[13.5px] font-semibold"
              style={{
                color: activeTemplate === "classic" ? "#333333" : activeAccent,
              }}
            >
              {P.title}
            </p>
          )}
          {contactItems.length > 0 && (
            <div
              className={cn(
                "mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px]",
                activeTemplate === "classic"
                  ? "justify-center text-neutral-700"
                  : "text-slate-600"
              )}
            >
              {contactItems.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="flex-1">
        {P.summary && (
          <div className="mt-4">
            <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
              {summaryTitle}
            </h4>
            <p className="text-[11.5px] leading-relaxed text-slate-700">
              {P.summary}
            </p>
          </div>
        )}
        {renderExperience()}
        {renderEducation()}
        {resume.skills.length > 0 && (
          <div className="mt-4">
            <h4 className={sectionHeadingClass()} style={sectionHeadingStyle()}>
              Skills
            </h4>
            {renderSkills()}
          </div>
        )}
        {renderProjects()}
        {renderInternships()}
        {renderCerts()}
        {renderExtras()}
      </div>

      <div className="mt-auto pt-4 text-right font-sans text-[9px] text-slate-400">
        Made with Hirance Resume Builder
      </div>
    </div>
  );
}
