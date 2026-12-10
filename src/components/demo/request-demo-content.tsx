"use client";

import { useState, useMemo, useEffect, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar as CalendarIcon,
  Clock,
  Globe,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  CheckCircle2,
  Video,
  X,
  AlertCircle,
  Loader2,
  CalendarCheck,
  User,
  ExternalLink,
  Briefcase,
  ArrowLeft,
} from "lucide-react";
import { Footer, InteractiveDots } from "@/components/shared";
import {
  fetchDemoSlots,
  createDemoRequest,
  type DemoSlot,
} from "@/lib/api";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type Step = "calendar" | "details" | "confirmed";
type TimeFormat = "12h" | "24h";

interface FormState {
  name: string;
  companyName: string;
  email: string;
  source: string;
  notes: string;
  guests: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  companyName: "",
  email: "",
  source: "",
  notes: "",
  guests: "",
};

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const HEARD_ABOUT_OPTIONS = [
  { label: "LinkedIn", icon: "/icons/linkedin.png" },
  { label: "Website", icon: "globe" },
  { label: "Instagram", icon: "/icons/instagram.png" },
  { label: "Facebook", icon: "/icons/facebook.png" },
  { label: "Other", icon: null },
] as const;

function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function extractTimePart(iso: string): { h: number; m: number } {
  const timeMatch = iso.match(/T(\d{2}):(\d{2})/);
  if (!timeMatch) return { h: 9, m: 0 };
  return { h: Number(timeMatch[1]), m: Number(timeMatch[2]) };
}

function formatIsoTime(iso: string, format: TimeFormat): string {
  const { h, m } = extractTimePart(iso);
  const mStr = String(m).padStart(2, "0");
  if (format === "24h") {
    return `${String(h).padStart(2, "0")}:${mStr}`;
  }
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr}${suffix}`;
}

function formatIsoRange(slot: DemoSlot, format: TimeFormat): string {
  const start = extractTimePart(slot.start);
  const end = extractTimePart(slot.end);
  const startM = String(start.m).padStart(2, "0");
  const endM = String(end.m).padStart(2, "0");

  if (format === "24h") {
    return `${String(start.h).padStart(2, "0")}:${startM} – ${String(end.h).padStart(2, "0")}:${endM}`;
  }

  const startSuffix = start.h >= 12 ? "pm" : "am";
  const endSuffix = end.h >= 12 ? "pm" : "am";
  const startH12 = start.h % 12 === 0 ? 12 : start.h % 12;
  const endH12 = end.h % 12 === 0 ? 12 : end.h % 12;

  if (startSuffix === endSuffix) {
    return `${startH12}:${startM} – ${endH12}:${endM} ${endSuffix}`;
  }
  return `${startH12}:${startM} ${startSuffix} – ${endH12}:${endM} ${endSuffix}`;
}

function getOrdinalSuffix(day: number): string {
  if (day > 3 && day < 21) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function RequestDemoContent() {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewDate, setViewDate] = useState<Date>(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    // Default to today if not Sunday, otherwise Monday
    if (d.getDay() === 0) {
      d.setDate(d.getDate() + 1);
    }
    return d;
  });

  const [selectedSlot, setSelectedSlot] = useState<DemoSlot | null>(null);
  const [slots, setSlots] = useState<DemoSlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [slotDuration, setSlotDuration] = useState(30);
  const [timeFormat, setTimeFormat] = useState<TimeFormat>("12h");
  const [step, setStep] = useState<Step>("calendar");
  const [showGuests, setShowGuests] = useState(false);
  const [guestEmails, setGuestEmails] = useState<string[]>([]);
  const [guestInput, setGuestInput] = useState("");
  const [guestError, setGuestError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [companyError, setCompanyError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [selectedSourceOption, setSelectedSourceOption] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const selectedDateStr = useMemo(
    () => toLocalDateString(selectedDate),
    [selectedDate]
  );

  useEffect(() => {
    let active = true;
    setSlotsLoading(true);
    setSlotsError(null);

    fetchDemoSlots(selectedDateStr)
      .then((res) => {
        if (!active) return;
        setSlots(res.slots ?? []);
        if (res.timezone) setTimezone(res.timezone);
        if (res.slot_duration_minutes) setSlotDuration(res.slot_duration_minutes);
      })
      .catch((err) => {
        if (!active) return;
        setSlots([]);
        setSlotsError(
          err instanceof Error ? err.message : "Failed to load available slots."
        );
      })
      .finally(() => {
        if (active) setSlotsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDateStr]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleString("en-US", { month: "long" });

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [year, month]);

  const isDateAvailable = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d >= today && d.getDay() !== 0; // Mon-Sat, today or future
  };

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const handlePrevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleSelectSlot = (slot: DemoSlot) => {
    setSelectedSlot(slot);
    setSubmitError(null);
    setStep("details");
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValidEmail = (email: string) =>
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(
      email
    ) &&
    !email.includes("..") &&
    !email.startsWith(".") &&
    !email.includes(".@") &&
    !email.includes("@.");

  const addGuestEmail = (raw: string) => {
    const cleaned = raw.trim().replace(/,$/, "");
    if (!cleaned) {
      setGuestError(null);
      return;
    }
    if (!isValidEmail(cleaned)) {
      setGuestError("That doesn't look like an email address");
      return;
    }
    if (guestEmails.length >= 20) {
      setGuestError("You can add at most 20 guest emails.");
      return;
    }
    if (!guestEmails.includes(cleaned)) {
      setGuestEmails((prev) => [...prev, cleaned]);
    }
    setGuestInput("");
    setGuestError(null);
  };

  const removeGuestEmail = (emailToRemove: string) => {
    setGuestEmails((prev) => prev.filter((e) => e !== emailToRemove));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSlot) return;

    let hasError = false;
    if (!form.name.trim()) {
      setNameError("Please enter your name");
      hasError = true;
    }
    if (!form.companyName.trim()) {
      setCompanyError("Please enter your company name");
      hasError = true;
    }
    if (!form.email.trim()) {
      setEmailError("Please enter your email address");
      hasError = true;
    } else if (!isValidEmail(form.email.trim())) {
      setEmailError("That doesn't look like an email address");
      hasError = true;
    }
    if (hasError) return;
    setEmailError(null);
    setSubmitError(null);
    setSubmitting(true);

    try {
      await createDemoRequest({
        scheduled_at: selectedSlot.start,
        name: form.name.trim(),
        company_name: form.companyName.trim(),
        email: form.email.trim(),
        heard_about_us: form.source.trim() || undefined,
        additional_notes: form.notes.trim() || undefined,
        guest_emails:
          guestEmails.length > 0 ? guestEmails.join(", ") : undefined,
      });
      setStep("confirmed");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Unable to confirm booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDayShort = selectedDate.toLocaleString("en-US", { weekday: "short" });
  const selectedDayNum = selectedDate.getDate();
  const selectedDateFull = selectedDate.toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-background text-slate-900">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-30">
        <InteractiveDots />
      </div>

      <main className="relative z-10 mx-auto bg-background max-w-6xl px-4 pt-16 pb-20 sm:px-6 lg:pt-16">
        {/* Header */}
        {step !== "confirmed" && (
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h1 className="font-montserrat text-3xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Ready to transform your hiring?
            </h1>
            <p className="mt-3 text-base font-medium text-slate-600 sm:text-lg">
              Let our team show you how Hirance can streamline your hiring process.
            </p>
          </div>
        )}

        {/* Scheduler Card */}
        <div
          className={cn(
            "mx-auto rounded-2xl border border-slate-200 bg-card shadow-sm overflow-hidden",
            step === "confirmed" && "max-w-4xl"
          )}
        >
          {step === "confirmed" ? (
            <div className="flex flex-col items-center justify-center bg-card px-5 py-8 text-center sm:px-7 sm:py-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D] text-white shadow-sm">
                <CalendarCheck className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-montserrat text-2xl font-semibold text-slate-900 sm:text-3xl">
                Meeting Request Sent.
              </h2>
              <p className="mt-2.5 max-w-3xl text-md text-slate-600 sm:whitespace-nowrap">
                Request received; confirmation will be sent to
                {" "}
                <span className="font-semibold text-slate-900">{form.email}</span>
                {guestEmails.length > 0 && (
                  <>
                    {" "}
                    and guests
                  </>
                )}{" "}
                shortly.
              </p>

              {/* Summary Strip */}
              <div className="mt-7 grid w-full max-w-3xl grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-card text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="flex items-center gap-3 px-5 py-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <CalendarIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Date</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedDate.toLocaleString("en-US", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-5 py-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Time</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedSlot
                        ? `${formatIsoRange(selectedSlot, timeFormat)} IST`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-5 py-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Host</p>
                    <p className="text-sm font-semibold text-slate-900">
                      Neha Singh
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-md font-medium text-slate-800">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    d="M7.91895 7.00117L11.1182 9.73281V4.35156L7.91895 7.00117Z"
                    fill="#00832D"
                  />
                  <path
                    d="M0 9.48047V11.7992C0 12.3297 0.429297 12.759 0.959766 12.759H3.27852V9.48047H0Z"
                    fill="#0066DA"
                  />
                  <path
                    d="M0 4.5207L1.68711 5.00195L3.27852 4.5207V1.24219L0 4.5207Z"
                    fill="#E94235"
                  />
                  <path
                    d="M3.27852 4.51953H0V9.47969H3.27852V4.51953Z"
                    fill="#2684FC"
                  />
                  <path
                    d="M7.91856 9.47927H3.27832V12.7578H10.158C10.6885 12.7578 11.1178 12.3285 11.1178 11.798V9.73083L7.91856 6.99919V9.47927ZM13.215 2.62966L11.1178 4.34684V9.73083L13.2232 11.4562C13.5377 11.7023 13.9998 11.4781 13.9998 11.0761V2.9988C13.9998 2.59411 13.5295 2.37263 13.215 2.62966Z"
                    fill="#00AC47"
                  />
                  <path
                    d="M10.158 1.24219H3.27832V4.5207H7.91856V7.00078L11.1178 4.35117V2.20195C11.1178 1.67148 10.6885 1.24219 10.158 1.24219Z"
                    fill="#FFBA00"
                  />
                </svg>
                <span>Google Meet · {slotDuration} min</span>
              </div>

              <div className="my-6 h-px w-full max-w-xl bg-slate-100" />

              <div className="flex flex-col items-center gap-7">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`${siteConfig.links.employer.replace(/\/$/, "")}/login`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[55px] w-[212px] items-center justify-center gap-2 rounded-[14px] bg-[#2563EB] text-base font-semibold text-white shadow-xs transition hover:bg-blue-700"
                  >
                    <Briefcase className="h-5 w-5" />
                    <span>Post Jobs</span>
                  </a>
                  <Link
                    href="/employers"
                    className="inline-flex h-[55px] w-[212px] items-center justify-center gap-2 rounded-[14px] border border-slate-200 bg-card text-base font-semibold text-slate-900 transition hover:bg-slate-50"
                  >
                    <span>Explore Hirance</span>
                    <ExternalLink className="h-5 w-5 text-slate-700" />
                  </Link>
                </div>

                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-800"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Homepage</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr]">
              {/* Left Sidebar (Host & Meeting Info) */}
              <div className="border-b border-slate-200 p-6 lg:border-b-0 lg:border-r">
                <Image
                  src="/pics/logoHirance.png"
                  alt="Hirance"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <p className="mt-3 text-base font-semibold text-slate-700">
                  Neha Singh
                </p>
                <p className="text-xs font-medium text-slate-500">Hirance Representative</p>
                <h2 className="mt-2 font-montserrat text-md font-semibold text-slate-900">
                  Employer Portal Demo
                </h2>

                <div className="mt-5 space-y-3 text-sm font-medium text-[#475569]">
                  {step === "details" && selectedSlot && (
                    <div className="flex items-start gap-2.5">
                      <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <div>
                        <p className="whitespace-nowrap">{selectedDateFull}</p>
                        <p>{formatIsoRange(selectedSlot, timeFormat)}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>{slotDuration}m</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    >
                      <path
                        d="M7.91895 7.00117L11.1182 9.73281V4.35156L7.91895 7.00117Z"
                        fill="#00832D"
                      />
                      <path
                        d="M0 9.48047V11.7992C0 12.3297 0.429297 12.759 0.959766 12.759H3.27852V9.48047H0Z"
                        fill="#0066DA"
                      />
                      <path
                        d="M0 4.5207L1.68711 5.00195L3.27852 4.5207V1.24219L0 4.5207Z"
                        fill="#E94235"
                      />
                      <path
                        d="M3.27852 4.51953H0V9.47969H3.27852V4.51953Z"
                        fill="#2684FC"
                      />
                      <path
                        d="M7.91856 9.47927H3.27832V12.7578H10.158C10.6885 12.7578 11.1178 12.3285 11.1178 11.798V9.73083L7.91856 6.99919V9.47927ZM13.215 2.62966L11.1178 4.34684V9.73083L13.2232 11.4562C13.5377 11.7023 13.9998 11.4781 13.9998 11.0761V2.9988C13.9998 2.59411 13.5295 2.37263 13.215 2.62966Z"
                        fill="#00AC47"
                      />
                      <path
                        d="M10.158 1.24219H3.27832V4.5207H7.91856V7.00078L11.1178 4.35117V2.20195C11.1178 1.67148 10.6885 1.24219 10.158 1.24219Z"
                        fill="#FFBA00"
                      />
                    </svg>
                    <span>Google Meet</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>
                      {timezone === "Asia/Kolkata" ? "IST (GMT +5:30)" : timezone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Content Area */}
              {step === "calendar" ? (
                <div className="grid grid-cols-1 md:grid-cols-[1fr_240px]">
                  {/* Center Calendar */}
                  <div className="border-b border-slate-200 p-4 sm:p-6 md:border-b-0 md:border-r">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-base font-semibold text-slate-900">
                        {monthName}{" "}
                        <span className="font-normal text-slate-500">{year}</span>
                      </h3>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          aria-label="Previous month"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Next month"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[10px] sm:text-[11px] font-semibold tracking-wider text-slate-500 mb-2">
                      {WEEKDAYS.map((day) => (
                        <div key={day} className="py-1">
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1 sm:gap-2">
                      {calendarDays.map((date, idx) => {
                        if (!date) {
                          return <div key={`empty-${idx}`} className="h-10" />;
                        }
                        const available = isDateAvailable(date);
                        const selected = isSameDay(date, selectedDate);
                        const isToday = isSameDay(date, today);

                        return (
                          <button
                            key={date.toISOString()}
                            type="button"
                            disabled={!available}
                            onClick={() => setSelectedDate(date)}
                            className={cn(
                              "relative mx-auto flex h-9 w-9 sm:h-10 sm:w-10 flex-col items-center justify-center rounded-lg text-xs sm:text-sm font-semibold transition",
                              selected
                                ? "bg-[#2563EB] text-white shadow-xs"
                                : available
                                  ? "bg-slate-100/80 text-slate-800 hover:bg-slate-200/80"
                                  : "cursor-not-allowed text-slate-400"
                            )}
                          >
                            <span>{date.getDate()}</span>
                            {(selected || isToday) && (
                              <span
                                className={cn(
                                  "mt-0.5 h-1 w-1 rounded-full",
                                  selected ? "bg-card" : "bg-blue-600"
                                )}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Time Slots */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-slate-900">
                        {selectedDayShort}{" "}
                        <span className="font-normal text-slate-500">
                          {selectedDayNum}
                          {getOrdinalSuffix(selectedDayNum)}
                        </span>
                      </span>

                      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => setTimeFormat("12h")}
                          className={cn(
                            "rounded-md px-2 py-1 transition",
                            timeFormat === "12h"
                              ? "bg-card text-slate-900 shadow-2xs"
                              : "text-slate-500 hover:text-slate-800"
                          )}
                        >
                          12h
                        </button>
                        <button
                          type="button"
                          onClick={() => setTimeFormat("24h")}
                          className={cn(
                            "rounded-md px-2 py-1 transition",
                            timeFormat === "24h"
                              ? "bg-card text-slate-900 shadow-2xs"
                              : "text-slate-500 hover:text-slate-800"
                          )}
                        >
                          24h
                        </button>
                      </div>
                    </div>

                    <div
                      data-lenis-prevent
                      className="max-h-[320px] space-y-2 overflow-y-auto overscroll-contain pr-1"
                    >
                      {slotsLoading ? (
                        <div className="flex items-center justify-center py-12 text-slate-400">
                          <Loader2 className="h-5 w-5 animate-spin" />
                        </div>
                      ) : slotsError ? (
                        <p className="py-8 text-center text-xs text-red-700">
                          {slotsError}
                        </p>
                      ) : slots.length === 0 ? (
                        <p className="py-8 text-center text-xs text-slate-500">
                          No bookable slots available for this day.
                        </p>
                      ) : (
                        slots.map((slot) => {
                          const isPastSlot =
                            new Date(slot.start).getTime() <= Date.now();
                          return (
                            <button
                              key={slot.start}
                              type="button"
                              disabled={isPastSlot}
                              onClick={() => handleSelectSlot(slot)}
                              className={cn(
                                "w-full rounded-lg border py-2.5 text-center text-xs font-semibold transition",
                                isPastSlot
                                  ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                                  : "border-slate-200 bg-card text-slate-800 hover:border-blue-500 hover:bg-blue-50/40 hover:text-blue-700"
                              )}
                            >
                              {formatIsoTime(slot.start, timeFormat)} -{" "}
                              {formatIsoTime(slot.end, timeFormat)}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Step 2: Booking Details Form (Image 3 & Image 4) */
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="p-5 sm:p-6 space-y-3"
                >
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-sm font-semibold text-slate-800 mb-1"
                    >
                      Your name <span className="text-slate-500">*</span>
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        handleChange("name", e.target.value);
                        if (nameError) setNameError(null);
                      }}
                      onBlur={(e) => {
                        if (!e.target.value.trim()) {
                          setNameError("Please enter your name");
                        }
                      }}
                      className={cn(
                        "w-full rounded-lg border bg-card px-3.5 py-2 text-sm text-slate-900 outline-none transition autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] focus:ring-2",
                        nameError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/15"
                      )}
                    />
                    {nameError && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{nameError}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-company"
                      className="block text-sm font-semibold text-slate-800 mb-1"
                    >
                      Company name <span className="text-slate-500">*</span>
                    </label>
                    <input
                      id="demo-company"
                      type="text"
                      required
                      value={form.companyName}
                      onChange={(e) => {
                        handleChange("companyName", e.target.value);
                        if (companyError) setCompanyError(null);
                      }}
                      onBlur={(e) => {
                        if (!e.target.value.trim()) {
                          setCompanyError("Please enter your company name");
                        }
                      }}
                      className={cn(
                        "w-full rounded-lg border bg-card px-3.5 py-2 text-sm text-slate-900 outline-none transition autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] focus:ring-2",
                        companyError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/15"
                      )}
                    />
                    {companyError && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{companyError}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-sm font-semibold text-slate-800 mb-1"
                    >
                      Email address <span className="text-slate-500">*</span>
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        handleChange("email", e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                      onBlur={(e) => {
                        const val = e.target.value.trim();
                        if (!val) {
                          setEmailError("Please enter your email address");
                        } else if (!isValidEmail(val)) {
                          setEmailError("That doesn't look like an email address");
                        }
                      }}
                      className={cn(
                        "w-full rounded-lg border bg-card px-3.5 py-2 text-sm text-slate-900 outline-none transition autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] focus:ring-2",
                        emailError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/15"
                      )}
                    />
                    {emailError && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{emailError}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-2">
                      How did you hear about us?
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {HEARD_ABOUT_OPTIONS.map((option) => {
                        const isSelected = selectedSourceOption === option.label;
                        return (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => {
                              setSelectedSourceOption(option.label);
                              if (option.label === "Other") {
                                handleChange("source", "");
                              } else {
                                handleChange("source", option.label);
                              }
                            }}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition",
                              isSelected
                                ? "border-[#2563EB] bg-blue-50/70 text-slate-900"
                                : "border-slate-200 bg-card text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            )}
                          >
                            {option.icon === "globe" ? (
                              <Globe className="h-4 w-4 text-slate-500" />
                            ) : option.icon ? (
                              <img
                                src={option.icon}
                                alt=""
                                className="h-4 w-4 object-contain"
                              />
                            ) : null}
                            <span>{option.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedSourceOption === "Other" && (
                      <input
                        id="demo-source"
                        type="text"
                        placeholder="Please specify (e.g., Event, Referral, Email, etc.)"
                        value={form.source}
                        onChange={(e) => handleChange("source", e.target.value)}
                        className="mt-3 mb-0.5 w-full rounded-lg border border-slate-200 bg-card px-3.5 py-2 text-[0.8125rem] text-slate-900 placeholder:text-slate-400 outline-none transition autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                      />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block text-sm font-semibold text-slate-800 mb-1"
                    >
                      Additional notes
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={2}
                      placeholder="Please share anything that will help prepare for our meeting."
                      value={form.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                      className="w-full resize-none rounded-lg border border-slate-200 bg-card px-3.5 py-2 text-[0.8125rem] text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  {/* Add guests toggle + input (Image 4) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowGuests((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563eb] transition hover:text-blue-700"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span className="underline underline-offset-2">Add guests</span>
                    </button>

                    {showGuests && (
                      <div
                        className={cn(
                          "mt-2.5 flex min-h-[44px] flex-wrap items-center gap-2 rounded-lg border bg-card px-3 py-2 focus-within:ring-2",
                          guestError
                            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500/15"
                            : "border-slate-200 focus-within:border-blue-500 focus-within:ring-blue-500/15"
                        )}
                      >
                        {guestEmails.map((email) => (
                          <span
                            key={email}
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-card px-3 py-1 text-sm text-slate-900"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                removeGuestEmail(email);
                                setGuestInput(email);
                                setGuestError(null);
                              }}
                              title="Click to edit"
                              className="cursor-pointer text-left hover:text-blue-600"
                            >
                              {email}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeGuestEmail(email)}
                              aria-label={`Remove ${email}`}
                              className="text-slate-500 transition hover:text-slate-900"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}
                        <input
                          type="email"
                          value={guestInput}
                          onChange={(e) => {
                            setGuestInput(e.target.value);
                            if (guestError) setGuestError(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === "," || e.key === " ") {
                              e.preventDefault();
                              addGuestEmail(guestInput);
                            } else if (
                              e.key === "Backspace" &&
                              !guestInput &&
                              guestEmails.length > 0
                            ) {
                              removeGuestEmail(guestEmails[guestEmails.length - 1]);
                            }
                          }}
                          onBlur={() => addGuestEmail(guestInput)}
                          placeholder={
                            guestEmails.length > 0
                              ? "Add another email"
                              : "Enter guest email(s)"
                          }
                          className="min-w-[160px] flex-1 bg-transparent text-xs text-slate-900 placeholder:text-slate-400 outline-none"
                        />
                      </div>
                    )}
                    {showGuests && guestError && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{guestError}</span>
                      </p>
                    )}
                  </div>

                  <p className="text-xs font-medium text-slate-500">
                    Hirance uses Google Meet for this demo call. By booking, you agree to
                    our{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  {submitError && (
                    <p className="flex items-center gap-1.5 text-xs text-red-800">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{submitError}</span>
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep("calendar")}
                      className="rounded-lg border border-slate-300 bg-card px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-lg bg-[#2563eb] px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                      {submitting ? "Confirming..." : "Confirm"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
