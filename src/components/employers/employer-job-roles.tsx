"use client";

import React from "react";
import {
  Code2,
  Palette,
  BarChart2,
  Megaphone,
  Layers,
  Users,
  Headset,
  Settings,
  Coins,
  User,
  ShieldCheck,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface RoleCategory {
  title: string;
  icon: LucideIcon;
  bgClass: string;
  arrowClass: string;
}

const ROLE_CATEGORIES: RoleCategory[] = [
  {
    title: "Software Development",
    icon: Code2,
    bgClass: "bg-[#EEF4FF] hover:bg-[#E2ECFF] dark:bg-blue-950/30",
    arrowClass: "text-blue-700 dark:text-blue-400",
  },
  {
    title: "AI & Machine Learning",
    icon: GraduationCap,
    bgClass: "bg-[#F4EEFD] hover:bg-[#EBE0FC] dark:bg-purple-950/30",
    arrowClass: "text-purple-800 dark:text-purple-400",
  },
  {
    title: "Design & Creative",
    icon: Palette,
    bgClass: "bg-[#FDF1E8] hover:bg-[#FCE6D6] dark:bg-orange-950/30",
    arrowClass: "text-amber-700 dark:text-amber-400",
  },
  {
    title: "Data & Analytics",
    icon: BarChart2,
    bgClass: "bg-[#F4EEFD] hover:bg-[#EBE0FC] dark:bg-purple-950/30",
    arrowClass: "text-purple-800 dark:text-purple-400",
  },
  {
    title: "Marketing",
    icon: Megaphone,
    bgClass: "bg-[#E9F9F0] hover:bg-[#DAF5E6] dark:bg-emerald-950/30",
    arrowClass: "text-emerald-800 dark:text-emerald-400",
  },
  {
    title: "Product Management",
    icon: Layers,
    bgClass: "bg-[#F4EEFD] hover:bg-[#EBE0FC] dark:bg-purple-950/30",
    arrowClass: "text-purple-800 dark:text-purple-400",
  },
  {
    title: "Sales & Business",
    icon: Users,
    bgClass: "bg-[#E9F9F0] hover:bg-[#DAF5E6] dark:bg-emerald-950/30",
    arrowClass: "text-emerald-800 dark:text-emerald-400",
  },
  {
    title: "Customer Support",
    icon: Headset,
    bgClass: "bg-[#EEF4FF] hover:bg-[#E2ECFF] dark:bg-blue-950/30",
    arrowClass: "text-blue-700 dark:text-blue-400",
  },
  {
    title: "Operations",
    icon: Settings,
    bgClass: "bg-[#FDF1E8] hover:bg-[#FCE6D6] dark:bg-orange-950/30",
    arrowClass: "text-amber-700 dark:text-amber-400",
  },
  {
    title: "Finance & Accounting",
    icon: Coins,
    bgClass: "bg-[#FDF1E8] hover:bg-[#FCE6D6] dark:bg-orange-950/30",
    arrowClass: "text-amber-700 dark:text-amber-400",
  },
  {
    title: "Human Resources",
    icon: User,
    bgClass: "bg-[#EEF4FF] hover:bg-[#E2ECFF] dark:bg-blue-950/30",
    arrowClass: "text-blue-700 dark:text-blue-400",
  },
  {
    title: "Quality Assurance",
    icon: ShieldCheck,
    bgClass: "bg-[#E9F9F0] hover:bg-[#DAF5E6] dark:bg-emerald-950/30",
    arrowClass: "text-emerald-800 dark:text-emerald-400",
  },
];

export function EmployerJobRoles() {
  return (
    <section className="py-[45px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {ROLE_CATEGORIES.map((role) => {
            const Icon = role.icon;
            return (
              <a
                key={role.title}
                href={siteConfig.links.employer}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-card px-4 py-3.5 transition-all duration-300 ease-out hover:scale-[1.03] dark:border-slate-800"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[9px] border border-[#F3F3F3] bg-[#F8F9FA] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[13px] font-semibold text-slate-900 dark:text-white truncate">
                    {role.title}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
