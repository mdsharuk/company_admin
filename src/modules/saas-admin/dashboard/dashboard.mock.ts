export interface CompanyRecord {
  [key: string]: unknown;
  id: number;
  name: string;
  plan: string;
  status: string;
  users: number;
  branches: number;
  mrr: number;
  trialEndsAt?: string;
  subscriptionEndsAt?: string;
}

export interface RevenueByMonth {
  [key: string]: unknown;
  month: string;
  amount: number;
  target?: number;
}

export interface SystemUsageRecord {
  [key: string]: unknown;
  id: number;
  resource: string;
  used: number;
  total: number;
  unit: string;
}

// --- Active Companies ---
export const activeCompanies: CompanyRecord[] = [
  { id: 1, name: "EduWorld Consultancy", plan: "Business", status: "Active", users: 24, branches: 3, mrr: 4500 },
  { id: 2, name: "Study Abroad Plus", plan: "Professional", status: "Active", users: 18, branches: 2, mrr: 3000 },
  { id: 4, name: "Future Leaders Academy", plan: "Enterprise", status: "Active", users: 45, branches: 8, mrr: 9600 },
  { id: 6, name: "Pacific Education Center", plan: "Business", status: "Active", users: 22, branches: 4, mrr: 4500 },
  { id: 7, name: "Bright Future Academy", plan: "Professional", status: "Active", users: 12, branches: 1, mrr: 1500 },
  { id: 8, name: "Global Study Partners", plan: "Enterprise", status: "Active", users: 52, branches: 10, mrr: 9600 },
  { id: 10, name: "Overseas Education Hub", plan: "Business", status: "Active", users: 28, branches: 5, mrr: 4500 },
  { id: 11, name: "Top Scholars International", plan: "Professional", status: "Active", users: 15, branches: 2, mrr: 1500 },
  { id: 12, name: "Prestige Study Group", plan: "Enterprise", status: "Active", users: 60, branches: 12, mrr: 9600 },
  { id: 13, name: "Campus Connect", plan: "Starter", status: "Active", users: 5, branches: 1, mrr: 750 },
  { id: 25, name: "Meridian Education Services", plan: "Enterprise", status: "Active", users: 55, branches: 9, mrr: 9600 },
  { id: 26, name: "Academic Pathways Global", plan: "Business", status: "Active", users: 20, branches: 3, mrr: 4500 },
  { id: 27, name: "ScholarHub International", plan: "Professional", status: "Active", users: 16, branches: 2, mrr: 1500 },
  { id: 28, name: "Edvisors Consulting", plan: "Enterprise", status: "Active", users: 48, branches: 7, mrr: 9600 },
  { id: 29, name: "StudyNest Advisors", plan: "Starter", status: "Active", users: 6, branches: 1, mrr: 750 },
  { id: 30, name: "GlobalEdu Connect", plan: "Business", status: "Active", users: 25, branches: 4, mrr: 4500 },
  { id: 31, name: "ProStudy Consultancy", plan: "Professional", status: "Active", users: 14, branches: 2, mrr: 1500 },
  { id: 32, name: "Elite Education Group", plan: "Enterprise", status: "Active", users: 65, branches: 14, mrr: 9600 },
  { id: 33, name: "FutureReady Academy", plan: "Starter", status: "Active", users: 4, branches: 1, mrr: 750 },
  { id: 34, name: "Worldwide Study Solutions", plan: "Business", status: "Active", users: 19, branches: 3, mrr: 4500 },
  { id: 35, name: "Pinnacle Education", plan: "Professional", status: "Active", users: 17, branches: 2, mrr: 1500 },
  { id: 36, name: "Gateway Global Studies", plan: "Enterprise", status: "Active", users: 50, branches: 8, mrr: 9600 },
];

// --- Trial Companies ---
export const trialCompanies: CompanyRecord[] = [
  { id: 3, name: "Global Education Hub", plan: "Starter", status: "Trial", users: 4, branches: 1, mrr: 0, trialEndsAt: "2026-07-22" },
  { id: 9, name: "Student Gateway Inc", plan: "Starter", status: "Trial", users: 3, branches: 1, mrr: 0, trialEndsAt: "2026-07-25" },
  { id: 14, name: "EduPath Consultants", plan: "Professional", status: "Trial", users: 6, branches: 1, mrr: 0, trialEndsAt: "2026-07-28" },
  { id: 15, name: "Study World Online", plan: "Business", status: "Trial", users: 8, branches: 2, mrr: 0, trialEndsAt: "2026-08-01" },
  { id: 16, name: "BrightHorizon Edu", plan: "Starter", status: "Trial", users: 2, branches: 1, mrr: 0, trialEndsAt: "2026-08-05" },
  { id: 37, name: "Nova Education Partners", plan: "Starter", status: "Trial", users: 3, branches: 1, mrr: 0, trialEndsAt: "2026-08-08" },
  { id: 38, name: "ScholarFirst Academy", plan: "Professional", status: "Trial", users: 5, branches: 1, mrr: 0, trialEndsAt: "2026-08-10" },
  { id: 39, name: "EduBridge International", plan: "Business", status: "Trial", users: 7, branches: 2, mrr: 0, trialEndsAt: "2026-08-12" },
  { id: 40, name: "StudyLink Global", plan: "Starter", status: "Trial", users: 2, branches: 1, mrr: 0, trialEndsAt: "2026-08-15" },
  { id: 41, name: "Academy Connect Plus", plan: "Professional", status: "Trial", users: 4, branches: 1, mrr: 0, trialEndsAt: "2026-08-18" },
  { id: 42, name: "Global Path Advisors", plan: "Enterprise", status: "Trial", users: 10, branches: 2, mrr: 0, trialEndsAt: "2026-08-20" },
  { id: 43, name: "NextStep Education", plan: "Starter", status: "Trial", users: 3, branches: 1, mrr: 0, trialEndsAt: "2026-08-22" },
  { id: 44, name: "StudyWise Consultants", plan: "Business", status: "Trial", users: 6, branches: 1, mrr: 0, trialEndsAt: "2026-08-25" },
  { id: 45, name: "EduCompass Global", plan: "Professional", status: "Trial", users: 5, branches: 1, mrr: 0, trialEndsAt: "2026-08-28" },
  { id: 46, name: "Prime Education Hub", plan: "Starter", status: "Trial", users: 2, branches: 1, mrr: 0, trialEndsAt: "2026-09-01" },
  { id: 47, name: "StudyGo International", plan: "Enterprise", status: "Trial", users: 8, branches: 2, mrr: 0, trialEndsAt: "2026-09-05" },
  { id: 48, name: "EduVista Academy", plan: "Business", status: "Trial", users: 5, branches: 1, mrr: 0, trialEndsAt: "2026-09-08" },
  { id: 49, name: "Global Scholars Plus", plan: "Professional", status: "Trial", users: 4, branches: 1, mrr: 0, trialEndsAt: "2026-09-10" },
  { id: 50, name: "Pathway Education", plan: "Starter", status: "Trial", users: 3, branches: 1, mrr: 0, trialEndsAt: "2026-09-12" },
  { id: 51, name: "EduPro Consulting", plan: "Business", status: "Trial", users: 6, branches: 1, mrr: 0, trialEndsAt: "2026-09-15" },
];

// --- Expired Companies ---
export const expiredCompanies: CompanyRecord[] = [
  { id: 17, name: "Sunrise Education", plan: "Starter", status: "Expired", users: 3, branches: 1, mrr: 0, subscriptionEndsAt: "2026-06-15" },
  { id: 18, name: "International Student Services", plan: "Professional", status: "Expired", users: 15, branches: 2, mrr: 0, subscriptionEndsAt: "2026-06-30" },
  { id: 19, name: "Global Reach Academy", plan: "Business", status: "Expired", users: 20, branches: 3, mrr: 0, subscriptionEndsAt: "2026-07-05" },
  { id: 20, name: "Prime Study Consultancy", plan: "Starter", status: "Expired", users: 4, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-10" },
  { id: 21, name: "Nordic Study Partners", plan: "Professional", status: "Expired", users: 9, branches: 2, mrr: 0, subscriptionEndsAt: "2026-07-12" },
  { id: 22, name: "Asia Pacific Education", plan: "Business", status: "Expired", users: 14, branches: 3, mrr: 0, subscriptionEndsAt: "2026-07-15" },
  { id: 23, name: "Elite Scholars Agency", plan: "Starter", status: "Expired", users: 2, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-17" },
  { id: 24, name: "Global Visa Consultants", plan: "Enterprise", status: "Expired", users: 30, branches: 5, mrr: 0, subscriptionEndsAt: "2026-07-18" },
  { id: 52, name: "Horizon Education Group", plan: "Business", status: "Expired", users: 18, branches: 3, mrr: 0, subscriptionEndsAt: "2026-06-10" },
  { id: 53, name: "Apex Study Center", plan: "Professional", status: "Expired", users: 12, branches: 2, mrr: 0, subscriptionEndsAt: "2026-06-20" },
  { id: 54, name: "Bridge Education International", plan: "Starter", status: "Expired", users: 5, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-01" },
  { id: 55, name: "Summit Academy Global", plan: "Enterprise", status: "Expired", users: 40, branches: 6, mrr: 0, subscriptionEndsAt: "2026-07-03" },
  { id: 56, name: "EduLink Worldwide", plan: "Business", status: "Expired", users: 16, branches: 3, mrr: 0, subscriptionEndsAt: "2026-07-06" },
  { id: 57, name: "Pioneer Study Abroad", plan: "Professional", status: "Expired", users: 11, branches: 2, mrr: 0, subscriptionEndsAt: "2026-07-08" },
  { id: 58, name: "Vanguard Education Services", plan: "Starter", status: "Expired", users: 3, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-09" },
  { id: 59, name: "Cornerstone Academy", plan: "Business", status: "Expired", users: 22, branches: 4, mrr: 0, subscriptionEndsAt: "2026-07-11" },
  { id: 60, name: "Catalyst Education Partners", plan: "Enterprise", status: "Expired", users: 35, branches: 5, mrr: 0, subscriptionEndsAt: "2026-07-13" },
  { id: 61, name: "Elevate Study Group", plan: "Professional", status: "Expired", users: 8, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-14" },
  { id: 62, name: "Nexus Education Hub", plan: "Starter", status: "Expired", users: 4, branches: 1, mrr: 0, subscriptionEndsAt: "2026-07-16" },
  { id: 63, name: "Atlas Global Studies", plan: "Business", status: "Expired", users: 19, branches: 3, mrr: 0, subscriptionEndsAt: "2026-07-19" },
];

// --- Revenue by Month ---
export const revenueByMonth: RevenueByMonth[] = [
  { month: "Aug 2025", amount: 125000, target: 120000 },
  { month: "Sep 2025", amount: 132000, target: 125000 },
  { month: "Oct 2025", amount: 141000, target: 130000 },
  { month: "Nov 2025", amount: 148000, target: 135000 },
  { month: "Dec 2025", amount: 155000, target: 140000 },
  { month: "Jan 2026", amount: 162000, target: 150000 },
  { month: "Feb 2026", amount: 168000, target: 155000 },
  { month: "Mar 2026", amount: 175000, target: 160000 },
  { month: "Apr 2026", amount: 180000, target: 165000 },
  { month: "May 2026", amount: 185000, target: 170000 },
  { month: "Jun 2026", amount: 192000, target: 175000 },
  { month: "Jul 2026", amount: 185000, target: 180000 },
  { month: "Aug 2026", amount: 198000, target: 185000 },
  { month: "Sep 2026", amount: 205000, target: 190000 },
  { month: "Oct 2026", amount: 212000, target: 195000 },
  { month: "Nov 2026", amount: 218000, target: 200000 },
  { month: "Dec 2026", amount: 225000, target: 205000 },
  { month: "Jan 2027", amount: 232000, target: 210000 },
  { month: "Feb 2027", amount: 240000, target: 215000 },
  { month: "Mar 2027", amount: 248000, target: 220000 },
  { month: "Apr 2027", amount: 255000, target: 225000 },
  { month: "May 2027", amount: 262000, target: 230000 },
];

// --- Revenue by Plan ---
export const revenueByPlan = [
  { plan: "Enterprise", count: 8, revenue: 96000, percentage: 36.1 },
  { plan: "Business", count: 12, revenue: 54000, percentage: 20.3 },
  { plan: "Professional", count: 15, revenue: 22500, percentage: 8.5 },
  { plan: "Starter", count: 3, revenue: 3000, percentage: 1.1 },
];

// --- System Usage ---
export const systemUsage: SystemUsageRecord[] = [
  { id: 1, resource: "Total Users", used: 1245, total: 2000, unit: "users" },
  { id: 2, resource: "Total Branches", used: 89, total: 150, unit: "branches" },
  { id: 3, resource: "Storage Used", used: 2400, total: 5000, unit: "GB" },
  { id: 4, resource: "Total Leads", used: 45200, total: 100000, unit: "leads" },
  { id: 5, resource: "Total Students", used: 8750, total: 20000, unit: "students" },
  { id: 6, resource: "API Calls (Monthly)", used: 1200000, total: 5000000, unit: "calls" },
  { id: 7, resource: "Emails Sent", used: 45000, total: 100000, unit: "emails" },
  { id: 8, resource: "SMS Messages", used: 12000, total: 50000, unit: "messages" },
  { id: 9, resource: "Documents Uploaded", used: 3200, total: 10000, unit: "files" },
  { id: 10, resource: "Active Sessions", used: 342, total: 500, unit: "sessions" },
  { id: 11, resource: "Webhook Events", used: 85000, total: 200000, unit: "events" },
  { id: 12, resource: "Report Generation", used: 1560, total: 5000, unit: "reports" },
  { id: 13, resource: "Payment Transactions", used: 2800, total: 10000, unit: "transactions" },
  { id: 14, resource: "Data Backups", used: 45, total: 100, unit: "backups" },
  { id: 15, resource: "Login Attempts", used: 28000, total: 100000, unit: "attempts" },
  { id: 16, resource: "File Storage (Media)", used: 180, total: 500, unit: "GB" },
  { id: 17, resource: "Database Queries", used: 2500000, total: 10000000, unit: "queries" },
  { id: 18, resource: "Cache Hits", used: 850000, total: 1000000, unit: "hits" },
  { id: 19, resource: "Notification Queue", used: 1200, total: 5000, unit: "items" },
  { id: 20, resource: "Export Operations", used: 890, total: 3000, unit: "exports" },
];
