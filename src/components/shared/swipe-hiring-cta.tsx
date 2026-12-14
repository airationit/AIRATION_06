import Image from "next/image";
import { GooglePlayButton } from "./google-play-button";

interface SwipeHiringCtaProps {
  className?: string;
}

export function SwipeHiringCta({ className = "" }: SwipeHiringCtaProps) {
  return (
    <section className={`relative ${className}`} aria-labelledby="cta-experience-heading">
      <div className="mx-auto max-w-336 px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[1.125rem] border border-slate-200 bg-white shadow-[0_0.125rem_0.5rem_rgba(15,23,42,0.04)]">
          <div className="relative grid grid-cols-[minmax(0,1fr)_minmax(0,27%)] items-center gap-3 sm:min-h-56 sm:gap-6 lg:h-73.5 lg:gap-8">
            <div className="flex flex-col justify-center py-5 pl-4 sm:py-8 sm:pl-8 lg:max-w-xl">
              <h2
                id="cta-experience-heading"
                className="font-montserrat text-[1.4375rem] font-semibold leading-tight tracking-[-0.025rem] text-slate-900 sm:text-[1.75rem] sm:leading-10"
              >
                Experience <span className="text-[#15803d]">Swipe-Based Hiring</span> Today
              </h2>

              <p className="mt-3 max-w-130 text-[0.75rem] leading-4.5 text-slate-600 sm:text-[0.8125rem] sm:leading-5.5">
                Recruit top software talent or land your next role instantly—with zero forms. Swipe tailored jobs and match directly with verified profiles on Hirance.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3.5 sm:mt-6">
                <GooglePlayButton label="Apply for Jobs" animate={false} className="h-12.5 gap-2 rounded-full px-5 font-montserrat sm:h-13.5 sm:px-6.25 [&_span_span]:mt-0 [&_span_span]:text-xs [&_span_span]:font-semibold [&_svg]:h-4 [&_svg]:w-4" />
                <a
                  href="https://employer.hirance.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12.5 items-center justify-center rounded-full border border-slate-200 bg-white px-5 font-montserrat text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:h-13.5 sm:px-6.25"
                >
                  Post a Job in 60s
                </a>
              </div>
            </div>

            <div className="absolute top-[-8%] right-[4%] bottom-0 w-[23%] max-w-52 overflow-hidden">
              <Image
                src="/images/full-stack-role.png"
                alt="Full stack role preview in the Hirance app"
                width={941}
                height={1671}
                sizes="(min-width: 57rem) 13rem, 23vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
