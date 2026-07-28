import type {
  CompanySettings,
  WorkflowSettings,
  StatusSettings,
  NotificationSettings,
  InvoiceSettings,
  ServiceSettings,
} from "@/types/settings.types";

export const mockCompanySettings: CompanySettings = {
  companyName: "Study Abroad Portal",
  legalName: "Study Abroad Portal Pvt. Ltd.",
  email: "info@studyabroad.com",
  phone: "+1-555-0100",
  address: "123 Education Street",
  city: "Toronto",
  country: "Canada",
  timezone: "America/Toronto",
  currency: "USD",
  website: "https://studyabroad.com",
  logo: "",
  workingHours: [
    { day: "Monday", open: "09:00", close: "18:00", closed: false },
    { day: "Tuesday", open: "09:00", close: "18:00", closed: false },
    { day: "Wednesday", open: "09:00", close: "18:00", closed: false },
    { day: "Thursday", open: "09:00", close: "18:00", closed: false },
    { day: "Friday", open: "09:00", close: "17:00", closed: false },
    { day: "Saturday", open: "10:00", close: "14:00", closed: false },
    { day: "Sunday", open: "", close: "", closed: true },
  ],
};

export const mockWorkflowSettings: WorkflowSettings = {
  leadPipeline: [
    { id: "LS1", name: "New Lead", order: 1, color: "#3B82F6" },
    { id: "LS2", name: "Contacted", order: 2, color: "#8B5CF6" },
    { id: "LS3", name: "Interested", order: 3, color: "#F59E0B" },
    { id: "LS4", name: "Counselling", order: 4, color: "#06B6D4" },
    { id: "LS5", name: "Converted", order: 5, color: "#10B981" },
    { id: "LS6", name: "Lost", order: 6, color: "#EF4444" },
  ],
  applicationPipeline: [
    { id: "AS1", name: "Draft", order: 1, color: "#6B7280" },
    { id: "AS2", name: "Documents Ready", order: 2, color: "#3B82F6" },
    { id: "AS3", name: "Submitted", order: 3, color: "#8B5CF6" },
    { id: "AS4", name: "Under Review", order: 4, color: "#F59E0B" },
    { id: "AS5", name: "Offer Received", order: 5, color: "#10B981" },
    { id: "AS6", name: "Accepted", order: 6, color: "#059669" },
    { id: "AS7", name: "Rejected", order: 7, color: "#EF4444" },
  ],
  visaPipeline: [
    { id: "VS1", name: "Documents Collection", order: 1, color: "#6B7280" },
    { id: "VS2", name: "Application Preparation", order: 2, color: "#3B82F6" },
    { id: "VS3", name: "Submitted", order: 3, color: "#8B5CF6" },
    { id: "VS4", name: "Biometrics", order: 4, color: "#F59E0B" },
    { id: "VS5", name: "Decision Pending", order: 5, color: "#06B6D4" },
    { id: "VS6", name: "Approved", order: 6, color: "#10B981" },
    { id: "VS7", name: "Refused", order: 7, color: "#EF4444" },
  ],
};

export const mockStatusSettings: StatusSettings = {
  leadStatuses: [
    { id: "LS01", label: "New", color: "#3B82F6", category: "lead" },
    { id: "LS02", label: "Contacted", color: "#8B5CF6", category: "lead" },
    { id: "LS03", label: "Interested", color: "#F59E0B", category: "lead" },
    { id: "LS04", label: "Not Interested", color: "#EF4444", category: "lead" },
    { id: "LS05", label: "Converted", color: "#10B981", category: "lead" },
    { id: "LS06", label: "Lost", color: "#6B7280", category: "lead" },
  ],
  applicationStatuses: [
    { id: "AS01", label: "Draft", color: "#6B7280", category: "application" },
    { id: "AS02", label: "Submitted", color: "#3B82F6", category: "application" },
    { id: "AS03", label: "Under Review", color: "#F59E0B", category: "application" },
    { id: "AS04", label: "Offer Received", color: "#10B981", category: "application" },
    { id: "AS05", label: "Rejected", color: "#EF4444", category: "application" },
  ],
  visaStatuses: [
    { id: "VS01", label: "Pending", color: "#F59E0B", category: "visa" },
    { id: "VS02", label: "Submitted", color: "#3B82F6", category: "visa" },
    { id: "VS03", label: "Approved", color: "#10B981", category: "visa" },
    { id: "VS04", label: "Refused", color: "#EF4444", category: "visa" },
    { id: "VS05", label: "On Hold", color: "#6B7280", category: "visa" },
  ],
  paymentStatuses: [
    { id: "PS01", label: "Pending", color: "#F59E0B", category: "payment" },
    { id: "PS02", label: "Partial", color: "#8B5CF6", category: "payment" },
    { id: "PS03", label: "Paid", color: "#10B981", category: "payment" },
    { id: "PS04", label: "Overdue", color: "#EF4444", category: "payment" },
    { id: "PS05", label: "Refunded", color: "#6B7280", category: "payment" },
  ],
};

export const mockNotificationSettings: NotificationSettings = {
  events: [
    { id: "NE01", event: "New Lead Assigned", email: true, sms: true, whatsapp: false, recipients: ["Counsellor"] },
    { id: "NE02", event: "Lead Status Changed", email: true, sms: false, whatsapp: false, recipients: ["Counsellor", "Manager"] },
    { id: "NE03", event: "Application Submitted", email: true, sms: true, whatsapp: true, recipients: ["Student", "Counsellor"] },
    { id: "NE04", event: "Offer Letter Received", email: true, sms: true, whatsapp: true, recipients: ["Student", "Counsellor"] },
    { id: "NE05", event: "Visa Decision", email: true, sms: true, whatsapp: true, recipients: ["Student", "Counsellor", "Manager"] },
    { id: "NE06", event: "Payment Received", email: true, sms: false, whatsapp: false, recipients: ["Student", "Accounts"] },
    { id: "NE07", event: "Payment Overdue", email: true, sms: true, whatsapp: false, recipients: ["Student", "Accounts", "Manager"] },
    { id: "NE08", event: "Task Assigned", email: true, sms: false, whatsapp: false, recipients: ["Assigned User"] },
    { id: "NE09", event: "Task Overdue", email: true, sms: true, whatsapp: false, recipients: ["Assigned User", "Manager"] },
    { id: "NE10", event: "Follow-up Scheduled", email: false, sms: true, whatsapp: true, recipients: ["Assigned User"] },
    { id: "NE11", event: "Follow-up Missed", email: true, sms: true, whatsapp: true, recipients: ["Assigned User", "Manager"] },
    { id: "NE12", event: "Document Verified", email: true, sms: false, whatsapp: false, recipients: ["Student"] },
  ],
};

export const mockInvoiceSettings: InvoiceSettings = {
  prefix: "INV",
  nextNumber: 1013,
  defaultTax: 10,
  taxType: "percentage",
  paymentTerms: "Payment is due within 30 days of invoice date. Late payments may incur a 2% monthly fee.",
  footerNotes: "Thank you for your business. For queries, contact accounts@studyabroad.com",
  currency: "USD",
};

export const mockServiceSettings: ServiceSettings = {
  categories: [
    { id: "SC01", name: "Visa Processing", description: "End-to-end visa application services", serviceCount: 4 },
    { id: "SC02", name: "Application", description: "University application and admission services", serviceCount: 3 },
    { id: "SC03", name: "Test Prep", description: "IELTS, TOEFL, GRE, GMAT preparation", serviceCount: 2 },
    { id: "SC04", name: "Document", description: "Document verification and translation", serviceCount: 3 },
    { id: "SC05", name: "Counselling", description: "Career and education counselling", serviceCount: 2 },
    { id: "SC06", name: "Settlement", description: "Pre-departure and settlement services", serviceCount: 2 },
  ],
  pricingRules: [
    { id: "PR01", name: "Early Bird Discount", type: "Discount", value: 10, appliesTo: "All Services", active: true },
    { id: "PR02", name: "Bundle Discount", type: "Discount", value: 15, appliesTo: "Package Deals", active: true },
    { id: "PR03", name: "Agent Commission", type: "Commission", value: 12, appliesTo: "All Services", active: true },
    { id: "PR04", name: "Student Loyalty Discount", type: "Discount", value: 5, appliesTo: "Returning Students", active: false },
    { id: "PR05", name: "Peak Season Surcharge", type: "Surcharge", value: 8, appliesTo: "Visa Processing", active: false },
  ],
};
