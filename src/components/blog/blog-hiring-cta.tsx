import { Briefcase } from "lucide-react";
import { GooglePlayButton } from "@/components/shared/google-play-button";

interface BlogHiringCtaProps {
  className?: string;
}

export function BlogHiringCta({ className = "" }: BlogHiringCtaProps) {
  return (
    <section className={`relative ${className}`} aria-labelledby="blog-cta-heading">
      <div className="mx-auto max-w-[1264px] px-4 sm:px-6 lg:px-0">
        <div
          className="relative overflow-hidden rounded-[24px] border border-white/10 px-5 py-6 text-white sm:px-[34px] sm:py-[24px] lg:h-[198px]"
          style={{
            background:
              "radial-gradient(circle at 12% 95%, rgba(18, 126, 84, 0.36) 0%, rgba(13, 68, 58, 0.16) 45%, rgba(13, 68, 58, 0) 75%), linear-gradient(90deg, #0B1721 0%, #15203B 100%)",
          }}
        >
          <div className="relative flex h-full flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-col justify-center">
              <h2
                id="blog-cta-heading"
                className="font-montserrat text-base sm:text-xl font-semibold leading-tight tracking-tight text-white sm:text-[1.625rem]"
              >
                Swipe, Match, Get Hired
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 sm:text-[0.9375rem]">
                Find jobs or hire people, all on Hirance
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <GooglePlayButton
                  label="Apply for Jobs"
                  animate={false}
                  className="h-11 gap-2 rounded-xl bg-[#168C4E] px-5 font-montserrat text-white hover:bg-[#137A43] [&_span_span]:mt-0 [&_span_span]:text-xs [&_span_span]:font-semibold [&_svg]:h-4 [&_svg]:w-4"
                />
                <a
                  href="https://employer.hirance.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#090D16] px-5 font-montserrat text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Briefcase className="h-4 w-4 text-white/85" aria-hidden="true" />
                  Post a Job
                </a>
              </div>
            </div>

            <div className="h-44 w-full shrink-0 overflow-hidden rounded-xl sm:h-48 lg:h-[150px] lg:w-[320px]">
              <img
                src="/images/blog-cta-interview.jpg"
                alt="Candidate and interviewer discussing a role"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
