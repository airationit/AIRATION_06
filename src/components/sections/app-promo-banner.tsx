"use client";

import Image from "next/image";

export function AppPromoBanner() {
  return (
    <section
      className="relative w-full py-2 sm:py-4 lg:py-6"
      aria-label="Download Hirance App"
    >
      <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8 w-full">
        <a
          href="https://play.google.com/store/apps/details?id=com.hirance"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Apply with a swipe, stay ahead — Get Hirance on Google Play"
          className="group flex flex-col md:flex-row items-center md:items-stretch justify-between gap-4 md:gap-6 rounded-2xl sm:rounded-[16px] border border-slate-500/20 bg-[#fbfbfb] hover:border-slate-400/50 dark:border-slate-800 dark:bg-slate-900 px-5 pt-4 pb-4 sm:px-8 sm:pt-3 sm:pb-0 md:py-0 lg:px-10 overflow-hidden transition-colors cursor-pointer"
        >
          {/* Left: App Preview Image + Copy */}
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3.5 sm:gap-6 text-center sm:text-left">
            <Image
              src="/images/jobcards.png"
              alt="Hirance app job cards preview"
              width={180}
              height={150}
              className="h-20 sm:h-24 sm:self-end sm:-mb-1.5 md:-mb-2 w-auto object-contain shrink-0 block"
            />
            <div className="sm:self-center sm:py-3 md:py-4">
              <h3 className="font-montserrat text-base sm:text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
                Apply with a swipe, stay ahead
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                Get real-time updates in the Hirance app.
              </p>
            </div>
          </div>

          {/* Right: QR Code + Google Play Button */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0 sm:pb-3.5 md:py-3.5 md:self-center">
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="hidden sm:block bg-white p-1.5 border border-slate-200/10 shrink-0 cursor-default"
            >
              <Image
                src="/images/qr.png"
                alt="Scan to download the Hirance app"
                width={64}
                height={64}
                className="h-14 w-14 sm:h-16 sm:w-16 object-contain block"
              />
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-sm bg-black hover:bg-slate-900 dark:bg-slate-950 dark:border dark:border-slate-700 px-4 sm:px-5 py-2.5 text-white shadow-sm transition-all hover:scale-[1.02] active:scale-95 shrink-0">
              <svg
                className="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M3.18 23.76a2.23 2.23 0 0 1-1.18-.34V.58A2.23 2.23 0 0 1 3.18.24L13.7 12 3.18 23.76z"
                />
                <path
                  fill="#34A853"
                  d="M14.9 13.2l2.5 2.5-9.8 5.56 7.3-8.06z"
                />
                <path
                  fill="#FBBC05"
                  d="M17.4 8.3L14.9 10.8 7.6 2.74l9.8 5.56z"
                />
                <path
                  fill="#EA4335"
                  d="M19.06 9.8l2.87 1.63a1.4 1.4 0 0 1 0 2.44l-2.87 1.63-2.7-2.7 2.7-3z"
                />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[9px] font-medium uppercase tracking-wider text-slate-300">
                  GET IT ON
                </span>
                <span className="text-sm sm:text-base font-semibold text-white tracking-tight">
                  Google Play
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

export default AppPromoBanner;
