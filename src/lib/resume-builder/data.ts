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

const FEMALE_NAMES = new Set([
  "Ananya Gupta",
  "Sneha Yadav",
  "Pooja Mishra",
  "Neha Tiwari",
  "Riya Saxena",
  "Kavya Reddy",
  "Priyanka Rawat",
  "Shruti Agarwal",
  "Isha Kapoor",
  "Megha Bansal",
  "Tanya Bhatt",
  "Simran Kaur",
  "Nidhi Jain",
  "Aditi Nair",
  "Komal Shukla",
  "Ayesha Khan",
  "Priya Nair",
  "Sneha Kapoor",
]);

function seededRng(seed: number): () => number {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

export function makeAvatarDataUri(
  seed: number,
  _accent: string,
  personName?: string
): string {
  const r = seededRng(seed);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(r() * arr.length)];
  const isFemale = personName ? FEMALE_NAMES.has(personName) : r() < 0.5;
  const skin = pick(["#F3CFAE", "#E6B48C", "#D19A6E", "#B97E55", "#94613F"]);
  const sh = skin;
  const hair = pick(["#1B1716", "#241C19", "#2E221C", "#3B2A20"]);
  const bg = pick(["#E7ECF3", "#EEE8E0", "#E5EFE9", "#EFE7EE", "#ECEBF6", "#F1EDE4"]);
  const top = pick(
    isFemale
      ? ["#7A3E5B", "#2F5D62", "#5B4B8A", "#B05A3C", "#24476B", "#8C6D3F"]
      : ["#1F3A5F", "#3B4A5A", "#2F5D50", "#4A4E69", "#5A3E36", "#EDEFF2"]
  );
  const light = top === "#EDEFF2";
  const glasses = r() < 0.25;
  const beard = !isFemale && r() < 0.3;
  const style = Math.floor(r() * 3);

  let back = "";
  let front = "";
  if (isFemale) {
    if (style === 0) {
      back = `<path d="M31 46C29 25 42 19 51 19C63 19 71 27 69 46L71 74C63 79 37 79 29 74Z" fill="${hair}"/>`;
      front = `<path d="M34 42C35 29 44 25 51 25C60 25 66 31 66 41C60 33 47 31 34 42Z" fill="${hair}"/>`;
    } else if (style === 1) {
      back = `<circle cx="50" cy="20" r="7" fill="${hair}"/><path d="M32 46C30 27 43 22 51 22C61 22 70 28 68 46L69 68C63 72 59 70 58 62H42C41 70 37 72 31 68Z" fill="${hair}"/>`;
      front = `<path d="M35 40C38 29 46 27 51 27C58 27 64 31 65 39C59 33 46 32 35 40Z" fill="${hair}"/>`;
    } else {
      back = `<path d="M32 46C30 26 42 20 51 20C62 20 70 27 68 46L70 66C69 72 66 76 62 76L60 60H40L38 76C34 76 31 72 30 66Z" fill="${hair}"/>`;
      front = `<path d="M34 41C36 28 46 25 52 25C60 26 65 31 66 42C62 35 55 30 48 31C42 32 37 36 34 41Z" fill="${hair}"/>`;
    }
  } else {
    front =
      style === 0
        ? `<path d="M35 42C33 26 43 21 51 22C62 22 68 29 66 42C64 34 59 30 51 30C43 30 38 34 35 42Z" fill="${hair}"/>`
        : style === 1
          ? `<path d="M35 41C34 27 42 21 52 22C61 23 67 28 66 40C63 33 57 29 49 30C46 28 40 31 35 41Z" fill="${hair}"/>`
          : `<path d="M35 39C35 28 43 24 51 24C60 24 66 29 65 39C61 33 56 31 50 31C44 31 39 33 35 39Z" fill="${hair}"/>`;
  }

  const collar = isFemale
    ? `<path d="M43 71C45 77 55 77 57 71" fill="none" stroke="${sh}" stroke-width="4"/>`
    : `<path d="M42 70L50 81L58 70" fill="${light ? "#C9CED6" : "#F4F5F7"}"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="13 9 74 74"><rect width="100" height="100" fill="${bg}"/>${back}
<path d="M12 100C14 80 30 70 50 70C70 70 86 80 88 100Z" fill="${top}"/>${collar}
<rect x="44" y="56" width="12" height="15" rx="5" fill="${sh}"/><path d="M44 63C47 66 53 66 56 63" fill="#000" opacity=".08"/>
<ellipse cx="35" cy="46" rx="3" ry="4.2" fill="${skin}"/><ellipse cx="65" cy="46" rx="3" ry="4.2" fill="${skin}"/>
<ellipse cx="50" cy="44" rx="15" ry="18" fill="${skin}"/>${beard ? `<path d="M36 47C37 60 44 63 50 63C56 63 63 60 64 47C61 55 56 57 50 57C44 57 39 55 36 47Z" fill="${hair}" opacity=".85"/>` : ""}${front}
<path d="M41 40Q44 38.5 47 40M53 40Q56 38.5 59 40" stroke="${hair}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<circle cx="44" cy="45" r="1.5" fill="#2a2120"/><circle cx="56" cy="45" r="1.5" fill="#2a2120"/>
<path d="M49.5 47.5L48.5 51.5H51" stroke="#000" stroke-opacity=".18" stroke-width="1" fill="none"/>
<path d="M45.5 54.5Q50 57.5 54.5 54.5" stroke="#8a4b3c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${glasses ? `<g fill="none" stroke="#2b2b2b" stroke-width="1.2"><rect x="39" y="41.5" width="9.5" height="7" rx="3"/><rect x="51.5" y="41.5" width="9.5" height="7" rx="3"/><path d="M48.5 44.5H51.5"/></g>` : ""}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const SAMPLE_NAMES = [
  "Kavya Reddy",
  "Manish Chauhan",
  "Priyanka Rawat",
  "Deepak Joshi",
  "Shruti Agarwal",
  "Harsh Vardhan",
  "Isha Kapoor",
  "Nikhil Srivastava",
  "Megha Bansal",
  "Arjun Mehra",
  "Tanya Bhatt",
  "Rahul Khanna",
  "Simran Kaur",
  "Abhishek Rai",
  "Nidhi Jain",
  "Gaurav Tripathi",
  "Aditi Nair",
  "Varun Sethi",
  "Komal Shukla",
  "Ayesha Khan",
];

const SAMPLE_ROLES_BY_FIELD: Record<string, string[]> = {
  qa: ["Software Tester", "QA Analyst", "Junior QA Engineer", "Manual Tester", "Test Engineer Trainee", "QA Associate", "QA Engineer"],
  swdev: ["Software Developer", "Junior Software Developer", "Software Developer Trainee", "Associate Software Developer", "Full Stack Developer"],
  datasci: ["Data Analyst", "Junior Data Analyst", "Business Intelligence Trainee", "MIS Analyst"],
  uiux: ["UI/UX Designer", "Product Design Trainee", "Junior UX Designer", "Interaction Designer"],
  sales: ["Business Development Executive", "Inside Sales Associate", "Sales Executive", "Client Acquisition Trainee"],
  hr: ["HR Executive", "Talent Acquisition Associate", "HR Operations Trainee", "Recruiter"],
  digital: ["Digital Marketing Executive", "SEO Specialist", "Performance Marketing Trainee", "Social Media Executive"],
  finance: ["Accountant", "Accounts Executive", "GST & Tally Associate", "Finance Trainee"],
};

interface RichFieldBank {
  deg: string[];
  proj: [string, string, string][];
  job: string[];
  intern: [string, string];
  cert: [string, string][];
  ach: string[];
}

const RICH_BANKS: Record<string, RichFieldBank> = {
  swdev: {
    deg: ["B.Tech in Computer Science", "BCA", "MCA", "B.Sc. in Computer Science"],
    proj: [
      ["Campus Job Portal", "React, Node.js, MongoDB", "Built a full-stack job portal with login, filters and one-click apply\nAdded JWT authentication and role-based access\nUsed by 300+ students during placement season"],
      ["Expense Tracker API", "Java, Spring Boot, MySQL", "Designed 12 REST APIs with validation and error handling\nCut report load time by 40% using indexes and pagination"],
      ["Food Ordering App", "React Native, Firebase", "Built cart, payment and order tracking screens\nTested with 60 users and fixed 25 bugs before the demo"],
      ["Library Management System", "Python, Django, PostgreSQL", "Automated book issue and fine calculation for 3,000 books\nAdded role-based access for staff and students"],
    ],
    job: [
      "Built and shipped a payment module used by 50,000+ users\nReduced API response time by 35% with caching\nMentored 2 junior developers",
      "Developed 20+ React screens for the customer dashboard\nRaised test coverage from 45% to 80%\nFixed 120+ production bugs",
    ],
    intern: ["Software Development Intern", "Fixed 30+ UI bugs in a client dashboard\nWrote unit tests for the billing module"],
    cert: [
      ["Java Programming", "Sample Online Academy"],
      ["AWS Cloud Practitioner", "Amazon Web Services"],
      ["Responsive Web Design", "Sample Code Camp"],
    ],
    ach: [
      "Finalist (Top 10 of 200 teams), Sample National Hackathon",
      "Solved 350+ problems on coding platforms",
      "Technical lead, college coding club",
    ],
  },
  qa: {
    deg: ["B.Tech in Computer Science", "BCA", "MCA", "B.Sc. in Computer Science"],
    proj: [
      ["E-commerce Automation Suite", "Selenium, Java, TestNG", "Automated login, cart and checkout with 85 test scripts\nUsed Page Object Model and data-driven tests\nLogged 35 bugs in JIRA with clear steps to reproduce"],
      ["API Testing of a Booking App", "Postman, Newman", "Tested 18 REST APIs with 120 positive and negative cases\nSet up daily Newman runs with HTML reports\nTracked every bug in JIRA with priority"],
      ["Mobile App Test Plan", "JIRA, Appium", "Wrote a test plan and 90 test cases for 6 modules\nAutomated 20 smoke tests on Android with Appium\nWrote a short test strategy document"],
      ["Login Service Load Test", "JMeter", "Ran load tests up to 500 users\nFound a slow query that cut response time by 40% once fixed\nRe-tested all fixed bugs before sign-off"],
    ],
    job: [
      "Wrote and ran 600+ test cases across 4 releases\nAutomated 150 regression tests, cutting test time by 60%\nFound 90+ bugs before production",
      "Built an API test suite in Postman for 40 endpoints\nAdded tests to the CI pipeline so every build is checked",
    ],
    intern: ["QA Intern", "Executed 120+ regression test cases every release\nLogged 60+ bugs, 12 marked critical"],
    cert: [
      ["Software Testing Foundation", "Sample Testing Board"],
      ["Selenium with Java", "Sample Online Academy"],
      ["API Testing with Postman", "Sample Learning"],
      ["Cypress Test Automation", "Sample Tech Academy"],
    ],
    ach: [
      "Runner-up, college bug-bash competition",
      "Trained 40 juniors on manual testing basics",
      "Volunteer, college tech fest QA team",
    ],
  },
  datasci: {
    deg: ["B.Sc. in Statistics", "B.Tech in Computer Science", "BCA", "B.Com (Hons)"],
    proj: [
      ["Sales Dashboard", "Power BI, SQL", "Built a dashboard for 2 years of sales data (1.2 lakh rows)\nShowed top 10 products and monthly trends for managers"],
      ["Customer Churn Analysis", "Python, Pandas, Scikit-learn", "Cleaned and analysed 10,000 customer records\nBuilt a churn model with 82% accuracy"],
      ["Delivery Time Prediction", "Python, Scikit-learn", "Trained a regression model with 8% average error\nFound 3 factors that cause most late deliveries"],
      ["IPL Data Analysis", "Python, Matplotlib", "Analysed 1,000+ matches to compare team strategies\nPublished charts and findings on GitHub"],
    ],
    job: [
      "Built 12 Power BI dashboards used by 40+ managers every week\nAutomated the monthly sales report, from 3 days to 4 hours\nFound pricing gaps that improved margin by 6%",
      "Cleaned and analysed 2M+ rows of customer data in SQL and Python\nBuilt a churn model with 81% accuracy, helping cut churn by 9%",
    ],
    intern: ["Data Analyst Intern", "Built 3 Excel and Power BI reports for the sales team\nCleaned 50,000 rows of lead data"],
    cert: [
      ["Data Analytics Certificate", "Sample Learning"],
      ["Power BI Data Analyst", "Sample Cloud"],
      ["SQL for Data Analysis", "Sample Online Academy"],
    ],
    ach: [
      "Winner, college data analytics challenge",
      "Published 3 analysis notebooks on GitHub",
      "Member, college statistics society",
    ],
  },
  sales: {
    deg: ["BBA", "B.Com", "MBA (Marketing)", "B.A."],
    proj: [
      ["Market Survey of 120 Shops", "Excel, Google Forms", "Surveyed 120 shops in 3 markets about a new product\nPresented 5 findings that shaped the launch offer"],
      ["College Fest Sponsorship Drive", "Cold calling, Email", "Pitched to 60 local businesses for sponsorship\nClosed Rs. 1.5 lakh in sponsorship from 14 brands"],
      ["Product Demo Campaign", "CRM, WhatsApp Business", "Ran 40 product demos for small businesses\nConverted 9 demos into paid trials"],
    ],
    job: [
      "Achieved 115% of the yearly sales target\nClosed deals worth Rs. 48 lakh with 22 new clients\nManaged a pipeline of 80+ leads in CRM",
      "Generated 60+ qualified leads a month through calls and LinkedIn\nRaised meeting-to-deal conversion from 18% to 26%",
    ],
    intern: ["Sales Intern", "Called 40+ prospects a day for a SaaS product\nBooked 18 demos in 2 months"],
    cert: [
      ["Digital Sales Certificate", "Sample Learning"],
      ["CRM Basics", "Sample Online Academy"],
      ["Negotiation Skills", "Sample Institute"],
    ],
    ach: [
      "Top performer of the quarter (sales team of 12)",
      "Led college marketing club events",
      "Won inter-college business plan contest",
    ],
  },
  hr: {
    deg: ["MBA (HR)", "BBA", "B.Com", "PGDM (HR)"],
    proj: [
      ["Employee Engagement Survey", "Google Forms, Excel", "Surveyed 150 employees on workplace satisfaction\nSuggested 4 changes the company adopted"],
      ["Campus Hiring Drive Support", "Naukri, Excel", "Screened 300 resumes for 3 fresher roles\nScheduled 80 interviews across 2 days"],
      ["Onboarding Checklist Project", "Google Sheets", "Made a 30-step onboarding checklist\nCut new joiner paperwork time by 40%"],
    ],
    job: [
      "Hired 120+ candidates for tech and non-tech roles in a year\nCut average time-to-hire from 35 to 22 days\nManaged 6 job portals and LinkedIn Recruiter",
    ],
    intern: ["HR Intern", "Screened 180+ fresher resumes and scheduled 60 interviews\nSupported onboarding documentation for 25 new joiners"],
    cert: [
      ["HR Management Basics", "Sample Learning"],
      ["Talent Acquisition Essentials", "Sample Online Academy"],
      ["Excel for HR Analytics", "Sample Tech Institute"],
    ],
    ach: [
      "Coordinated annual college placement drive for 200+ students",
      "Active member, college HR & people club",
      "Recognized for timely recruitment support",
    ],
  },
};

export function buildFieldSamples(
  fieldId: string,
  level: ExperienceLevel
): SampleResumePreset[] {
  const f = getFieldById(fieldId) || RESUME_FIELDS[0];
  const skills = SKILL_SUGGESTIONS[f.id] || SKILL_SUGGESTIONS.swdev;
  const bank = RICH_BANKS[f.id];
  const roles = SAMPLE_ROLES_BY_FIELD[f.id] || [
    f.title,
    `Junior ${f.title}`,
    `${f.title} Trainee`,
    `Associate ${f.title}`,
  ];

  const layouts: {
    template: TemplateId;
    accent: string;
    label: string;
    layoutVariant: ResumeLayoutVariant;
    darkSidebar?: boolean;
    headerBand?: boolean;
    serif?: boolean;
  }[] = [
    { template: "modern", accent: "#2563EB", label: "Modern", layoutVariant: "modern" },
    { template: "sidebar", accent: "#0F172A", label: "Dark Sidebar", layoutVariant: "darkSidebar", darkSidebar: true },
    { template: "sidebar", accent: "#0F766E", label: "Two-column", layoutVariant: "sidebar" },
    { template: "modern", accent: "#B42318", label: "Modern", layoutVariant: "modern" },
    { template: "sidebar", accent: "#475569", label: "Two-column", layoutVariant: "darkSidebar", darkSidebar: true },
    { template: "modern", accent: "#C2410C", label: "Timeline", layoutVariant: "timeline" },
    { template: "sidebar", accent: "#2563EB", label: "Two-column", layoutVariant: "sidebar" },
    { template: "classic", accent: "#1F2937", label: "Classic ATS", layoutVariant: "classic" },
    { template: "modern", accent: "#0E7490", label: "Modern", layoutVariant: "modern" },
    { template: "sidebar", accent: "#B42318", label: "Two-column", layoutVariant: "sidebar" },
    { template: "sidebar", accent: "#0E7490", label: "Split Column", layoutVariant: "splitColumn" },
    { template: "modern", accent: "#0E7490", label: "Spotlight", layoutVariant: "spotlight" },
    { template: "modern", accent: "#B42318", label: "Elegant Serif", layoutVariant: "serif", serif: true },
    { template: "sidebar", accent: "#B42318", label: "Two-column", layoutVariant: "sidebar" },
    { template: "modern", accent: "#3B82F6", label: "Header Band", layoutVariant: "headerBand", headerBand: true },
    { template: "sidebar", accent: "#475569", label: "Dark Sidebar", layoutVariant: "darkSidebar", darkSidebar: true },
    { template: "modern", accent: "#0F766E", label: "Timeline", layoutVariant: "timeline" },
    { template: "modern", accent: "#C2410C", label: "Modern", layoutVariant: "modern" },
    { template: "sidebar", accent: "#0E7490", label: "Split Column", layoutVariant: "splitColumn" },
    { template: "modern", accent: "#0E7490", label: "Spotlight", layoutVariant: "spotlight" },
  ];

  const cities = [
    "Lucknow, Uttar Pradesh",
    "Noida, Uttar Pradesh",
    "New Delhi",
    "Gurugram, Haryana",
    "Kanpur, Uttar Pradesh",
    "Bengaluru, Karnataka",
    "Pune, Maharashtra",
    "Jaipur, Rajasthan",
    "Indore, Madhya Pradesh",
    "Hyderabad, Telangana",
  ];

  const companies = [
    "Sample Learning Pvt Ltd",
    "Sample Travels Pvt Ltd",
    "Sample Insurance Ltd",
    "Sample Logistics Pvt Ltd",
    "Sample Pay Pvt Ltd",
    "Sample Pharma Retail",
    "Sample Motors Ltd",
    "Sample Hotels & Resorts",
    "Sample Media Pvt Ltd",
    "Sample Fitness",
    "Sample e-Services",
    "Sample Finance Ltd",
    "Sample Software Pvt Ltd",
    "Sample Events",
    "Sample Mobility Pvt Ltd",
    "Sample Diagnostics",
  ];

  const hobbiesPool = [
    "Cricket, Reading",
    "Chess, Blogging",
    "Badminton, Travel",
    "Music, Volunteering",
    "Photography, Cooking",
    "Yoga, Sketching",
    "Football, Podcasts",
    "Table tennis, Gardening",
    "Running, Puzzles",
    "Cycling, Documentaries",
    "Volleyball, Learning languages",
  ];

  const cityLang: Record<string, string> = {
    Bengaluru: "Kannada",
    Pune: "Marathi",
    Hyderabad: "Telugu",
    Jaipur: "Rajasthani",
  };

  return layouts.map((layout, idx) => {
    const name = SAMPLE_NAMES[idx % SAMPLE_NAMES.length];
    const role = roles[idx % roles.length];
    const emailSlug = name.toLowerCase().replace(/\s+/g, "");
    const city = cities[idx % cities.length];
    const cityShort = city.split(",")[0];
    const extraLang = cityLang[cityShort];
    const languages = extraLang ? `English, Hindi, ${extraLang}` : "English, Hindi";
    const companyA = companies[idx % companies.length];
    const companyB = companies[(idx + 5) % companies.length];
    const isExp = level === "experienced";
    const fi = Math.max(0, RESUME_FIELDS.findIndex((item) => item.id === f.id));
    const seed = fi * 7919 + idx * 104729 + (isExp ? 15485863 : 0);
    const photo = makeAvatarDataUri(seed + 9, layout.accent, name);
    const s1 = skills[0] || "Communication";
    const s2 = skills[1] || "Excel";
    const s3 = skills[2] || "Problem Solving";
    const s4 = skills[3] || "Documentation";

    const resume: ResumeState = {
      field: f.id,
      level,
      step: 0,
      template: layout.template,
      accent: layout.accent,
      photo,
      showPhoto: layout.layoutVariant !== "classic" && layout.layoutVariant !== "serif",
      personal: {
        name,
        title: role,
        email: `${emailSlug}@email.com`,
        phone: `+91 90000 10${String(idx + 100).padStart(3, "0")}`,
        city,
        linkedin: `linkedin.com/in/${emailSlug}`,
        portfolio: `github.com/${emailSlug}`,
        summary: isExp
          ? `Results-driven ${role} with 3+ years of experience at ${companyA} delivering outcomes using ${s1}, ${s2}, and ${s3}. Known for strong execution, cross-team collaboration, and measurable improvements across releases and business goals.`
          : `Motivated ${f.name} pass-out with hands-on projects and a ${bank ? bank.intern[0] : `${f.title} Intern`} internship at ${companyA}. Comfortable with ${s1}, ${s2}, and ${s3}. Looking for a ${role} role where I can solve real problems. Available to join immediately.`,
      },
      education: [
        {
          id: `edu_${idx}_1`,
          degree: bank ? bank.deg[idx % bank.deg.length] : f.basic ? "Diploma / Graduation" : "B.Sc. in Computer Science",
          school: `Sample College, ${city.split(",")[0]}`,
          score: f.basic ? "78%" : ["8.1 CGPA", "8.4 CGPA", "8.6 CGPA"][idx % 3],
          start: isExp ? "Jul 2018" : "Jul 2022",
          end: isExp ? "Jun 2022" : "Jun 2025",
        },
        {
          id: `edu_${idx}_2`,
          degree: "Class XII",
          school: `Sample Senior Secondary School, ${city.split(",")[0]}`,
          score: ["83%", "89%", "91%"][idx % 3],
          start: "",
          end: isExp ? "May 2018" : "May 2022",
        },
        {
          id: `edu_${idx}_3`,
          degree: "Class X",
          school: `Sample Senior Secondary School, ${city.split(",")[0]}`,
          score: ["85%", "87%", "89%"][idx % 3],
          start: "",
          end: isExp ? "May 2016" : "May 2020",
        },
      ],
      experience: isExp
        ? (bank
            ? bank.job.map((desc, j) => ({
                id: `exp_${idx}_${j + 1}`,
                role: j === 0 ? role : `Junior ${f.title}`,
                company: j === 0 ? companyA : companyB,
                city: cityShort,
                start: j === 0 ? "Jan 2023" : "Jul 2021",
                end: j === 0 ? "" : "Dec 2022",
                current: j === 0,
                desc,
              }))
            : [
                {
                  id: `exp_${idx}_1`,
                  role,
                  company: "Sample Tech Solutions",
                  city: city.split(",")[0],
                  start: "Jan 2023",
                  end: "",
                  current: true,
                  desc: [
                    `Delivered key ${f.name} workflows using ${s1} and ${s2} for 500+ users`,
                    "Reduced turnaround time by 25% by streamlining daily reporting and reviews",
                    "Collaborated with cross-functional teams across 12+ successful releases",
                  ].join("\n"),
                },
                {
                  id: `exp_${idx}_2`,
                  role: `Junior ${f.title}`,
                  company: "Sample Analytics Pvt Ltd",
                  city: city.split(",")[0],
                  start: "Jul 2021",
                  end: "Dec 2022",
                  current: false,
                  desc: [
                    `Maintained accurate records and checklists using ${s3} and ${s4}`,
                    "Trained 4 new team members and helped cut repeat errors by 18%",
                  ].join("\n"),
                },
              ])
        : [],
      projects: bank
        ? bank.proj.map(([title, tech, desc], pIdx) => ({
            id: `proj_${idx}_${pIdx + 1}`,
            title,
            tech,
            link: `github.com/${emailSlug}/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            desc,
          }))
        : [
            {
              id: `proj_${idx}_1`,
              title: `${f.name} Practical Project`,
              tech: [s1, s2, s3].join(", "),
              link: `github.com/${emailSlug}/project-one`,
              desc: [
                `Planned and executed an end-to-end workflow covering 6 core modules using ${s1}`,
                "Improved process consistency and tracked outcomes cleanly in shared reports",
                "Documented steps, edge cases, and review findings for team walkthroughs",
              ].join("\n"),
            },
            {
              id: `proj_${idx}_2`,
              title: `${role} Case Study Suite`,
              tech: [s2, s3, s4].join(", "),
              link: `github.com/${emailSlug}/case-study`,
              desc: [
                `Built reusable templates and checklists using ${s2} and ${s3}`,
                "Validated 120+ scenarios and highlighted high-priority improvements",
                "Logged 30+ findings with clear reproduction steps and screenshots",
              ].join("\n"),
            },
          ],
      internships: !isExp
        ? [
            {
              id: `int_${idx}_1`,
              role: bank ? bank.intern[0] : `${f.title} Intern`,
              company: companyA,
              start: "Jan 2025",
              end: "Apr 2025",
              desc: bank
                ? bank.intern[1]
                : "Executed 120+ structured tasks and checks across 4 release cycles\nLogged 45+ issues and helped cut turnaround time by 20%",
            },
            {
              id: `int_${idx}_2`,
              role: `${role} Trainee`,
              company: companyB,
              start: "Jun 2024",
              end: "Aug 2024",
              desc: [
                "Supported daily team operations and documented standard workflows",
                "Automated recurring checks to save 4 hours every week",
              ].join("\n"),
            },
          ]
        : [],
      certs: bank
        ? bank.cert.map(([name, org], cIdx) => ({
            id: `cert_${idx}_${cIdx + 1}`,
            name,
            org,
            year: String(2025 - cIdx),
          }))
        : [
            { id: `cert_${idx}_1`, name: `${f.name} Foundation`, org: "Sample Online Academy", year: "2025" },
            { id: `cert_${idx}_2`, name: `Applied ${s1}`, org: "Sample Tech Institute", year: "2024" },
            { id: `cert_${idx}_3`, name: `${s2} Essentials`, org: "Sample Learning Board", year: "2023" },
          ],
      skills: skills.slice(0, 10),
      languages,
      achievements: bank
        ? bank.ach.join("\n")
        : [
            "Trained 40+ juniors on core fundamentals during college workshops",
            "Volunteer coordinator for annual college tech-fest quality team",
            "Runner-up, inter-college problem-solving challenge 2025",
          ].join("\n"),
      hobbies: hobbiesPool[idx % hobbiesPool.length],
      jd: "",
    };

    if (f.id === "qa" && !isExp && idx === 2) {
      return {
        id: `${f.id}_${level}_${idx}`,
        fieldId: f.id,
        level,
        label: layout.label,
        role: "Junior QA Engineer",
        template: "sidebar",
        accent: "#0F766E",
        layoutVariant: "sidebar",
        darkSidebar: false,
        headerBand: false,
        serif: false,
        score: 100,
        avatarSeed: idx,
        resume: {
          field: "qa",
          level: "fresher",
          step: 0,
          template: "sidebar",
          accent: "#0F766E",
          photo: "",
          showPhoto: false,
          personal: {
            name: "Priyanka Rawat",
            title: "Junior QA Engineer",
            email: "priyankarawat@email.com",
            phone: "+91 90000 10102",
            city: "Jaipur, Rajasthan",
            linkedin: "linkedin.com/in/priyankarawat",
            portfolio: "github.com/priyankarawat",
            summary:
              "B.Sc. in Computer Science pass-out with 2 hands-on projects and a Manual Tester internship at Sample Logistics Pvt Ltd. Comfortable with Agile, JIRA, Manual Testing. Looking for a Junior QA Engineer role where I can solve real problems. Available to join immediately and open to relocation.",
          },
          education: [
            {
              id: "pr_ed1",
              degree: "B.Sc. in Computer Science",
              school: "Sample College, Jaipur",
              score: "8.6 CGPA",
              start: "Jul 2022",
              end: "Jun 2025",
            },
            {
              id: "pr_ed2",
              degree: "Class XII",
              school: "Sample Public School, Jaipur · RBSE",
              score: "83%",
              start: "",
              end: "May 2022",
            },
            {
              id: "pr_ed3",
              degree: "Class X",
              school: "Sample Public School, Jaipur · RBSE",
              score: "89%",
              start: "",
              end: "May 2020",
            },
          ],
          experience: [],
          projects: [
            {
              id: "pr_p1",
              title: "API Testing of a Booking App",
              tech: "Postman, Newman",
              link: "github.com/priyankarawat/api-testing-of-a-booking-app",
              desc: [
                "Tested 18 REST APIs with 120 positive and negative cases",
                "Set up daily Newman runs with HTML reports",
                "Tracked every bug in JIRA with priority",
                "Shared a test summary with pass and fail counts",
              ].join("\n"),
            },
            {
              id: "pr_p2",
              title: "Citizen Services Portal Regression Suite",
              tech: "Selenium, Java, TestNG",
              link: "github.com/priyankarawat/citizen-services-portal-regression-suite",
              desc: [
                "Wrote 110 test cases for login, search and payments",
                "Automated 45 of them with Page Object Model",
                "Logged 28 bugs with screenshots and steps",
              ].join("\n"),
            },
            {
              id: "pr_p3",
              title: "Mobile App Test Plan",
              tech: "JIRA, Appium",
              link: "",
              desc: [
                "Wrote a test plan and 90 test cases for 6 modules",
                "Automated 20 smoke tests on Android with Appium",
                "Wrote a short test strategy document",
              ].join("\n"),
            },
            {
              id: "pr_p4",
              title: "Citizen Services Portal API Test Pack",
              tech: "Postman, Newman, JSON",
              link: "",
              desc: [
                "Tested 22 APIs with valid, invalid and edge-case data",
                "Ran the pack daily in CI and shared HTML reports",
                "Kept test data in a reusable sheet",
              ].join("\n"),
            },
            {
              id: "pr_p5",
              title: "Login Service Load Test",
              tech: "JMeter",
              link: "",
              desc: [
                "Ran load tests up to 500 users",
                "Found a slow query that cut response time by 40% once fixed",
                "Re-tested all fixed bugs before sign-off",
              ].join("\n"),
            },
          ],
          internships: [
            {
              id: "pr_i1",
              role: "Manual Tester Intern",
              company: "Sample Logistics Pvt Ltd",
              start: "Jan 2025",
              end: "Apr 2025",
              desc: [
                "Brought bug reopen rate down from 18% to 6%",
                "Trained 4 manual testers on writing automation scripts",
                "Built an API test suite in Postman for 40 endpoints",
              ].join("\n"),
            },
            {
              id: "pr_i2",
              role: "Test Engineer Intern",
              company: "Sample Pharma Retail",
              start: "Jun 2024",
              end: "Aug 2024",
              desc: [
                "Tested the Online Pharmacy App across 30+ releases with zero critical leaks to production",
                "Automated 30+ regression cases, cutting test time from 3 days to 6 hours",
              ].join("\n"),
            },
          ],
          certs: [
            { id: "pr_c1", name: "Cypress Test Automation", org: "Sample Tech Academy", year: "2024" },
            { id: "pr_c2", name: "Software Testing Foundation", org: "Sample Testing Board", year: "2023" },
            { id: "pr_c3", name: "Selenium with Java", org: "Sample Online Academy", year: "2022" },
            { id: "pr_c4", name: "Performance Testing with JMeter", org: "Sample Online Academy", year: "2021" },
          ],
          skills: [
            "Agile",
            "JIRA",
            "Manual Testing",
            "Cypress",
            "API Testing",
            "Java",
            "Selenium",
            "SQL",
            "Test Cases",
            "Postman",
          ],
          languages: "English, Hindi, Rajasthani",
          achievements: [
            "Volunteer, college tech fest QA team",
            "Mentored 10 juniors on manual testing",
            "Wrote a blog series on API testing",
          ].join("\n"),
          hobbies: "Volleyball, Learning languages, Puzzles",
          jd: "",
        },
      };
    }

    return {
      id: `${f.id}_${level}_${idx}`,
      fieldId: f.id,
      level,
      label: layout.label,
      role,
      template: layout.template,
      accent: layout.accent,
      layoutVariant: layout.layoutVariant,
      darkSidebar: layout.darkSidebar,
      headerBand: layout.headerBand,
      serif: layout.serif,
      score: 100,
      avatarSeed: idx,
      resume,
    };
  });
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
          desc: "Designed checkout revamp that cut cart drop-off by 14%\nCreated 120+ high-fidelity screens for Android, iOS and web",
        },
        {
          id: "m_ux_e3",
          role: "Junior Designer",
          company: "Sample Studio",
          city: "Pune",
          start: "Aug 2020",
          end: "Jun 2021",
          current: false,
          desc: "Designed 40+ screens for 5 client apps and 3 brand identities",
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
      ],
      projects: [
        {
          id: "m_ux_p1",
          title: "Health Tracker App (Case Study)",
          tech: "Figma, Maze",
          link: "behance.net/snehakapoor/health",
          desc: "Interviewed 12 users and mapped 3 personas\nPrototype tested with 20 users: task success rose from 61% to 90%",
        },
        {
          id: "m_ux_p2",
          title: "Design System Audit",
          tech: "Figma Tokens",
          link: "",
          desc: "Merged 140 duplicate styles into 38 tokens, saving 6 hours per sprint",
        },
      ],
      internships: [],
      certs: [
        { id: "m_ux_c1", name: "UX Design Professional", org: "Sample Academy", year: "2021" },
        { id: "m_ux_c2", name: "Accessibility for Designers", org: "Sample Institute", year: "2023" },
      ],
      skills: ["Figma", "Prototyping", "User Research", "Design Systems", "Wireframing", "Usability Testing", "Interaction Design", "Adobe XD", "HTML/CSS"],
      achievements: "Best Product Design, Sample Design Awards 2024\nMentor at Sample Design Community (30+ mentees)",
      languages: "English, Hindi, Kannada",
      hobbies: "Sketching, Travel photography",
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
          desc: "Built a full-stack job portal with student login, job search, filters and one-click apply\nAdded JWT authentication and role-based access for students, recruiters and admins\nUsed by 300+ students during the 2025 placement season with 1,200+ applications\nDeployed on Render with CI from GitHub Actions",
        },
        {
          id: "m_sw_p2",
          title: "Expense Tracker API",
          tech: "Java, Spring Boot, MySQL",
          link: "github.com/priyanair/expense-api",
          desc: "Designed 14 REST APIs across 4 modules with input validation and error handling\nCut monthly report load time by 40% using query indexing and pagination\nWrote 60+ JUnit tests with 82% code coverage",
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
      skills: ["Java", "JavaScript", "TypeScript", "React", "Node.js", "Express", "Spring Boot", "MySQL", "MongoDB", "Git & GitHub", "REST APIs", "Data Structures & Algorithms"],
      achievements: "Finalist (Top 10 of 240 teams), Sample National Hackathon 2025\nTechnical lead, college coding club (120 members)",
      languages: "English, Hindi",
      hobbies: "Chess, Tech blogging",
      jd: "",
    },
  },
];
