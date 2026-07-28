import type {
  LeadReportRow,
  CounsellorReportRow,
  AdmissionReportRow,
  VisaReportRow,
  PaymentReportRow,
  ServiceSalesRow,
  PackageSalesRow,
  AgentReportRow,
  MarketingReportRow,
} from "@/types/reports-analytics.types";

export const mockLeadReport: LeadReportRow[] = [
  { id: "LR001", source: "Website", status: "Converted", count: 45, converted: 32, conversionRate: "71.1%" },
  { id: "LR002", source: "Website", status: "Pending", count: 18, converted: 0, conversionRate: "0%" },
  { id: "LR003", source: "Referral", status: "Converted", count: 28, converted: 22, conversionRate: "78.6%" },
  { id: "LR004", source: "Referral", status: "Lost", count: 6, converted: 0, conversionRate: "0%" },
  { id: "LR005", source: "Social Media", status: "Converted", count: 35, converted: 20, conversionRate: "57.1%" },
  { id: "LR006", source: "Social Media", status: "Pending", count: 22, converted: 0, conversionRate: "0%" },
  { id: "LR007", source: "Agent", status: "Converted", count: 40, converted: 30, conversionRate: "75.0%" },
  { id: "LR008", source: "Agent", status: "Pending", count: 15, converted: 0, conversionRate: "0%" },
  { id: "LR009", source: "Walk-in", status: "Converted", count: 12, converted: 9, conversionRate: "75.0%" },
  { id: "LR010", source: "Walk-in", status: "Lost", count: 3, converted: 0, conversionRate: "0%" },
];

export const mockCounsellorReport: CounsellorReportRow[] = [
  { id: "CR001", counsellor: "Sarah Khan", leadsAssigned: 42, converted: 30, conversionRate: "71.4%", pending: 8 },
  { id: "CR002", counsellor: "Mike Johnson", leadsAssigned: 38, converted: 25, conversionRate: "65.8%", pending: 10 },
  { id: "CR003", counsellor: "Emily Brown", leadsAssigned: 35, converted: 22, conversionRate: "62.9%", pending: 9 },
  { id: "CR004", counsellor: "David Wilson", leadsAssigned: 30, converted: 18, conversionRate: "60.0%", pending: 8 },
  { id: "CR005", counsellor: "Lisa Anderson", leadsAssigned: 28, converted: 20, conversionRate: "71.4%", pending: 5 },
];

export const mockAdmissionReport: AdmissionReportRow[] = [
  { id: "AR001", student: "Aisha Patel", university: "University of Toronto", program: "MSc Data Science", status: "Offer Received", offerLetterDate: "2026-07-20" },
  { id: "AR002", student: "James Wilson", university: "University of Edinburgh", program: "MSc Computer Science", status: "Submitted", offerLetterDate: "" },
  { id: "AR003", student: "Fatima Al-Hassan", university: "University of Melbourne", program: "MBA", status: "Offer Received", offerLetterDate: "2026-07-18" },
  { id: "AR004", student: "Raj Kumar", university: "University of Sydney", program: "BEng Mechanical", status: "Rejected", offerLetterDate: "" },
  { id: "AR005", student: "Sarah O'Connor", university: "University of Melbourne", program: "MSc Finance", status: "Offer Received", offerLetterDate: "2026-07-22" },
  { id: "AR006", student: "Chen Wei", university: "UBC Vancouver", program: "MSc CS", status: "Submitted", offerLetterDate: "" },
  { id: "AR007", student: "David Kim", university: "University of Manchester", program: "MBA", status: "Pending Review", offerLetterDate: "" },
  { id: "AR008", student: "Priya Sharma", university: "University of Auckland", program: "MPA", status: "Offer Received", offerLetterDate: "2026-07-15" },
];

export const mockVisaReport: VisaReportRow[] = [
  { id: "VR001", student: "Chen Wei", country: "Canada", visaType: "Student Visa", status: "Approved", submittedDate: "2026-06-10", decisionDate: "2026-07-20" },
  { id: "VR002", student: "Aisha Patel", country: "Canada", visaType: "Student Visa", status: "Submitted", submittedDate: "2026-07-15", decisionDate: "" },
  { id: "VR003", student: "James Wilson", country: "UK", visaType: "Student Visa", status: "Submitted", submittedDate: "2026-07-12", decisionDate: "" },
  { id: "VR004", student: "Fatima Al-Hassan", country: "Australia", visaType: "Student Visa", status: "Refused", submittedDate: "2026-06-05", decisionDate: "2026-07-18" },
  { id: "VR005", student: "Raj Kumar", country: "Australia", visaType: "Student Visa", status: "Pending", submittedDate: "", decisionDate: "" },
  { id: "VR006", student: "Sarah O'Connor", country: "Australia", visaType: "Student Visa", status: "Submitted", submittedDate: "2026-07-20", decisionDate: "" },
  { id: "VR007", student: "Priya Sharma", country: "New Zealand", visaType: "Student Visa", status: "Approved", submittedDate: "2026-06-01", decisionDate: "2026-07-10" },
  { id: "VR008", student: "David Kim", country: "UK", visaType: "Student Visa", status: "Pending", submittedDate: "", decisionDate: "" },
];

export const mockPaymentReport: PaymentReportRow[] = [
  { id: "PR001", student: "Aisha Patel", invoiceNo: "INV-2026-001", amount: 3500, paid: 3500, due: 0, status: "Paid", date: "2026-07-15" },
  { id: "PR002", student: "James Wilson", invoiceNo: "INV-2026-004", amount: 2800, paid: 1400, due: 1400, status: "Partial", date: "2026-07-18" },
  { id: "PR003", student: "Fatima Al-Hassan", invoiceNo: "INV-2026-005", amount: 4200, paid: 0, due: 4200, status: "Due", date: "2026-07-20" },
  { id: "PR004", student: "Raj Kumar", invoiceNo: "INV-2026-006", amount: 1800, paid: 1800, due: 0, status: "Paid", date: "2026-07-10" },
  { id: "PR005", student: "Sarah O'Connor", invoiceNo: "INV-2026-007", amount: 3200, paid: 3200, due: 0, status: "Paid", date: "2026-07-22" },
  { id: "PR006", student: "Ahmed Hassan", invoiceNo: "INV-2026-010", amount: 2500, paid: 2500, due: 0, status: "Paid", date: "2026-07-25" },
  { id: "PR007", student: "Chen Wei", invoiceNo: "INV-2026-008", amount: 3000, paid: 1000, due: 2000, status: "Partial", date: "2026-07-12" },
  { id: "PR008", student: "David Kim", invoiceNo: "INV-2026-011", amount: 2200, paid: 0, due: 2200, status: "Due", date: "2026-07-26" },
];

export const mockServiceSales: ServiceSalesRow[] = [
  { id: "SS001", serviceName: "Visa Processing", category: "Visa", unitsSold: 45, revenue: 135000, avgPrice: 3000 },
  { id: "SS002", serviceName: "SOP Writing", category: "Application", unitsSold: 38, revenue: 38000, avgPrice: 1000 },
  { id: "SS003", serviceName: "IELTS Coaching", category: "Test Prep", unitsSold: 52, revenue: 78000, avgPrice: 1500 },
  { id: "SS004", serviceName: "Document Verification", category: "Document", unitsSold: 60, revenue: 18000, avgPrice: 300 },
  { id: "SS005", serviceName: "University Application", category: "Application", unitsSold: 42, revenue: 84000, avgPrice: 2000 },
  { id: "SS006", serviceName: "Interview Preparation", category: "Counselling", unitsSold: 25, revenue: 37500, avgPrice: 1500 },
];

export const mockPackageSales: PackageSalesRow[] = [
  { id: "PS001", packageName: "Canada Study Package", category: "Premium", unitsSold: 28, revenue: 196000, avgPrice: 7000 },
  { id: "PS002", packageName: "Australia Study Package", category: "Premium", unitsSold: 22, revenue: 154000, avgPrice: 7000 },
  { id: "PS003", packageName: "UK Study Package", category: "Premium", unitsSold: 18, revenue: 144000, avgPrice: 8000 },
  { id: "PS004", packageName: "New Zealand Basic", category: "Basic", unitsSold: 15, revenue: 67500, avgPrice: 4500 },
  { id: "PS005", packageName: "USA Application Pack", category: "Standard", unitsSold: 12, revenue: 84000, avgPrice: 7000 },
  { id: "PS006", packageName: "IELTS + Visa Bundle", category: "Bundle", unitsSold: 30, revenue: 135000, avgPrice: 4500 },
];

export const mockAgentReport: AgentReportRow[] = [
  { id: "AR001", agent: "Global Edu Partners", leadsGenerated: 35, converted: 25, conversionRate: "71.4%", commission: 12500, revenue: 175000 },
  { id: "AR002", agent: "Study World Consultants", leadsGenerated: 28, converted: 18, conversionRate: "64.3%", commission: 9000, revenue: 126000 },
  { id: "AR003", agent: "NextStep Education", leadsGenerated: 22, converted: 15, conversionRate: "68.2%", commission: 7500, revenue: 105000 },
  { id: "AR004", agent: "Pacific Studies Ltd", leadsGenerated: 18, converted: 10, conversionRate: "55.6%", commission: 5000, revenue: 70000 },
  { id: "AR005", agent: "EduAbroad Inc", leadsGenerated: 15, converted: 8, conversionRate: "53.3%", commission: 4000, revenue: 56000 },
];

export const mockMarketingReport: MarketingReportRow[] = [
  { id: "MR001", campaign: "UK Universities Webinar", channel: "Email", cost: 2500, leads: 45, conversions: 12, costPerLead: "55.56", roi: "480%" },
  { id: "MR002", campaign: "Australia Open Day", channel: "Event", cost: 5000, leads: 35, conversions: 10, costPerLead: "142.86", roi: "300%" },
  { id: "MR003", campaign: "Canada Study Campaign", channel: "Social Media", cost: 3000, leads: 60, conversions: 15, costPerLead: "50.00", roi: "500%" },
  { id: "MR004", campaign: "Google Ads - IELTS", channel: "Paid Ads", cost: 4000, leads: 55, conversions: 8, costPerLead: "72.73", roi: "200%" },
  { id: "MR005", campaign: "Referral Program", channel: "Referral", cost: 1000, leads: 20, conversions: 14, costPerLead: "50.00", roi: "1400%" },
  { id: "MR006", campaign: "Instagram Leads", channel: "Social Media", cost: 2000, leads: 40, conversions: 6, costPerLead: "50.00", roi: "150%" },
];

export const reportChartColors: Record<string, { colors: string[]; labels: string[] }> = {
  lead: { colors: ["bg-green-500", "bg-yellow-500", "bg-red-500"], labels: ["Converted", "Pending", "Lost"] },
  counsellor: { colors: ["bg-blue-500", "bg-green-500", "bg-orange-400"], labels: ["Leads", "Converted", "Pending"] },
  admission: { colors: ["bg-green-500", "bg-blue-500", "bg-red-500", "bg-yellow-500"], labels: ["Offer Received", "Submitted", "Rejected", "Pending"] },
  visa: { colors: ["bg-green-500", "bg-blue-500", "bg-red-500", "bg-gray-400"], labels: ["Approved", "Submitted", "Refused", "Pending"] },
  payment: { colors: ["bg-green-500", "bg-yellow-500", "bg-red-500"], labels: ["Paid", "Partial", "Due"] },
  serviceSales: { colors: ["bg-blue-500", "bg-[#0B3A5D]"], labels: ["Units Sold", "Revenue (÷100)"] },
  packageSales: { colors: ["bg-blue-500", "bg-[#0B3A5D]"], labels: ["Units Sold", "Revenue (÷100)"] },
  agent: { colors: ["bg-blue-500", "bg-green-500", "bg-[#0B3A5D]"], labels: ["Leads", "Converted", "Commission (÷100)"] },
  marketing: { colors: ["bg-red-500", "bg-blue-500", "bg-green-500"], labels: ["Cost (÷100)", "Leads", "Conversions"] },
};
