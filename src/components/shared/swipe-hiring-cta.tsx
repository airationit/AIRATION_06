import { GooglePlayButton } from "./google-play-button";

interface SwipeHiringCtaProps {
  className?: string;
}

export function SwipeHiringCta({ className = "" }: SwipeHiringCtaProps) {
  return (
    <section className={`relative overflow-hidden ${className}`} aria-labelledby="cta-experience-heading">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[1.125rem] border border-slate-200 bg-white shadow-[0_0.125rem_0.5rem_rgba(15,23,42,0.04)]">
          <div className="relative z-10 grid grid-cols-1 items-center gap-6 px-6 py-7 sm:px-10 sm:py-8 lg:min-h-[18.25rem] lg:grid-cols-[minmax(0,1fr)_minmax(14rem,31%)] lg:gap-8 lg:pl-[1.875rem] lg:pr-0">
            <div className="flex flex-col justify-center lg:max-w-[34rem] lg:-translate-y-3">
              <h2
                id="cta-experience-heading"
                className="font-montserrat text-[1.4375rem] font-semibold leading-tight tracking-[-0.025rem] text-slate-900 sm:text-[1.75rem] sm:leading-[2.5rem]"
              >
                Experience <span className="text-[#15803d]">Swipe-Based Hiring</span> Today
              </h2>

              <p className="mt-3 max-w-[32.5rem] text-[0.75rem] leading-[1.0625rem] text-slate-600 sm:text-[0.8125rem] sm:leading-[1.375rem]">
                Recruit top software talent or land your next role instantly—with zero forms. Swipe tailored jobs and match directly with verified profiles on Hirance.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3.5 sm:mt-6">
                <GooglePlayButton label="Apply for Jobs" animate={false} className="h-[3.125rem] gap-2 px-5 sm:h-[3.5625rem] sm:px-6 [&_svg]:h-4 [&_svg]:w-4" />
                <a
                  href="https://employer.hirance.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[3.125rem] items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-[0.6875rem] font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:h-[3.375rem] sm:px-[1.5625rem] sm:text-[0.75rem]"
                >
                  Post a Job in 60s
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[11.875rem] items-center justify-center sm:min-h-[13.75rem] lg:absolute lg:inset-y-0 lg:right-[8.5rem] lg:h-[23.6875rem] lg:min-h-0 lg:w-[13.3125rem] lg:translate-y-[-1.875rem]">
              <img
                src="/pics/bg-shape.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-auto w-[16.25rem] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[20rem] lg:w-[18.75rem]"
              />

              <img
                src="/pics/mobile_mockup.png"
                alt="Hirance Swipe App Mockup"
                className="relative z-10 h-[13.75rem] w-auto object-contain sm:h-[15.625rem] lg:h-[23.6875rem]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
