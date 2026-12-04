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

export function EmployerCustomPlanRequest() {
  const [isOpen, setIsOpen] = useState(false);
  const [companySize, setCompanySize] = useState("1-50");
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
    const hiringCount = Number(formData.get("hiring_count"));

    if (!Number.isInteger(hiringCount) || hiringCount < 1) {
      setSubmitError("Enter a valid number of hires.");
      setSubmitting(false);
      return;
    }

    const message = String(formData.get("message") ?? "").trim();

    try {
      const response = await submitEnterprisePlanRequest({
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        company_name: String(formData.get("company_name") ?? "").trim(),
        company_size: String(formData.get("company_size") ?? ""),
        hiring_count: hiringCount,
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
        <span className="text-[11px] text-slate-400">
          Personal reply from our team
        </span>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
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

            <h3 className="text-lg font-bold text-slate-900">
              Contact us for an Custom Plan
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Tell us about your hiring needs and we&apos;ll get in touch shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="enterprise-name"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      id="enterprise-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enterprise-email"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      id="enterprise-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter your work email"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enterprise-phone"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    Phone (WhatsApp) <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      id="enterprise-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enterprise-company-name"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      id="enterprise-company-name"
                      name="company_name"
                      type="text"
                      required
                      placeholder="Enter your company name"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-semibold text-slate-800 mb-1.5">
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
                          "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors",
                          active
                            ? "border-blue-500 bg-blue-50/50 text-blue-700 font-semibold"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span
                          className={cn(
                            "h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0",
                            active ? "border-blue-600" : "border-slate-300"
                          )}
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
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
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  Hires Needed (next 3 months){" "}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  id="enterprise-hiring-count"
                  name="hiring_count"
                  type="number"
                  min="1"
                  step="1"
                  required
                  defaultValue="25"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="enterprise-message"
                  className="block text-xs font-semibold text-slate-800 mb-1"
                >
                  Message (optional)
                </label>
                <textarea
                  id="enterprise-message"
                  name="message"
                  rows={3}
                  placeholder="Tell us more about your hiring needs..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || submitted}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D63ED] hover:bg-[#1E4FD6] py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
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
              {submitted && (
                <div
                  role="status"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-600"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span>Your request was submitted successfully.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
