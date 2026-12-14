import { GooglePlayButton } from "./google-play-button";

interface SwipeHiringCtaProps {
  className?: string;
}

export function SwipeHiringCta({ className = "" }: SwipeHiringCtaProps) {
  return (
    <section className={`relative overflow-hidden ${className}`} aria-labelledby="cta-experience-heading">
      <div className="mx-auto max-w-[1344px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <div className="relative z-10 grid grid-cols-1 items-center gap-6 px-6 py-7 sm:px-10 sm:py-8 lg:h-[292px] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:py-0 lg:pl-[30px] lg:pr-0">
            <div className="flex flex-col justify-center lg:max-w-[544px] lg:-translate-y-3">
              <h2
                id="cta-experience-heading"
                className="font-montserrat text-[23px] font-semibold leading-tight tracking-[-0.4px] text-slate-900 sm:text-[28px] sm:leading-[40px]"
              >
                Experience <span className="text-[#15803d]">Swipe-Based Hiring</span> Today
              </h2>

              <p className="mt-3 max-w-[520px] text-[12px] leading-[17px] text-slate-600 sm:text-[13px] sm:leading-[22px]">
                Recruit top software talent or land your next role instantly—with zero forms. Swipe tailored jobs and match directly with verified profiles on Hirance.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3.5 sm:mt-6">
                <GooglePlayButton label="Apply for Jobs" animate={false} className="h-[50px] gap-2 px-5 sm:h-[57px] sm:px-6 [&_svg]:h-4 [&_svg]:w-4" />
                <a
                  href="https://employer.hirance.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[50px] items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-[11px] font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:h-[54px] sm:px-[25px] sm:text-[12px]"
                >
                  Post a Job in 60s
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[190px] items-center justify-center sm:min-h-[220px] lg:absolute lg:inset-y-0 lg:right-[136px] lg:h-[379px] lg:min-h-0 lg:w-[213px] lg:translate-y-[-30px]">
              <img
                src="/pics/bg-shape.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-auto w-[260px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[320px] lg:w-[300px]"
              />

              <img
                src="/pics/mobile_mockup.png"
                alt="Hirance Swipe App Mockup"
                className="relative z-10 h-[220px] w-auto object-contain sm:h-[250px] lg:h-[379px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
