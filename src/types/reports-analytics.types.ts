export type ReportFilter = {
  dateFrom: string;
  dateTo: string;
  branch: string;
  user: string;
};

export type LeadReportRow = {
  id: string;
  source: string;
  status: string;
  count: number;
  converted: number;
  conversionRate: string;
};

export type CounsellorReportRow = {
  id: string;
  counsellor: string;
  leadsAssigned: number;
  converted: number;
  conversionRate: string;
  pending: number;
};

export type AdmissionReportRow = {
  id: string;
  student: string;
  university: string;
  program: string;
  status: string;
  offerLetterDate: string;
};

export type VisaReportRow = {
  id: string;
  student: string;
  country: string;
  visaType: string;
  status: string;
  submittedDate: string;
  decisionDate: string;
};

export type PaymentReportRow = {
  id: string;
  student: string;
  invoiceNo: string;
  amount: number;
  paid: number;
  due: number;
  status: string;
  date: string;
};

export type ServiceSalesRow = {
  id: string;
  serviceName: string;
  category: string;
  unitsSold: number;
  revenue: number;
  avgPrice: number;
};

export type PackageSalesRow = {
  id: string;
  packageName: string;
  category: string;
  unitsSold: number;
  revenue: number;
  avgPrice: number;
};

export type AgentReportRow = {
  id: string;
  agent: string;
  leadsGenerated: number;
  converted: number;
  conversionRate: string;
  commission: number;
  revenue: number;
};

export type MarketingReportRow = {
  id: string;
  campaign: string;
  channel: string;
  cost: number;
  leads: number;
  conversions: number;
  costPerLead: string;
  roi: string;
};

export type CustomDataSource = "leads" | "students" | "payments" | "applications" | "visas" | "services" | "packages" | "agents";

export type CustomField = {
  key: string;
  label: string;
  selected: boolean;
};
