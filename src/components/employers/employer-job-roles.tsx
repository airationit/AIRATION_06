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
    icon: React.forwardRef<SVGSVGElement, { className?: string }>(({ className }, ref) => (
      <svg
        ref={ref}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M12.419 21.5H8.875C8.80367 21.5 8.732 21.4983 8.66 21.495C8.58867 21.491 8.51733 21.4857 8.446 21.479C8.37467 21.4723 8.30367 21.4637 8.233 21.453C8.16233 21.4423 8.09167 21.43 8.021 21.416C7.951 21.402 7.88133 21.3863 7.812 21.369C7.74267 21.3517 7.67367 21.3327 7.605 21.312C7.53633 21.2907 7.46833 21.268 7.401 21.244C7.33367 21.22 7.267 21.1943 7.201 21.167C7.135 21.1397 7.06933 21.1107 7.004 21.08C6.93867 21.0493 6.875 21.017 6.813 20.983C6.74967 20.9497 6.68733 20.9147 6.626 20.878C6.56467 20.8407 6.504 20.8023 6.444 20.763C6.38467 20.723 6.32633 20.6817 6.269 20.639C6.21167 20.5963 6.15533 20.5523 6.1 20.507C6.04467 20.4617 5.99033 20.415 5.937 20.367C5.88367 20.319 5.83167 20.2697 5.781 20.219C5.73033 20.1683 5.681 20.1163 5.633 20.063C5.585 20.0097 5.53833 19.9553 5.493 19.9C5.44767 19.8447 5.40367 19.7883 5.361 19.731C5.31833 19.6737 5.277 19.6153 5.237 19.556C5.197 19.4967 5.15867 19.436 5.122 19.374C5.08533 19.312 5.05033 19.2497 5.017 19.187C4.983 19.1243 4.95067 19.0607 4.92 18.996C4.88933 18.9307 4.86033 18.865 4.833 18.799C4.80567 18.733 4.78 18.6663 4.756 18.599C4.732 18.5317 4.70933 18.4637 4.688 18.395C4.66667 18.3263 4.64767 18.2573 4.631 18.188C4.61433 18.1187 4.59867 18.049 4.584 17.979C4.57 17.9083 4.55767 17.8377 4.547 17.767C4.53633 17.6963 4.52767 17.6253 4.521 17.554C4.51433 17.4827 4.509 17.4113 4.505 17.34C4.50167 17.268 4.5 17.1963 4.5 17.125V6.875C4.5 6.80367 4.50167 6.732 4.505 6.66C4.509 6.58867 4.51433 6.51733 4.521 6.446C4.52767 6.37467 4.53633 6.30367 4.547 6.233C4.55767 6.16233 4.57 6.09167 4.584 6.021C4.598 5.95033 4.61367 5.88067 4.631 5.812C4.64833 5.74267 4.66733 5.67367 4.688 5.605C4.70867 5.53633 4.73133 5.46833 4.756 5.401C4.78067 5.33367 4.80633 5.267 4.833 5.201C4.85967 5.135 4.88867 5.06933 4.92 5.004C4.95133 4.93867 4.98367 4.875 5.017 4.813C5.05033 4.74967 5.08533 4.68733 5.122 4.626C5.15933 4.56467 5.19767 4.504 5.237 4.444C5.277 4.38467 5.31833 4.32633 5.361 4.269C5.40367 4.21167 5.44767 4.15533 5.493 4.1C5.53833 4.04467 5.585 3.99033 5.633 3.937C5.681 3.88367 5.73033 3.83167 5.781 3.781C5.83167 3.73033 5.88367 3.681 5.937 3.633C5.99033 3.585 6.04467 3.53833 6.1 3.493C6.15533 3.44767 6.21167 3.40367 6.269 3.361C6.32633 3.31833 6.38467 3.277 6.444 3.237C6.504 3.19767 6.56467 3.15933 6.626 3.122C6.68733 3.08533 6.74967 3.05033 6.813 3.017C6.87567 2.983 6.93933 2.95067 7.004 2.92C7.06933 2.88933 7.135 2.86033 7.201 2.833C7.267 2.80567 7.33367 2.78 7.401 2.756C7.46833 2.732 7.53633 2.70933 7.605 2.688C7.67367 2.66667 7.74267 2.64767 7.812 2.631C7.88133 2.61433 7.951 2.59867 8.021 2.584C8.091 2.56933 8.16167 2.557 8.233 2.547C8.30433 2.537 8.37533 2.52833 8.446 2.521C8.51667 2.51367 8.588 2.50833 8.66 2.505C8.732 2.50167 8.80367 2.5 8.875 2.5H15.125C15.1963 2.5 15.268 2.50167 15.34 2.505C15.4113 2.509 15.4827 2.51433 15.554 2.521C15.6253 2.52767 15.6963 2.53633 15.767 2.547C15.8377 2.55767 15.9083 2.57 15.979 2.584C16.049 2.598 16.1187 2.61367 16.188 2.631C16.2573 2.64833 16.3263 2.66733 16.395 2.688C16.4637 2.70867 16.5317 2.73133 16.599 2.756C16.6663 2.78067 16.733 2.80633 16.799 2.833C16.865 2.85967 16.9307 2.88867 16.996 2.92C17.0613 2.95133 17.125 2.98367 17.187 3.017C17.2503 3.05033 17.3127 3.08533 17.374 3.122C17.4353 3.15933 17.496 3.19767 17.556 3.237C17.6153 3.277 17.6737 3.31833 17.731 3.361C17.7883 3.40367 17.8447 3.44767 17.9 3.493C17.9553 3.53833 18.0097 3.585 18.063 3.633C18.1163 3.681 18.1683 3.73033 18.219 3.781C18.2697 3.83167 18.319 3.88367 18.367 3.937C18.415 3.99033 18.4617 4.04467 18.507 4.1C18.5523 4.15533 18.5963 4.21167 18.639 4.269C18.6817 4.32633 18.723 4.38467 18.763 4.444C18.8023 4.504 18.8407 4.56467 18.878 4.626C18.9147 4.68733 18.9497 4.74967 18.983 4.813C19.017 4.87567 19.0493 4.93933 19.08 5.004C19.1107 5.06933 19.1397 5.135 19.167 5.201C19.1943 5.267 19.22 5.33367 19.244 5.401C19.268 5.46833 19.2907 5.53633 19.312 5.605C19.3327 5.67367 19.3517 5.74267 19.369 5.812C19.3863 5.88133 19.402 5.951 19.416 6.021C19.43 6.09167 19.4423 6.16233 19.453 6.233C19.4637 6.30367 19.4723 6.37467 19.479 6.446C19.4857 6.51733 19.491 6.58867 19.495 6.66C19.499 6.73133 19.5007 6.803 19.5 6.875V12.228M8 6.5H11.5M8 10H16M8 13.5H13.4M8 17H10.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 18C14 18.7956 14.3161 19.5587 14.8787 20.1213C15.4413 20.6839 16.2044 21 17 21C17.7956 21 18.5587 20.6839 19.1213 20.1213C19.6839 19.5587 20 18.7956 20 18C20 17.2044 19.6839 16.4413 19.1213 15.8787C18.5587 15.3161 17.7956 15 17 15C16.2044 15 15.4413 15.3161 14.8787 15.8787C14.3161 16.4413 14 17.2044 14 18Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 15H19C19.7956 15 20.5587 15.3161 21.1213 15.8787C21.6839 16.4413 22 17.2044 22 18C22 18.7956 21.6839 19.5587 21.1213 20.1213C20.5587 20.6839 19.7956 21 19 21H17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )),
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white bg-[#F8F9FA] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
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
