import { avatarSVGExact, buildFieldSamplesExact } from "./sample-engine";

export type ExperienceLevel = "fresher" | "experienced";

export type TemplateId = "classic" | "modern" | "sidebar";

export interface ResumeField {
  id: string;
  name: string;
  title: string;
  basic?: boolean;
  kw?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  board?: string;
  score: string;
  start: string;
  end: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  city: string;
  start: string;
  end: string;
  current: boolean;
  desc: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tech: string;
  link: string;
  desc: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  company: string;
  start: string;
  end: string;
  desc: string;
}

export interface CertItem {
  id: string;
  name: string;
  org: string;
  year: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  city: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

export interface ResumeState {
  field: string | null;
  level: ExperienceLevel | null;
  step: number;
  template: TemplateId;
  accent: string;
  photo: string;
  showPhoto: boolean;
  personal: PersonalInfo;
  education: EducationItem[];
  projects: ProjectItem[];
  internships: InternshipItem[];
  experience: ExperienceItem[];
  certs: CertItem[];
  skills: string[];
  languages: string;
  achievements: string;
  hobbies: string;
  jd: string;
}

export type ResumeLayoutVariant =
  | "modern"
  | "classic"
  | "sidebar"
  | "darkSidebar"
  | "headerBand"
  | "serif"
  | "timeline"
  | "splitColumn"
  | "spotlight";

export interface SampleResumePreset {
  id: string;
  fieldId: string;
  level: ExperienceLevel;
  label: string;
  role: string;
  template: TemplateId;
  accent: string;
  variant?: number;
  layoutVariant?: ResumeLayoutVariant;
  darkSidebar?: boolean;
  headerBand?: boolean;
  serif?: boolean;
  score: number;
  avatarSeed: number;
  resume: ResumeState;
}

export const RESUME_STORAGE_KEY = "hirance_resume_v2";
export const SOCIAL_UNLOCK_KEY = "hirance_social_unlocks_v1";

export const ACCENTS = [
  "#2563EB",
  "#0E7490",
  "#0F766E",
  "#B42318",
  "#1F2937",
  "#C2410C",
] as const;

export const ACTION_VERBS = [
  "Built",
  "Led",
  "Improved",
  "Reduced",
  "Increased",
  "Designed",
  "Automated",
  "Managed",
  "Launched",
  "Delivered",
  "Analyzed",
  "Created",
] as const;

export const RESUME_FIELDS: ResumeField[] = [
  { id: "swdev", name: "Software Development", title: "Software Developer" },
  { id: "qa", name: "QA & Testing", title: "QA Engineer" },
  { id: "devops", name: "DevOps & Cloud", title: "DevOps Engineer" },
  { id: "datasci", name: "Data Science & Analytics", title: "Data Analyst" },
  { id: "aiml", name: "AI & Machine Learning", title: "Machine Learning Engineer" },
  { id: "dataeng", name: "Data Engineering", title: "Data Engineer" },
  { id: "security", name: "Cybersecurity", title: "Cybersecurity Analyst" },
  { id: "support", name: "IT Support & Networking", title: "IT Support Engineer" },
  { id: "dba", name: "Database Administration", title: "Database Administrator" },
  { id: "erp", name: "ERP, CRM & Platforms", title: "ERP / CRM Consultant" },
  { id: "iot", name: "Embedded & IoT", title: "Embedded Systems Engineer" },
  { id: "game", name: "Game Development", title: "Game Developer" },
  { id: "web3", name: "Blockchain & Web3", title: "Blockchain Developer" },
  { id: "ba", name: "Business Analysis", title: "Business Analyst" },
  { id: "techwrite", name: "Technical Writing", title: "Technical Writer" },
  { id: "lead", name: "Leadership & Management", title: "Engineering Manager" },
  { id: "pm", name: "Product Management", title: "Product Manager" },
  { id: "project", name: "Project & Program Management", title: "Project Manager" },
  { id: "ops", name: "Operations & Admin", title: "Operations Executive" },
  { id: "hr", name: "Human Resources", title: "HR Executive" },
  { id: "sales", name: "Sales & Business Development", title: "Business Development Executive" },
  { id: "bpo", name: "Customer Support & BPO", title: "Customer Support Executive" },
  { id: "brand", name: "Marketing & Brand", title: "Marketing Executive" },
  { id: "digital", name: "Digital Marketing", title: "Digital Marketing Executive" },
  { id: "content", name: "Content & Copywriting", title: "Content Writer" },
  { id: "uiux", name: "UI/UX Design", title: "UI/UX Designer" },
  { id: "graphic", name: "Graphic & Visual Design", title: "Graphic Designer" },
  { id: "video", name: "Video Editing & Production", title: "Video Editor" },
  { id: "finance", name: "Finance & Accounting", title: "Accountant" },
  { id: "teach", name: "Teaching & Training", title: "Trainer" },
  { id: "legal", name: "Legal & Compliance", title: "Legal Associate" },
  {
    id: "general",
    name: "Any Graduate / Fresher (No Specialisation)",
    title: "Graduate Trainee",
    basic: true,
    kw: "any stream ba bcom bsc b.a b.com b.sc graduate fresher 12th 10th general trainee",
  },
  {
    id: "dataentry",
    name: "Data Entry & Back Office",
    title: "Data Entry Operator",
    basic: true,
    kw: "computer operator typing back office 12th 10th mis",
  },
  {
    id: "frontoffice",
    name: "Front Office & Reception",
    title: "Front Office Executive",
    basic: true,
    kw: "receptionist front desk 12th graduate",
  },
  {
    id: "retail",
    name: "Retail & Store Sales",
    title: "Retail Sales Associate",
    basic: true,
    kw: "shop store counter sales cashier 10th 12th",
  },
  {
    id: "delivery",
    name: "Delivery, Warehouse & Logistics",
    title: "Delivery Executive",
    basic: true,
    kw: "delivery boy rider warehouse picker packer logistics 10th 12th",
  },
  {
    id: "technician",
    name: "Technician (ITI & Diploma)",
    title: "Technician",
    basic: true,
    kw: "iti diploma electrician fitter mechanic welder polytechnic 10th 12th",
  },
  {
    id: "hospitality",
    name: "Hotel, Restaurant & Hospitality",
    title: "Hospitality Executive",
    basic: true,
    kw: "hotel restaurant steward waiter housekeeping cook 10th 12th",
  },
  {
    id: "securityguard",
    name: "Security & Facility Services",
    title: "Security Guard",
    basic: true,
    kw: "guard security housekeeping facility 10th",
  },
  {
    id: "driver",
    name: "Driver & Transport",
    title: "Driver",
    basic: true,
    kw: "driver cab car truck licence transport 10th",
  },
];

export const FIELD_GROUPS: { name: string; ids: string[] }[] = [
  {
    name: "Tech & Engineering",
    ids: ["swdev", "qa", "devops", "security", "support", "dba", "erp", "iot", "game", "web3"],
  },
  { name: "Data & AI", ids: ["datasci", "aiml", "dataeng"] },
  { name: "Design & Content", ids: ["uiux", "graphic", "video", "content", "techwrite"] },
  {
    name: "Business & Marketing",
    ids: ["ba", "pm", "project", "lead", "ops", "sales", "brand", "digital"],
  },
  { name: "People, Finance & More", ids: ["hr", "bpo", "finance", "teach", "legal"] },
  {
    name: "10th, 12th, ITI & Diploma Jobs",
    ids: [
      "general",
      "dataentry",
      "frontoffice",
      "retail",
      "delivery",
      "technician",
      "hospitality",
      "securityguard",
      "driver",
    ],
  },
];

export const FIELD_ICON_PATHS: Record<string, string> = {
  swdev: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  qa: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  devops: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  datasci: '<path d="M3 3v18h18"/><path d="M8 17v-5"/><path d="M13 17V8"/><path d="M18 17v-3"/>',
  aiml: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  dataeng: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  security: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  support: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3h14v3M12 13V8"/>',
  dba: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  erp: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  iot: '<path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
  game: '<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4"/><path d="M15 11h.01M18 13h.01"/>',
  web3: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M11 7h3a3 3 0 0 1 3 3v3M13 17h-3a3 3 0 0 1-3-3v-3"/>',
  ba: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  techwrite: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  lead: '<path d="M4 22V4"/><path d="M4 4h13l-2.5 4.5L17 13H4"/>',
  pm: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  project: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
  ops: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  hr: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  sales: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20"/>',
  bpo: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
  brand: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 5V5L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
  digital: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  content: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  uiux: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  graphic: '<circle cx="12" cy="12" r="10"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16.5" cy="10.5" r="1"/><path d="M12 22a2.5 2.5 0 0 1 0-5h3a3 3 0 0 0 3-3"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
  finance: '<path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10"/>',
  teach: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  legal: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  general: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"/>',
  dataentry: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  frontoffice: '<path d="M3 18h18"/><path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 11V8M10 8h4"/>',
  retail: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  delivery: '<path d="M1 4h14v12H1z"/><path d="M15 8h4l3 3.5V16h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  technician: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  hospitality: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
  securityguard: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3"/>',
  driver: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>',
};

export const FIELD_KW: Record<string, string> = {
  swdev: "developer programmer coder sde software engineer java python react node javascript full stack frontend backend web developer android ios app developer mern php .net",
  qa: "tester testing quality assurance manual automation selenium sdet test engineer",
  devops: "cloud aws azure gcp docker kubernetes sre site reliability",
  datasci: "data analyst analytics mis excel power bi tableau sql business intelligence bi",
  aiml: "ai ml machine learning deep learning genai llm nlp computer vision data scientist",
  dataeng: "data engineer etl big data spark hadoop pipeline",
  security: "cyber security infosec soc vapt ethical hacking pentest",
  support: "it helpdesk desktop support network engineer system admin sysadmin hardware ccna",
  dba: "database dba sql oracle mysql postgres",
  erp: "sap salesforce crm erp zoho dynamics oracle apps",
  iot: "embedded firmware iot electronics ece vlsi arduino",
  game: "game unity unreal gaming",
  ba: "business analyst ba brd requirements",
  techwrite: "technical writer documentation writer",
  lead: "manager management leadership team lead head director",
  pm: "product manager pm apm product owner",
  project: "project manager scrum master pmo program manager coordinator",
  ops: "operations admin administration office supply chain procurement facility back office manager",
  hr: "hr human resources recruiter recruitment talent acquisition payroll mba hr hrbp",
  sales: "sales business development bde bdm marketing executive field sales inside sales telecaller mba",
  bpo: "bpo call center call centre customer care customer service telecaller voice process chat process support executive",
  brand: "marketing brand mba marketing fmcg",
  digital: "digital marketing seo sem smm social media ads performance marketing",
  content: "content writer copywriter writer blogger editor",
  uiux: "ui ux designer product designer figma web designer",
  graphic: "graphic designer visual designer photoshop illustrator canva",
  video: "video editor youtube editing motion graphics animator",
  finance: "finance accounts accountant accounting ca cma commerce b.com m.com tally gst audit taxation banking",
  teach: "teacher teaching tutor trainer faculty lecturer professor school b.ed",
  legal: "legal lawyer advocate llb law compliance company secretary cs",
  general: "fresher graduate any graduate ba b.a bcom b.com bsc b.sc 12th pass trainee no experience",
  dataentry: "data entry computer operator typing back office",
  frontoffice: "receptionist front desk front office reception",
  retail: "retail shop store cashier salesman sales girl counter",
  delivery: "delivery boy rider warehouse picker packer logistics courier",
  technician: "technician electrician fitter mechanic welder iti diploma plumber ac technician",
  hospitality: "hotel restaurant waiter steward chef cook housekeeping hospitality",
  securityguard: "security guard watchman bouncer housekeeping facility",
  driver: "driver chauffeur cab truck delivery van transport",
  web3: "blockchain web3 crypto solidity",
};

export const SKILL_SUGGESTIONS: Record<string, string[]> = {
  swdev: ["Java", "Python", "JavaScript", "React", "Node.js", "Spring Boot", "SQL", "Git", "REST APIs", "Data Structures & Algorithms"],
  qa: ["Manual Testing", "Selenium", "Test Cases", "JIRA", "Postman", "API Testing", "Cypress", "Java", "SQL", "Agile"],
  devops: ["Linux", "AWS", "Azure", "Docker", "Kubernetes", "Jenkins", "Terraform", "CI/CD", "Git", "Bash"],
  datasci: ["Excel", "SQL", "Python", "Power BI", "Tableau", "Pandas", "Statistics", "Data Visualization", "Google Analytics"],
  aiml: ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "LLMs", "Computer Vision", "MLOps"],
  dataeng: ["SQL", "Python", "Apache Spark", "Kafka", "Airflow", "ETL", "Snowflake", "Databricks", "AWS Glue", "Data Modeling"],
  security: ["Network Security", "Linux", "Kali Linux", "Wireshark", "Burp Suite", "OWASP", "SIEM", "Firewalls", "VAPT", "Incident Response"],
  support: ["Windows Server", "Active Directory", "Networking", "TCP/IP", "Troubleshooting", "CCNA", "Linux", "Ticketing Tools", "Hardware", "Office 365"],
  dba: ["SQL", "MySQL", "PostgreSQL", "Oracle", "MS SQL Server", "MongoDB", "Backup & Recovery", "Performance Tuning", "PL/SQL", "Replication"],
  erp: ["SAP", "SAP FICO", "SAP MM", "Salesforce", "Oracle ERP", "Microsoft Dynamics", "Zoho CRM", "ServiceNow", "Workflow Automation"],
  iot: ["C", "C++", "Embedded C", "Microcontrollers", "Arduino", "Raspberry Pi", "RTOS", "PCB Design", "UART/SPI/I2C", "MQTT"],
  game: ["Unity", "C#", "Unreal Engine", "C++", "Blender", "Game Physics", "Level Design", "Shader Programming", "Multiplayer Networking"],
  web3: ["Solidity", "Ethereum", "Smart Contracts", "Web3.js", "Ethers.js", "Hardhat", "Rust", "DeFi", "NFTs", "Cryptography"],
  ba: ["Requirement Gathering", "BRD/FRD", "User Stories", "JIRA", "SQL", "Excel", "Power BI", "Process Mapping", "Stakeholder Management", "Agile"],
  techwrite: ["Technical Documentation", "API Documentation", "Markdown", "Confluence", "DITA", "User Manuals", "Editing", "Git", "Information Architecture"],
  lead: ["Team Leadership", "People Management", "Strategic Planning", "Stakeholder Management", "Hiring", "Mentoring", "Budgeting", "Performance Reviews", "Agile"],
  pm: ["Product Strategy", "Roadmapping", "User Research", "PRDs", "A/B Testing", "Analytics", "JIRA", "Figma", "SQL", "Go-to-Market"],
  project: ["Project Planning", "Agile", "Scrum", "JIRA", "MS Project", "Risk Management", "Stakeholder Management", "PMP", "Budgeting", "Resource Planning"],
  ops: ["MS Excel", "Process Management", "Vendor Management", "Inventory Management", "MIS Reporting", "Coordination", "Documentation", "ERP Tools"],
  hr: ["Recruitment", "Talent Acquisition", "Onboarding", "HRMS", "Payroll", "Employee Engagement", "Labour Law Basics", "Sourcing", "Naukri / LinkedIn Recruiter", "MS Excel"],
  sales: ["B2B Sales", "Lead Generation", "Cold Calling", "CRM", "Negotiation", "Client Relationship", "Pitching", "Market Research", "Target Achievement", "Communication"],
  bpo: ["Customer Service", "Communication", "Voice Process", "Chat Support", "Email Support", "CRM Tools", "Problem Solving", "Typing Speed", "Hindi", "English"],
  brand: ["Brand Strategy", "Market Research", "Campaign Planning", "Event Marketing", "Public Relations", "Consumer Insights", "Copywriting", "Budget Management"],
  digital: ["SEO", "Google Ads", "Meta Ads", "Social Media Marketing", "Google Analytics", "Email Marketing", "Content Marketing", "Canva", "Performance Marketing", "WordPress"],
  content: ["Content Writing", "Copywriting", "SEO Writing", "Blogging", "Proofreading", "Research", "Social Media Content", "Scriptwriting", "WordPress", "Grammarly"],
  uiux: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research", "Design Systems", "Usability Testing", "Interaction Design", "HTML/CSS"],
  graphic: ["Photoshop", "Illustrator", "CorelDRAW", "Canva", "InDesign", "Typography", "Branding", "Logo Design", "Print Design", "Social Media Creatives"],
  video: ["Premiere Pro", "After Effects", "Final Cut Pro", "DaVinci Resolve", "CapCut", "Color Grading", "Motion Graphics", "Sound Editing", "Storyboarding", "YouTube Shorts / Reels"],
  finance: ["Tally", "GST", "TDS", "Accounts Payable", "Accounts Receivable", "Bank Reconciliation", "MS Excel", "Financial Reporting", "Taxation", "Zoho Books"],
  teach: ["Curriculum Design", "Classroom Management", "Lesson Planning", "Communication", "Online Teaching", "LMS", "Assessment", "Mentoring", "Public Speaking"],
  general: ["MS Office", "MS Excel", "Communication", "English", "Hindi", "Typing", "Teamwork", "Time Management", "Problem Solving", "Basic Computer"],
  dataentry: ["Fast Typing", "Data Entry", "MS Excel", "MS Word", "Google Sheets", "Hindi Typing", "Tally", "Email Handling", "Accuracy", "Basic Computer"],
  frontoffice: ["Communication", "Customer Handling", "Phone Etiquette", "MS Office", "Visitor Management", "Appointment Scheduling", "English", "Hindi", "Record Keeping", "Grooming"],
  retail: ["Customer Service", "Billing", "POS Software", "Cash Handling", "Product Knowledge", "Upselling", "Stock Management", "Visual Merchandising", "Communication", "Teamwork"],
  delivery: ["Two-wheeler Driving", "Valid Driving Licence", "Route Knowledge", "Google Maps", "Cash on Delivery", "Customer Handling", "Time Management", "Packing", "Inventory Basics", "Smartphone Apps"],
  technician: ["Electrical Wiring", "Fitting", "Machine Maintenance", "Troubleshooting", "Reading Drawings", "Safety Practices", "Hand and Power Tools", "Soldering", "Preventive Maintenance", "AutoCAD Basics"],
  hospitality: ["Guest Service", "Food and Beverage Service", "Housekeeping", "Hygiene Standards", "Order Taking", "Billing", "Communication", "Teamwork", "English", "Hindi"],
  securityguard: ["Access Control", "CCTV Monitoring", "Patrolling", "Visitor Register", "Fire Safety", "First Aid", "Emergency Response", "Report Writing", "Discipline", "Hindi"],
  driver: ["LMV Licence", "Commercial Licence", "Safe Driving", "Route Knowledge", "Google Maps", "Vehicle Maintenance", "Punctuality", "Customer Handling", "Smartphone Apps", "Hindi"],
  legal: ["Legal Drafting", "Contract Review", "Legal Research", "Compliance", "Corporate Law", "Due Diligence", "Regulatory Filings", "Labour Law", "Documentation", "MS Word"],
};

const CONTENT_GROUPS: Record<string, string> = {
  general: "basic",
  dataentry: "basic",
  frontoffice: "basic",
  retail: "basic",
  delivery: "basic",
  technician: "basic",
  hospitality: "basic",
  securityguard: "basic",
  driver: "basic",
  swdev: "tech",
  qa: "qa",
  devops: "tech",
  security: "tech",
  support: "tech",
  dba: "tech",
  erp: "tech",
  iot: "tech",
  game: "tech",
  web3: "tech",
  datasci: "data",
  aiml: "data",
  dataeng: "data",
  uiux: "design",
  graphic: "design",
  video: "design",
  brand: "mkt",
  digital: "mkt",
  content: "mkt",
  techwrite: "mkt",
  ba: "biz",
  pm: "biz",
  project: "biz",
  lead: "biz",
  ops: "biz",
  hr: "people",
  teach: "people",
  sales: "sales",
  bpo: "sales",
  finance: "fin",
  legal: "fin",
};

export const SAMPLE_EXPERIENCE_LINES: Record<string, string[]> = {
  basic: [
    "Handled [X]+ customers every day at [store / office]",
    "Entered and checked [X]+ records daily with [X]% accuracy",
    "Delivered [X]+ orders per day with a [X]% on-time rate",
    "Maintained [stock / visitor register / cash] for [X] items or people every day",
    "Trained [X] new staff members on [task]",
  ],
  tech: [
    "Developed and shipped [feature/module] used by [X]+ users",
    "Reduced [load time / API response time] by [X]% by optimizing [what]",
    "Fixed [X]+ production issues and improved release stability",
    "Automated [manual task] using [tool], saving [X] hours every week",
    "Wrote unit tests and raised code coverage from [X]% to [Y]%",
  ],
  qa: [
    "Wrote and executed [X]+ test cases for [web / mobile] application",
    "Found and reported [X]+ bugs in JIRA before production release",
    "Automated [X]+ regression tests using [Selenium / Cypress], cutting test time by [X]%",
    "Tested [X]+ REST APIs using Postman",
  ],
  data: [
    "Built [X] dashboards in [Power BI / Tableau] used by [team] for weekly decisions",
    "Cleaned and analyzed [X]+ rows of data using [Python / SQL]",
    "Automated [report] using [tool], cutting turnaround from [X] days to [Y] hours",
    "Built data pipelines in [Spark / Airflow] processing [X] GB daily",
  ],
  design: [
    "Designed [X]+ screens / creatives for [product / brand] in [Figma / Photoshop]",
    "Improved [conversion / engagement] by [X]% by redesigning [page / flow]",
    "Built and maintained a design system used across [X] projects",
  ],
  mkt: [
    "Grew [Instagram / LinkedIn] followers from [X] to [Y] in [Z] months",
    "Managed ₹[X] monthly ad budget on [Google / Meta] at [X]x ROAS",
    "Increased organic traffic by [X]% through SEO on [X] pages",
  ],
  biz: [
    "Gathered requirements from [X] stakeholders and wrote [BRD / PRD] for [project]",
    "Led a team of [X] to deliver [project] [X] weeks ahead of schedule",
    "Improved [process], reducing turnaround time by [X]%",
  ],
  people: [
    "Hired [X]+ candidates for [roles] with an average closure time of [X] days",
    "Ran onboarding for [X]+ new joiners",
    "Trained [X]+ students / employees on [topic] with [X]% positive feedback",
  ],
  sales: [
    "Achieved [X]% of monthly sales target for [X] months in a row",
    "Generated [X]+ qualified leads per month through [calls / LinkedIn / visits]",
    "Handled [X]+ customer queries daily with a [X]% CSAT score",
  ],
  fin: [
    "Managed accounts payable / receivable for [X]+ vendors in [Tally / Zoho]",
    "Filed GST / TDS returns on time for [X] months with zero penalties",
    "Completed monthly bank reconciliation for [X] accounts",
  ],
};

export const SAMPLE_PROJECT_LINES: Record<string, string[]> = {
  basic: [
    "Completed [course name] at [institute], covering [topics]",
    "Practised [skill] for [X] hours during the course",
    "Scored [X]% in the final practical / test",
  ],
  tech: [
    "Built [project name], a [type of app] using [tech stack]",
    "Implemented [login / payments / search] using [technology]",
    "Deployed on [AWS / Vercel / Render] and tested with [X]+ users",
  ],
  qa: [
    "Created a test plan and [X]+ test cases for [app name]",
    "Automated login and checkout flows of [site] using [Selenium + Java]",
    "Tested [X] APIs of [project] using Postman collections",
  ],
  data: [
    "Analyzed the [dataset name] dataset ([X] rows) to find [insight]",
    "Trained a [algorithm] model with [X]% accuracy on test data",
    "Built an interactive dashboard in [tool] showing [KPIs]",
  ],
  design: [
    "Designed [app / brand] end to end: research, wireframes, final UI",
    "Created [X] screens / creatives in [tool]. Portfolio: [link]",
    "Redesigned [existing app / site] to fix [problem]",
  ],
  mkt: [
    "Ran a [social media / SEO] campaign for [college event / brand] reaching [X]+ people",
    "Created a content calendar and [X] posts for [page]",
  ],
  biz: [
    "Studied [business problem] at [company / college] and proposed [solution]",
    "Mapped the [process] and found [X] areas to improve",
  ],
  people: [
    "Organised [event / workshop] for [X]+ participants",
    "Ran a survey of [X] people on [topic] and presented the findings",
  ],
  sales: [
    "Did a market survey of [X] shops / customers in [city] on [product]",
    "Sold [X] units of [product] during [college fest / internship]",
  ],
  fin: [
    "Did a financial analysis of [company] using its annual report",
    "Drafted [X] sample contracts / notices during moot court or internship",
  ],
};

export function getSampleLinesForField(
  fieldId: string | null,
  kind: "exp" | "proj"
): string[] {
  const group = (fieldId && CONTENT_GROUPS[fieldId]) || "tech";
  const table = kind === "exp" ? SAMPLE_EXPERIENCE_LINES : SAMPLE_PROJECT_LINES;
  return table[group] || table.tech;
}

export const STEP_DEFS = {
  basicFresher: [
    { id: "personal", label: "Personal Details" },
    { id: "education", label: "Education" },
    { id: "work", label: "Work & Training" },
    { id: "skills", label: "Skills & Extras" },
  ],
  fresher: [
    { id: "personal", label: "Personal Details" },
    { id: "education", label: "Education" },
    { id: "projects", label: "Projects & Internships" },
    { id: "skills", label: "Skills & Extras" },
  ],
  experienced: [
    { id: "personal", label: "Personal Details" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills & Extras" },
  ],
} as const;

export function getStepsForState(fieldId: string | null, level: ExperienceLevel | null) {
  const isBasic = Boolean(RESUME_FIELDS.find((f) => f.id === fieldId)?.basic);
  if (isBasic && level === "fresher") return STEP_DEFS.basicFresher;
  if (level === "experienced") return STEP_DEFS.experienced;
  return STEP_DEFS.fresher;
}

export function createId(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function blankResume(): ResumeState {
  return {
    field: null,
    level: null,
    step: 0,
    template: "modern",
    accent: ACCENTS[0],
    photo: "",
    showPhoto: true,
    personal: {
      name: "",
      title: "",
      email: "",
      phone: "",
      city: "",
      linkedin: "",
      portfolio: "",
      summary: "",
    },
    education: [],
    projects: [],
    internships: [],
    experience: [],
    certs: [],
    skills: [],
    languages: "",
    achievements: "",
    hobbies: "",
    jd: "",
  };
}

export function getFieldById(id: string | null): ResumeField | undefined {
  if (!id) return undefined;
  return RESUME_FIELDS.find((f) => f.id === id);
}

export function getAllKeywords(): string[] {
  const set = new Set<string>();
  Object.values(SKILL_SUGGESTIONS).forEach((list) => {
    list.forEach((k) => set.add(k));
  });
  return Array.from(set);
}

export function keywordRegex(kw: string): RegExp {
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const start = /^[a-z0-9]/i.test(kw) ? "(?<![a-z0-9])" : "";
  const end = /[a-z0-9]$/i.test(kw) ? "(?![a-z0-9])" : "";
  return new RegExp(`${start}${escaped}${end}`, "i");
}

export function calculateResumeScore(state: ResumeState): {
  score: number;
  tips: { text: string; good: boolean }[];
} {
  const P = state.personal;
  let score = 0;
  const tips: { text: string; good: boolean }[] = [];

  if (P.name.trim()) score += 8;
  else tips.push({ text: "Add your full name", good: false });

  if (P.email.trim()) score += 7;
  else tips.push({ text: "Add an email address", good: false });

  if (P.phone.trim()) score += 7;
  else tips.push({ text: "Add a mobile number", good: false });

  if (P.city.trim()) score += 4;
  if (P.linkedin.trim() || P.portfolio.trim()) score += 4;
  else tips.push({ text: "Add a LinkedIn or portfolio link", good: false });

  if (P.summary.trim().length >= 60) {
    score += 12;
    tips.push({ text: "Strong summary length", good: true });
  } else {
    tips.push({ text: "Write a 2–3 line summary or objective", good: false });
  }

  if (state.education.some((e) => e.degree.trim())) score += 12;
  else tips.push({ text: "Add your latest education", good: false });

  const hasWork =
    state.level === "experienced"
      ? state.experience.some((x) => x.role.trim() || x.company.trim())
      : state.projects.some((p) => p.title.trim()) ||
        state.internships.some((x) => x.role.trim() || x.company.trim());

  if (hasWork) {
    score += 20;
    tips.push({ text: "Experience or projects added", good: true });
  } else {
    tips.push({
      text:
        state.level === "experienced"
          ? "Add at least one work experience"
          : "Add a project or internship",
      good: false,
    });
  }

  if (state.skills.length >= 6) {
    score += 14;
    tips.push({ text: `${state.skills.length} skills listed`, good: true });
  } else if (state.skills.length >= 3) {
    score += 8;
    tips.push({ text: "Add 3+ more relevant skills", good: false });
  } else {
    tips.push({ text: "Add at least 6 skills for ATS matching", good: false });
  }

  const allDesc = [
    ...state.experience.map((x) => x.desc),
    ...state.projects.map((p) => p.desc),
    ...state.internships.map((x) => x.desc),
  ].join("\n");

  if (/\d+\s*%|\d+\+|₹/.test(allDesc)) {
    score += 8;
    tips.push({ text: "Includes measurable numbers", good: true });
  } else {
    tips.push({ text: "Add numbers to your points (e.g., 20%, 50+)", good: false });
  }

  if (state.certs.length > 0 || state.achievements.trim()) score += 4;

  return { score: Math.min(100, score), tips: tips.slice(0, 4) };
}

export function makeAvatarDataUri(
  seed: number,
  _accent: string,
  personName?: string
): string {
  return avatarSVGExact(personName || "Aarav Sharma", seed);
}

export function buildFieldSamples(
  fieldId: string,
  level: ExperienceLevel
): SampleResumePreset[] {
  return buildFieldSamplesExact(
    fieldId,
    level,
    RESUME_FIELDS,
    SKILL_SUGGESTIONS,
    ACCENTS
  );
}

export const MARQUEE_SAMPLES: SampleResumePreset[] = [
  {
    id: "marquee_datasci",
    fieldId: "datasci",
    level: "experienced",
    label: "Classic ATS",
    role: "Data Science & Analytics",
    template: "classic",
    accent: "#111111",
    score: 100,
    avatarSeed: 0,
    resume: {
      field: "datasci",
      level: "experienced",
      step: 0,
      template: "classic",
      accent: "#111111",
      photo: "",
      showPhoto: false,
      personal: {
        name: "Rahul Mehta",
        title: "Senior Data Analyst",
        email: "rahul.mehta@email.com",
        phone: "+91 90000 00002",
        city: "Gurugram, Haryana",
        linkedin: "linkedin.com/in/rahulmehta",
        portfolio: "github.com/rahulmehta-data",
        summary:
          "Data Analyst with 5+ years of experience turning retail, sales and operations data into weekly business decisions. Expert in SQL, Python and Power BI. Built reporting systems used by 40+ managers and delivered insights that improved margin by 6%.",
      },
      experience: [
        {
          id: "m_ds_e1",
          role: "Senior Data Analyst",
          company: "Sample Retail Co.",
          city: "Gurugram",
          start: "Apr 2023",
          end: "",
          current: true,
          desc: "Built 12 Power BI dashboards used by 40+ regional managers for weekly sales reviews\nAutomated the monthly sales report in Python, cutting turnaround from 3 days to 4 hours\nIdentified pricing gaps across 1,800 SKUs that improved gross margin by 6%\nMentored 3 junior analysts on SQL best practices and dashboard design",
        },
        {
          id: "m_ds_e2",
          role: "Data Analyst",
          company: "Sample Analytics LLP",
          city: "Noida",
          start: "Jun 2021",
          end: "Mar 2023",
          current: false,
          desc: "Cleaned and analyzed 2M+ rows of customer data using SQL and Pandas\nBuilt a churn prediction model with 81% accuracy, helping retention team cut churn by 9%\nDesigned A/B test framework for 15+ marketing campaigns",
        },
        {
          id: "m_ds_e3",
          role: "Junior Analyst",
          company: "Sample Consulting",
          city: "Delhi",
          start: "Jul 2020",
          end: "May 2021",
          current: false,
          desc: "Prepared weekly MIS reports for 6 clients in Excel and SQL\nReduced manual data entry by 60% with Excel macros",
        },
      ],
      education: [
        {
          id: "m_ds_ed1",
          degree: "B.Sc. (Hons) Statistics",
          school: "Sample University, Delhi",
          score: "78%",
          start: "Jul 2017",
          end: "May 2020",
        },
      ],
      projects: [
        {
          id: "m_ds_p1",
          title: "Store Demand Forecasting",
          tech: "Python, Prophet, SQL",
          link: "github.com/rahulmehta-data/forecast",
          desc: "Forecast weekly demand for 120 stores with 8% average error\nHelped cut stock-outs by 18% in the pilot region",
        },
      ],
      internships: [],
      certs: [
        { id: "m_ds_c1", name: "Data Analytics Professional Certificate", org: "Sample Learning", year: "2022" },
        { id: "m_ds_c2", name: "Power BI Data Analyst Associate", org: "Sample Cloud", year: "2023" },
      ],
      skills: ["SQL", "Python", "Pandas", "Power BI", "Tableau", "Advanced Excel", "Statistics", "A/B Testing", "Machine Learning", "Data Visualization", "Stakeholder Management"],
      achievements: "Analytics Excellence Award, Sample Retail Co. (2024)",
      languages: "English, Hindi",
      hobbies: "",
      jd: "",
    },
  },
  {
    id: "marquee_uiux",
    fieldId: "uiux",
    level: "experienced",
    label: "Two-column",
    role: "UI/UX Design",
    template: "sidebar",
    accent: "#0F766E",
    score: 100,
    avatarSeed: 1,
    resume: {
      field: "uiux",
      level: "experienced",
      step: 0,
      template: "sidebar",
      accent: "#0F766E",
      photo: "",
      showPhoto: false,
      personal: {
        name: "Sneha Kapoor",
        title: "Senior UI/UX Designer",
        email: "sneha.kapoor@email.com",
        phone: "+91 90000 00003",
        city: "Bengaluru, Karnataka",
        linkedin: "linkedin.com/in/snehakapoor",
        portfolio: "behance.net/snehakapoor",
        summary:
          "Product designer with 4+ years designing mobile and web apps for fintech and e-commerce. I focus on simple flows, scalable design systems and decisions backed by usability testing. Shipped redesigns that raised conversion by up to 22%.",
      },
      experience: [
        {
          id: "m_ux_e1",
          role: "Senior UI/UX Designer",
          company: "Sample Fintech",
          city: "Bengaluru",
          start: "Jan 2023",
          end: "",
          current: true,
          desc: "Redesigned the onboarding flow, raising sign-up completion from 54% to 76%\nBuilt a Figma design system with 60+ components used by 4 squads\nRan monthly usability tests with 25 users and fixed the top 10 pain points\nWorked with PMs and engineers to ship 18 features on time",
        },
        {
          id: "m_ux_e2",
          role: "UI/UX Designer",
          company: "Sample Commerce",
          city: "Bengaluru",
          start: "Jul 2021",
          end: "Dec 2022",
          current: false,
          desc: "Designed checkout revamp that cut cart drop-off by 14%\nCreated 120+ high-fidelity screens for Android, iOS and web\nPartnered with researchers on 6 A/B tests, lifting add-to-cart rate by 9%",
        },
        {
          id: "m_ux_e3",
          role: "Junior Designer",
          company: "Sample Studio",
          city: "Pune",
          start: "Aug 2020",
          end: "Jun 2021",
          current: false,
          desc: "Designed 40+ screens for 5 client apps and 3 brand identities\nBuilt interactive Figma prototypes for client sign-off and developer hand-off\nReduced design QA rework by 20% with annotated component specs",
        },
      ],
      education: [
        {
          id: "m_ux_ed1",
          degree: "B.Des. in Interaction Design",
          school: "Sample School of Design, Pune",
          score: "8.6 CGPA",
          start: "Jul 2016",
          end: "May 2020",
        },
        {
          id: "m_ux_ed2",
          degree: "Class XII (CBSE)",
          school: "Sample Senior Secondary School, Pune",
          score: "89%",
          start: "",
          end: "May 2016",
        },
      ],
      projects: [
        {
          id: "m_ux_p1",
          title: "Health Tracker App (Case Study)",
          tech: "Figma, Maze",
          link: "behance.net/snehakapoor/health",
          desc: "Interviewed 12 users and mapped 3 personas\nPrototype tested with 20 users: task success rose from 61% to 90%\nPublished full UX case study featured by a design community (4.2k views)",
        },
        {
          id: "m_ux_p2",
          title: "Design System Audit",
          tech: "Figma Tokens",
          link: "",
          desc: "Merged 140 duplicate styles into 38 tokens, saving 6 hours per sprint\nDocumented usage guidelines, states and accessibility contrast rules for devs",
        },
        {
          id: "m_ux_p3",
          title: "UPI Split-Bill Experience",
          tech: "Figma, Adobe XD",
          link: "behance.net/snehakapoor/splitbill",
          desc: "Streamlined group bill splitting from 6 taps to 3 taps\nValidated flow with 15 college users; 93% completed first task unassisted",
        },
      ],
      internships: [
        {
          id: "m_ux_i1",
          role: "Product Design Intern",
          company: "Sample Labs, Pune",
          start: "Jan 2020",
          end: "Jun 2020",
          desc: "Redesigned mobile dashboard navigation and improved weekly retention by 11%\nConducted heuristic evaluations across 3 live consumer apps",
        },
      ],
      certs: [
        { id: "m_ux_c1", name: "UX Design Professional", org: "Sample Academy", year: "2021" },
        { id: "m_ux_c2", name: "Accessibility for Designers", org: "Sample Institute", year: "2023" },
        { id: "m_ux_c3", name: "Design Systems Mastery", org: "Sample Learning", year: "2024" },
      ],
      skills: ["Figma", "Prototyping", "User Research", "Design Systems", "Wireframing", "Usability Testing", "Interaction Design", "Adobe XD", "HTML/CSS", "Accessibility", "Maze", "Information Architecture"],
      achievements: "Best Product Design, Sample Design Awards 2024\nMentor at Sample Design Community (30+ mentees)\nSpeaker on Design Tokens at Bengaluru Design Meetup 2024\nFinalist, National UI/UX Design Challenge 2022",
      languages: "English, Hindi, Kannada",
      hobbies: "Sketching, Travel photography, Typography",
      jd: "",
    },
  },
  {
    id: "marquee_qa",
    fieldId: "qa",
    level: "fresher",
    label: "Classic ATS",
    role: "QA & Testing",
    template: "classic",
    accent: "#111111",
    score: 100,
    avatarSeed: 2,
    resume: {
      field: "qa",
      level: "fresher",
      step: 0,
      template: "classic",
      accent: "#111111",
      photo: "",
      showPhoto: false,
      personal: {
        name: "Arjun Singh",
        title: "QA Engineer",
        email: "arjun.singh@email.com",
        phone: "+91 90000 00004",
        city: "Lucknow, Uttar Pradesh",
        linkedin: "linkedin.com/in/arjunsingh",
        portfolio: "github.com/arjunsingh-qa",
        summary:
          "MCA graduate trained in manual and automation testing with Selenium, Java and Postman. Wrote 250+ test cases across 3 projects and logged 60+ bugs during a QA internship. Looking for a QA Engineer role to help teams ship stable releases.",
      },
      experience: [],
      education: [
        { id: "m_qa_ed1", degree: "Master of Computer Applications (MCA)", school: "Sample College of Management, Lucknow", score: "8.1 CGPA", start: "Aug 2024", end: "Jun 2026" },
        { id: "m_qa_ed2", degree: "Bachelor of Computer Applications (BCA)", school: "Sample Degree College, Lucknow", score: "74%", start: "Jul 2021", end: "May 2024" },
        { id: "m_qa_ed3", degree: "Class XII", school: "Sample Inter College, Lucknow", score: "82%", start: "", end: "May 2021" },
      ],
      projects: [
        {
          id: "m_qa_p1",
          title: "E-commerce Automation Suite",
          tech: "Selenium, Java, TestNG, Maven",
          link: "github.com/arjunsingh-qa/shop-tests",
          desc: "Automated login, search, cart and checkout flows with 85 test scripts\nUsed Page Object Model and data-driven tests from Excel\nFound and logged 35 bugs in JIRA with clear steps to reproduce",
        },
        {
          id: "m_qa_p2",
          title: "API Testing of Booking App",
          tech: "Postman, Newman",
          link: "",
          desc: "Tested 18 REST APIs with 120 positive and negative cases\nBuilt Newman reports for daily runs in CI",
        },
      ],
      internships: [
        {
          id: "m_qa_i1",
          role: "QA Intern",
          company: "Sample Software Labs, Lucknow",
          start: "Jan 2026",
          end: "Apr 2026",
          desc: "Executed 120+ regression test cases every release for 4 releases\nLogged 60+ bugs, 12 of them marked critical by the dev team\nHelped cut release testing time by 20% by reusing test data",
        },
      ],
      certs: [
        { id: "m_qa_c1", name: "Software Testing Foundation", org: "Sample Testing Board", year: "2025" },
        { id: "m_qa_c2", name: "Selenium with Java", org: "Sample Online Academy", year: "2025" },
      ],
      skills: ["Manual Testing", "Selenium WebDriver", "Java", "TestNG", "Postman", "API Testing", "JIRA", "SQL", "Test Case Design", "Regression Testing", "Agile / Scrum"],
      achievements: "Runner-up, college bug-bash competition 2025",
      languages: "English, Hindi",
      hobbies: "Cricket",
      jd: "",
    },
  },
  {
    id: "marquee_digital",
    fieldId: "digital",
    level: "experienced",
    label: "Modern",
    role: "Digital Marketing",
    template: "modern",
    accent: "#C2410C",
    score: 100,
    avatarSeed: 3,
    resume: {
      field: "digital",
      level: "experienced",
      step: 0,
      template: "modern",
      accent: "#C2410C",
      photo: "",
      showPhoto: false,
      personal: {
        name: "Neha Joshi",
        title: "Digital Marketing Executive",
        email: "neha.joshi@email.com",
        phone: "+91 90000 00005",
        city: "New Delhi",
        linkedin: "linkedin.com/in/nehajoshi",
        portfolio: "nehajoshi.in",
        summary:
          "Digital marketer with 3+ years running SEO, paid ads and social media for D2C brands. Managed monthly budgets up to ₹3 lakh at 3.2x ROAS and grew organic traffic by 45%. Comfortable owning campaigns end to end, from planning to reporting.",
      },
      experience: [
        {
          id: "m_dm_e1",
          role: "Digital Marketing Executive",
          company: "Sample D2C Brand",
          city: "New Delhi",
          start: "Feb 2024",
          end: "",
          current: true,
          desc: "Managed ₹3 lakh monthly ad budget on Meta and Google Ads at 3.2x ROAS\nGrew Instagram from 8k to 31k followers in 10 months with a reels-first plan\nIncreased organic traffic by 45% through on-page SEO for 60 product pages\nBuilt email flows that added ₹4.5 lakh in monthly repeat revenue",
        },
        {
          id: "m_dm_e2",
          role: "Marketing Associate",
          company: "Sample Agency",
          city: "Noida",
          start: "Mar 2023",
          end: "Jan 2024",
          current: false,
          desc: "Ran paid campaigns for 6 clients across education and retail\nWrote 20+ SEO blogs that reached page 1 for 14 keywords",
        },
        {
          id: "m_dm_e3",
          role: "Marketing Intern",
          company: "Sample Startup",
          city: "Noida",
          start: "Sep 2022",
          end: "Feb 2023",
          current: false,
          desc: "Created 100+ social posts and 3 monthly content calendars",
        },
      ],
      education: [
        { id: "m_dm_ed1", degree: "BBA (Marketing)", school: "Sample University, Delhi", score: "7.9 CGPA", start: "Jul 2019", end: "May 2022" },
      ],
      projects: [
        {
          id: "m_dm_p1",
          title: "Local SEO Playbook",
          tech: "Google Business Profile, Ahrefs",
          link: "",
          desc: "Ranked 4 store pages in the local top 3 within 90 days",
        },
      ],
      internships: [],
      certs: [
        { id: "m_dm_c1", name: "Google Ads Search Certification", org: "Google", year: "2024" },
        { id: "m_dm_c2", name: "Google Analytics Certification", org: "Google", year: "2023" },
      ],
      skills: ["SEO", "Google Ads", "Meta Ads", "Google Analytics 4", "Content Marketing", "Email Marketing", "Social Media Strategy", "Canva", "WordPress", "Performance Marketing"],
      achievements: "Employee of the Quarter, Sample D2C Brand (Q2 2025)\nLed a festive campaign that hit 140% of sales target",
      languages: "English, Hindi",
      hobbies: "Food blogging",
      jd: "",
    },
  },
  {
    id: "marquee_swdev",
    fieldId: "swdev",
    level: "fresher",
    label: "Modern",
    role: "Software Development",
    template: "modern",
    accent: "#2563EB",
    score: 100,
    avatarSeed: 4,
    resume: {
      field: "swdev",
      level: "fresher",
      step: 0,
      template: "modern",
      accent: "#2563EB",
      photo: "",
      showPhoto: false,
      personal: {
        name: "Priya Nair",
        title: "Software Developer",
        email: "priya.nair@email.com",
        phone: "+91 90000 00001",
        city: "Noida, Uttar Pradesh",
        linkedin: "linkedin.com/in/priyanair",
        portfolio: "github.com/priyanair",
        summary:
          "B.Tech Computer Science graduate with hands-on experience in Java, React, Node.js and SQL. Built 3 full-stack projects used by 300+ students and completed a 6-month software internship. Looking for an entry-level Software Developer role to build reliable, user-focused products.",
      },
      experience: [],
      education: [
        { id: "m_sw_ed1", degree: "B.Tech in Computer Science & Engineering", school: "Sample Institute of Technology, Noida", score: "8.4 CGPA", start: "Aug 2022", end: "Jun 2026" },
        { id: "m_sw_ed2", degree: "Class XII (PCM)", school: "Sample Public School, Noida", score: "91.2%", start: "Apr 2021", end: "May 2022" },
      ],
      projects: [
        {
          id: "m_sw_p1",
          title: "Campus Job Portal",
          tech: "React, Node.js, Express, MongoDB",
          link: "github.com/priyanair/campus-jobs",
          desc: "Built a full-stack job portal with student login, job search, filters and one-click apply\nAdded JWT authentication and role-based access for students, recruiters and admins\nUsed by 300+ students during the 2025 placement season with 1,200+ applications",
        },
        {
          id: "m_sw_p2",
          title: "Expense Tracker API",
          tech: "Java, Spring Boot, MySQL",
          link: "github.com/priyanair/expense-api",
          desc: "Designed 14 REST APIs across 4 modules with input validation and error handling\nCut monthly report load time by 40% using query indexing and pagination",
        },
      ],
      internships: [
        {
          id: "m_sw_i1",
          role: "Software Development Intern",
          company: "Sample Tech Pvt Ltd, Noida",
          start: "Dec 2025",
          end: "May 2026",
          desc: "Fixed 30+ UI bugs in the customer dashboard used by 5,000+ clients\nRaised unit test coverage of the billing module from 52% to 78%",
        },
      ],
      certs: [
        { id: "m_sw_c1", name: "Java Programming Masterclass", org: "Sample Online Academy", year: "2025" },
        { id: "m_sw_c2", name: "Responsive Web Design", org: "Sample Code Camp", year: "2024" },
      ],
      skills: ["Java", "JavaScript", "TypeScript", "React", "Node.js", "Express", "Spring Boot", "MySQL", "MongoDB", "Git & GitHub"],
      achievements: "Finalist (Top 10 of 240 teams), Sample National Hackathon 2025\nTechnical lead, college coding club (120 members)",
      languages: "English, Hindi",
      hobbies: "Chess, Tech blogging",
      jd: "",
    },
  },
];
