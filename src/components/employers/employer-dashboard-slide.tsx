import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmployerDashboardSlideProps {
  index: number;
  activeIndex: number;
  seen: boolean;
  setCardRef: (index: number, element: HTMLElement | null) => void;
  onCardPointerMove: (index: number, event: PointerEvent<HTMLElement>) => void;
  onCardPointerLeave: (index: number) => void;
  children: ReactNode;
}

interface EmployerDashboardSlideHeadingProps {
  label: string;
  title: string;
  icon: ReactNode;
}

export function EmployerDashboardSlideHeading({
  label,
  title,
  icon,
}: EmployerDashboardSlideHeadingProps) {
  return (
    <div className="flex flex-col gap-5">
      <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#E6F6EC] py-1 pr-2.5 pl-1 text-[10px] font-bold tracking-[0.04em] text-[#1A8F4C] uppercase">
        <b className="grid h-6 w-6 place-items-center rounded-full bg-[#1A8F4C] text-white">
          {icon}
        </b>
        {label}
      </span>
      <h3 className="heading-4xl-semibold text-3xl">
        {title}
      </h3>
    </div>
  );
}

export function EmployerDashboardSlide({
  index,
  activeIndex,
  seen,
  setCardRef,
  onCardPointerMove,
  onCardPointerLeave,
  children,
}: EmployerDashboardSlideProps) {
  const isActive = activeIndex === index;

  return (
    <article
      ref={(element) => setCardRef(index, element)}
      inert={!isActive}
      onPointerMove={(event) => onCardPointerMove(index, event)}
      onPointerLeave={() => onCardPointerLeave(index)}
      style={
        {
          "--ac": "#1A8F4C",
          "--tint": "#E6F6EC",
        } as CSSProperties
      }
      className={cn(
        "dsh-c mx-[16px] mt-[10px] mb-[46px] grid flex-[0_0_calc(100%-32px)] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[48px] rounded-[28px] border border-[#E5E9F0] bg-white px-[44px] py-[40px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.18)] transition-[opacity,box-shadow] duration-700 max-[900px]:mx-[8px] max-[900px]:my-[8px] max-[900px]:mb-[34px] max-[900px]:flex-[0_0_calc(100%-16px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:content-start max-[900px]:gap-[26px] max-[900px]:rounded-[22px] max-[900px]:p-[22px_18px_26px_22px]",
        isActive && seen ? "on opacity-100" : "opacity-25",
      )}
    >
      {children}
    </article>
  );
}
