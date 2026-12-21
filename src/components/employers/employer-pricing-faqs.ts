export const EMPLOYER_FAQS = [
  {
    question: "How do I apply for jobs on Hirance?",
    answer:
      "Simply swipe right on any job card to apply instantly. Your profile and resume are sent directly to the employer—no forms, no re-uploads.",
  },
  {
    question: "Are the job listings on Hirance verified?",
    answer:
      "Yes. Every employer and job listing goes through our verification process to ensure legitimacy and quality.",
  },
  {
    question: "Can I find work from home and part time jobs on Hirance?",
    answer:
      "Absolutely. Use filters to search specifically for remote, work-from-home, and part-time opportunities across all categories.",
  },
  {
    question: "Is Hirance good for freshers looking for their first job?",
    answer:
      "Yes. Hirance has a large pool of entry-level and fresher-friendly roles. Our AI matching also helps freshers find the best-fit opportunities.",
  },
  {
    question: "What is the AI fit score on job listings?",
    answer:
      "The AI fit score (0–100%) evaluates how well a candidate's profile matches the job requirements based on skills, experience, and preferences.",
  },
  {
    question: "Is it free to search and apply for jobs on Hirance?",
    answer:
      "Yes. Job seekers can search, apply, and manage their applications completely free of charge.",
  },
  {
    question: "How can employers post jobs on Hirance?",
    answer:
      "Employers can sign up, create a company profile, and post jobs in under 60 seconds using our AI-assisted job description builder.",
  },
];

export const DEFAULT_EMPLOYER_PRICING_FAQ_CATEGORY = "job-posting";

export const EMPLOYER_PRICING_FAQ_CATEGORIES = [
  {
    id: "job-posting",
    label: "Job Posting & Applications",
    icon: "briefcase",
    items: [
      {
        question: "Is job posting free on Hirance?",
        answer:
          "Yes! Hirance offers 100% free and unlimited job posting across all plans. You only pay when you shortlist candidates.",
      },
      {
        question: "Are candidate applications unlimited?",
        answer:
          "Yes. You can receive unlimited applications for your job postings without any additional charges.",
      },
      {
        question: "Do I need to pay for every job posting?",
        answer:
          "No. Job posting is completely free. You only use tokens when shortlisting candidates.",
      },
      {
        question: "How many active jobs can I post at a time?",
        answer:
          "Each plan has a limit on the number of active jobs you can keep at one time:\n• Confidence: 10 active jobs\n• Lite: 10 active jobs\n• Pro: 25 active jobs\n• Max: 50 active jobs",
      },
      {
        question: "Why is there a limit on active jobs?",
        answer:
          "The active job limit helps prevent spam and maintain genuine job listings on Hirance.",
      },
      {
        question: "Can I post new jobs after reaching my active job limit?",
        answer:
          "Yes. Simply close or deactivate an existing active job to make space for a new job posting.",
      },
    ],
  },
  {
    id: "tokens-shortlisting",
    label: "Tokens & Shortlisting",
    icon: "coins",
    items: [
      {
        question: "What are tokens on Hirance?",
        answer:
          "Tokens are used to unlock and shortlist candidates. You can use tokens to access candidate shortlisting features.",
      },
      {
        question: "How many tokens are required to shortlist one candidate?",
        answer: "Each candidate shortlist costs 40 tokens.",
      },
      {
        question: "How many candidates can I shortlist with each plan?",
        answer:
          "• Confidence: 1,000 tokens — Approx. 25 shortlists\n• Lite: 2,400 tokens — Approx. 60 shortlists\n• Pro: 6,400 tokens — Approx. 160 shortlists\n• Max: 13,000 tokens — Approx. 325 shortlists",
      },
      {
        question: "What happens when my tokens run out?",
        answer:
          "You can purchase an additional token plan to continue shortlisting candidates.",
      },
      {
        question: "Do unused tokens carry forward after plan expiry?",
        answer:
          "Yes. Unused tokens can be redeemed as an add-on with a new plan purchased within 3 months (90 days) of your previous plan's expiry.",
      },
      {
        question: "Can I redeem unused tokens without purchasing a new plan?",
        answer:
          "No. You need to purchase a new plan to redeem your unused tokens as an add-on.",
      },
      {
        question:
          "What happens if I don't purchase a new plan within 3 months of expiry?",
        answer:
          "Any remaining unused tokens will expire after the 3-month redemption window.",
      },
    ],
  },
  {
    id: "plans-validity",
    label: "Plan Validity & Benefits",
    icon: "file-text",
    items: [
      {
        question: "How long are the plan benefits valid?",
        answer:
          "• Confidence: 15 Days\n• Lite: 1 month\n• Pro: 3 months\n• Max: 6 months",
      },
      {
        question: "Can I upgrade my current plan?",
        answer:
          "You can choose a higher plan based on your hiring requirements. The applicable upgrade terms will be shown during the purchase process.",
      },
    ],
  },
  {
    id: "ai-hiring",
    label: "AI & Hiring Features",
    icon: "sparkles",
    items: [
      {
        question: "What is the AI Candidate Match % Score?",
        answer:
          "Hirance AI evaluates candidate profiles against your job requirements and displays a match percentage to help you identify relevant candidates.",
      },
      {
        question: "What hiring tools are included in the plans?",
        answer:
          "All plans include:\n• Unlimited Free Job Posting\n• Unlimited Candidate Applications\n• AI Job Description Generator\n• One-Click Shortlist & Reject\n• Bulk Interview Scheduling\n• Bulk Selection & Rejection Messaging\n• AI Match Percentage on Every Candidate Profile",
      },
    ],
  },
  {
    id: "pricing-gst",
    label: "Pricing & GST",
    icon: "receipt",
    items: [
      {
        question: "Are the plan prices inclusive of GST?",
        answer:
          "No. All plan prices are exclusive of 18% GST. GST will be added separately at checkout.",
      },
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise Solutions",
    icon: "building",
    items: [
      {
        question: "Do you offer customized plans for enterprises?",
        answer:
          "Yes. Enterprises with specific hiring requirements can request customized solutions.",
      },
      {
        question: "How can I get an enterprise plan?",
        answer:
          "Leave your contact details using the Request a Call Back option. Our team will contact you to discuss your requirements.",
      },
    ],
  },
  {
    id: "job-validity-data",
    label: "Job Validity & Candidate Data",
    icon: "database",
    items: [
      {
        question: "How long will a job posting remain live on Hirance?",
        answer:
          "Every job posting will remain live for 15 days from the date of posting.",
      },
      {
        question: "What happens to my job postings after 15 days?",
        answer:
          "After 15 days, the job posting will expire and will no longer be live on Hirance. You can post a new job as per your plan's active job limit.",
      },
      {
        question: "How long can I access candidate data after my plan expires?",
        answer:
          "You can access candidate data and applications received during your plan validity for up to 1 month after your plan expires.",
      },
      {
        question: "What happens to candidate data after 1 month of plan expiry?",
        answer:
          "After the 1-month post-expiry access period, your access to the candidate data will end.",
      },
      {
        question: "What happens if I purchase the same plan again?",
        answer:
          "If you purchase the same plan again, your remaining unused tokens will be added to the new plan's tokens. Your new plan validity will start from the date of the new purchase.\n\nExample:\n• Existing unused tokens: 300\n• New plan tokens: 1,000\n• Total available tokens: 1,300\n• New validity: Starts from the new purchase date.",
      },
    ],
  },
] as const;
