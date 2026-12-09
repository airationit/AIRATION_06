"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface CandidateCTAProps { className?: string }

export function CandidateCTA({ className }: CandidateCTAProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="w-full py-5 sm:py-8 lg:py-10" aria-label="Find jobs on the Hirance app">
      <div className="mx-auto w-full max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          aria-labelledby="candidate-cta-heading"
          data-testid="candidate-cta-section"
          className={cn(
            "w-full rounded-2xl border border-blue-100/80 bg-card px-3 py-3 sm:rounded-3xl sm:px-5 sm:py-4 lg:px-6",
            className
          )}
        >
          <div className="flex flex-row flex-wrap items-center justify-between gap-3 sm:gap-5 md:flex-nowrap">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center sm:h-24 sm:w-auto sm:max-w-[145px] sm:justify-start">
              <Image
                src="/images/jobcards.png"
                alt="Hirance app job cards preview"
                width={180}
                height={150}
                className="block h-full w-full shrink-0 object-contain sm:w-auto sm:self-end sm:-mb-2"
              />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <h2
                id="candidate-cta-heading"
                className="font-montserrat text-base font-semibold tracking-tight text-slate-900 sm:text-xl"
              >
                Find your next role on the go
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                Discover relevant jobs and apply in seconds with Hirance.
              </p>
            </div>

            <div className="flex w-full shrink-0 items-center justify-center gap-3 sm:gap-5 md:w-auto">
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Scan the QR code to download Hirance on Google Play"
                className="hidden shrink-0 border border-slate-200/80 bg-card p-1.5 sm:block"
              >
                <Image
                  src="/images/qr.png"
                  alt=""
                  width={64}
                  height={64}
                  className="block h-14 w-14 object-contain sm:h-16 sm:w-16"
                />
              </a>
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Hirance on Google Play"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-sm bg-black px-4 py-2.5 text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-slate-900 active:scale-95 sm:w-auto sm:px-5"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M3.18 23.76a2.23 2.23 0 0 1-1.18-.34V.58A2.23 2.23 0 0 1 3.18.24L13.7 12 3.18 23.76z" />
                  <path fill="#34A853" d="m14.9 13.2 2.5 2.5-9.8 5.56 7.3-8.06z" />
                  <path fill="#FBBC05" d="m17.4 8.3-2.5 2.5-7.3-8.06 9.8 5.56z" />
                  <path fill="#EA4335" d="m19.06 9.8 2.87 1.63a1.4 1.4 0 0 1 0 2.44l-2.87 1.63-2.7-2.7 2.7-3z" />
                </svg>
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-[9px] font-medium uppercase tracking-wider text-slate-300">GET IT ON</span>
                  <span className="text-sm font-semibold tracking-tight text-white sm:text-base">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CandidateCTA;
