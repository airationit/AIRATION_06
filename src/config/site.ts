export const siteConfig = {
  name: "Hirance",
  tagline: "Next-Gen Swipe-Based Hiring Platform",
  description:
    "Hirance is a next-generation swipe-based hiring platform. Fastest way to post & apply for jobs with zero forms, zero scrolling, zero waiting, and instant AI match scores.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hirance.com",
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || "https://hirance.com"}/images/hirance-social.png`,
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://hirance.com"}/images/icon.png`,
  socialTitle: "Hirance - Next-Gen Swipe-Based Hiring Platform",
  socialDescription: "Discover job opportunities and connect with employers on Hirance.",
  links: {
    // Google Play store listing
    playStore: process.env.NEXT_PUBLIC_CANDIDATE_URL || "https://play.google.com/store/apps/details?id=com.hirance",
    employer: process.env.NEXT_PUBLIC_EMPLOYER_URL || "https://employer.hirance.com/",
    twitter: "#",
    github: "#",
  },
  /** Dual audience: employers use the web; candidates use the mobile app */
  audiences: [
    {
      id: "employers",
      label: "Employers",
      href: "/employers",
      hint: "Web platform",
      cta: "For Employers",
      external: false,
    },
    {
      id: "candidates",
      label: "Candidates",
      href: process.env.NEXT_PUBLIC_CANDIDATE_URL || "https://play.google.com/store/apps/details?id=com.hirance",
      hint: "Mobile app",
      cta: "Download App",
      external: true,
    },
  ],
  nav: [
    {
      label: "Jobs",
      href: "/jobs",
      subNav: {
        leftSections: [
          {
            title: "Work Mode",
            items: [
              { label: "Work from Office Jobs", href: "/jobs/work-from-office-jobs" },
              { label: "Field Jobs", href: "/jobs/field-jobs" },
              { label: "Work from Home Jobs", href: "/jobs/work-from-home-jobs" },
            ],
          },
          {
            title: "Job Type",
            items: [
              { label: "Full-time Jobs", href: "/jobs/full-time-jobs" },
              { label: "Part-time Jobs", href: "/jobs/part-time-jobs" },
            ],
          },
          {
            title: "Work Shift",
            items: [
              { label: "Day Shift Jobs", href: "/jobs/day-shift-jobs" },
              { label: "Night Shift Jobs", href: "/jobs/night-shift-jobs" },
              { label: "Hybrid Jobs", href: "/jobs/hybrid-jobs" },
            ],
          },
        ],
        right: [
          {
            label: "Jobs By City",
            href: "/jobs-by-city",
            hasArrow: true,
            viewAllText: "View All Cities",
            viewAllHref: "/jobs-by-city",
            flyoutItems: [
              { label: "Jobs in Bangalore", href: "/jobs/jobs-in-bangalore" },
              { label: "Jobs in Lucknow", href: "/jobs/jobs-in-lucknow" },
              { label: "Jobs in Mumbai", href: "/jobs/jobs-in-mumbai" },
              { label: "Jobs in Delhi NCR", href: "/jobs/jobs-in-delhi-ncr" },
              { label: "Jobs in Pune", href: "/jobs/jobs-in-pune" },
              { label: "Jobs in Hyderabad", href: "/jobs/jobs-in-hyderabad" },
              { label: "Jobs in Chennai", href: "/jobs/jobs-in-chennai" },
            ],
          },
          {
            label: "Jobs By Department",
            href: "/jobs-by-department",
            hasArrow: true,
            viewAllText: "View All Departments",
            viewAllHref: "/jobs-by-department",
            flyoutItems: [
              { label: "Software & IT Jobs", href: "/jobs/software-developer-jobs" },
              { label: "Sales & Marketing Jobs", href: "/jobs/sales-executive" },
              { label: "Human Resources (HR)", href: "/jobs/hr-manager" },
              { label: "Finance & Accounts", href: "/jobs/accountant" },
              { label: "Operations & Admin", href: "/jobs/operations-executive" },
              { label: "Design & Creative", href: "/jobs/ui-ux-designer" },
            ],
          },
          {
            label: "Jobs By Qualification",
            href: "/jobs?keyword=Jobs+By+Qualification",
            hasArrow: true,
            flyoutItems: [
              { label: "10th Pass Jobs", href: "/jobs?keyword=10th+Pass" },
              { label: "12th Pass Jobs", href: "/jobs?keyword=12th+Pass" },
              { label: "Diploma Jobs", href: "/jobs?keyword=Diploma" },
              { label: "Graduate Jobs", href: "/jobs?keyword=Graduate" },
              { label: "Post Graduate Jobs", href: "/jobs?keyword=Post+Graduate" },
            ],
          },
          {
            label: "Others",
            href: "/jobs?keyword=Others",
            hasArrow: true,
            flyoutItems: [
              { label: "Free Job Alert on WhatsApp / Email", href: "/free-job-alerts" },
              { label: "Download Hirance App", href: "/download-app" },
              { label: "Blog", href: "/blog" },
              { label: "Contact Us", href: "/contact" },
            ],
          },
        ],
      },
    },


    // { label: "Why Hirance?", href: "/about-us" },
    { label: "Blog", href: "/blog" },
    { label: "Resume Builder", href: "/download-app" },
  ],
};
