"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { submitEnterprisePlanRequest } from "@/lib/api/subscription";

const COMPANY_SIZES = [
  { label: "1 – 50", value: "1-50" },
  { label: "51 – 200", value: "51-200" },
  { label: "201 – 1000", value: "201-1000" },
  { label: "1000+", value: "1000+" },
];

export function EmployerCustomPlanModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [companySize, setCompanySize] = useState("1-50");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [hiringCount, setHiringCount] = useState("25");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const phoneValue = String(formData.get("phone") ?? "").trim();
    const hiringCountNum = Number(formData.get("hiring_count"));

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitError("Enter a valid work email address.");
      setSubmitting(false);
      return;
    }

    if (!/^\+?[0-9]{10,15}$/.test(phoneValue)) {
      setSubmitError("Enter a valid phone number (10–15 digits).");
      setSubmitting(false);
      return;
    }

    if (!Number.isInteger(hiringCountNum) || hiringCountNum < 1 || hiringCountNum > 999) {
      setSubmitError("Enter a valid number of hires (1–999).");
      setSubmitting(false);
      return;
    }

    const message = String(formData.get("message") ?? "").trim();

    try {
      const response = await submitEnterprisePlanRequest({
        name: String(formData.get("name") ?? "").trim(),
        email,
        phone: phoneValue,
        company_name: String(formData.get("company_name") ?? "").trim(),
        company_size: String(formData.get("company_size") ?? ""),
        hiring_count: hiringCountNum,
        ...(message ? { message } : {}),
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to submit your request.");
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function openModal() {
    setCompanySize("1-50");
    setEmail("");
    setEmailError(null);
    setPhone("");
    setHiringCount("25");
    setSubmitted(false);
    setSubmitError(null);
    setIsOpen(true);
  }

  return (
    <>
      <div className="shrink-0 flex flex-col items-start lg:items-center gap-2">
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors shadow-sm cursor-pointer"
        >
          <span>Request a call back</span>
          <span aria-hidden="true">→</span>
        </button>
        <span className="text-xs text-slate-400">
          Personal reply from our team
        </span>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-card p-5 shadow-[0_24px_80px_-24px_rgba(15,23,42,0.35)] sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enterprise-request-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center" role="status" aria-live="polite">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                  <CheckCircle2 className="h-7 w-7 text-[#15803D]" aria-hidden="true" />
                </div>
                <h3 id="enterprise-request-title" className="mt-5 text-base sm:text-xl font-bold tracking-tight text-slate-900">
                  Custom plan request received
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">
                  Thanks for reaching out. Our hiring solutions team will review your needs and contact you shortly.
                </p>
                <div className="mx-auto mt-5 flex max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <p className="text-xs leading-5 text-slate-600">
                    Keep an eye on your phone and work email for a follow-up from Hirance.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="mt-6 inline-flex min-w-32 items-center justify-center rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-4 border-b border-slate-100 pb-3 pr-8">
                  <h3 id="enterprise-request-title" className="text-base sm:text-xl font-semibold tracking-tight text-slate-900">
                    Request a custom hiring plan
                  </h3>
                  <p className="mt-1.5 text-sm leading-5 text-slate-500">
                    Share a few details and our team will be in touch.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enterprise-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-card px-3.5 py-2 transition focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/10">
                        <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <input
                          id="enterprise-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Enter your name"
                          className="w-full bg-transparent text-[0.8125rem] text-slate-900 outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enterprise-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <div
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl border bg-card px-3.5 py-2 transition focus-within:ring-2",
                          emailError
                            ? "border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/10"
                            : "border-slate-200 focus-within:border-[#15803D] focus-within:ring-[#15803D]/10"
                        )}
                      >
                        <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <input
                          id="enterprise-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (emailError) {
                              setEmailError(null);
                            }
                          }}
                          onBlur={(e) => {
                            const val = e.target.value.trim();
                            if (val && !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(val)) {
                              setEmailError("Enter a valid work email address.");
                            } else {
                              setEmailError(null);
                            }
                          }}
                          placeholder="Enter your work email"
                          className="w-full bg-transparent text-[0.8125rem] text-slate-900 outline-none placeholder:text-slate-400"
                        />
                      </div>
                      {emailError && (
                        <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                          {emailError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enterprise-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Phone (WhatsApp) <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-card px-3.5 py-2 transition focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/10">
                        <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <input
                          id="enterprise-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={15}
                          pattern="^\+?[0-9]{10,15}$"
                          required
                          value={phone}
                          onChange={(e) => {
                            const cleaned = e.target.value.replace(/(?!^\+)\D/g, "").slice(0, 15);
                            setPhone(cleaned);
                          }}
                          placeholder="Enter your phone number"
                          className="w-full bg-transparent text-[0.8125rem] text-slate-900 outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enterprise-company-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Company Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-card px-3.5 py-2 transition focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/10">
                        <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <input
                          id="enterprise-company-name"
                          name="company_name"
                          type="text"
                          required
                          placeholder="Enter your company name"
                          className="w-full bg-transparent text-[0.8125rem] text-slate-900 outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="mb-2 block text-xs font-semibold text-slate-700">
                      Company Size <span className="text-rose-500">*</span>
                    </legend>
                    <input type="hidden" name="company_size" value={companySize} />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {COMPANY_SIZES.map(({ label, value }) => {
                        const active = companySize === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setCompanySize(value)}
                            className={cn(
                              "flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]/20",
                              active
                                ? "border-[#15803D] bg-emerald-50 text-[#166534] font-semibold"
                                : "border-slate-200 bg-card text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                            )}
                          >
                            <span
                              className={cn(
                                "h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0",
                                active ? "border-[#15803D]" : "border-slate-300"
                              )}
                            >
                              {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                              )}
                            </span>
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="enterprise-hiring-count"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Hires Needed (next 3 months){" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="enterprise-hiring-count"
                      name="hiring_count"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      required
                      value={hiringCount}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 3);
                        setHiringCount(digits);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-card px-3.5 py-2 text-[0.8125rem] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enterprise-message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Message (optional)
                    </label>
                    <textarea
                      id="enterprise-message"
                      name="message"
                      rows={2}
                      placeholder="Tell us more about your hiring needs..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-card px-3.5 py-2 text-[0.8125rem] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || submitted}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>
                      {submitting
                        ? "Submitting..."
                        : submitted
                          ? "Request Submitted"
                          : "Submit Request"}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {submitError && (
                    <p role="alert" className="text-center text-xs text-rose-600">
                      {submitError}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
