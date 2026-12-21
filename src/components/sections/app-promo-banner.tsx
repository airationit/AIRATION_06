"use client";

import Image from "next/image";
import { PlayStoreIcon } from "@/components/shared/play-store-icon";

export function AppPromoBanner() {
  return (
    <section
      className="relative w-full py-[40px]"
      aria-label="Download Hirance App"
    >
      <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8 w-full">
        <a
          href="https://play.google.com/store/apps/details?id=com.hirance"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Apply with a swipe, stay ahead — Get Hirance on Google Play"
          className="group flex flex-col md:flex-row items-center md:items-stretch justify-between gap-4 md:gap-6 rounded-2xl sm:rounded-[16px] border border-blue-100/80 bg-[#FAFCFF] hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 px-5 py-4 sm:px-8 lg:px-10 overflow-hidden transition-colors cursor-pointer"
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
          <div className="flex w-full md:w-auto items-center justify-center gap-3 sm:gap-5 shrink-0 sm:pb-3.5 md:py-3.5 md:self-center">
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="block bg-card p-1.5 border border-slate-200/10 shrink-0 cursor-default"
            >
              <Image
                src="/images/qr.png"
                alt="Scan to download the Hirance app"
                width={64}
                height={64}
                className="h-12 w-12 sm:h-16 sm:w-16 object-contain block"
              />
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-sm bg-black hover:bg-slate-900 dark:bg-slate-950 dark:border dark:border-slate-700 px-4 sm:px-5 py-2.5 text-white shadow-sm transition-all hover:scale-[1.02] active:scale-95 shrink-0">
              <PlayStoreIcon className="h-5 w-5 shrink-0" />
              <div className="flex flex-col text-left leading-tight">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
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
