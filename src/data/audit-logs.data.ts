import type {
  UserActivityLog,
  LeadActivityLog,
  PaymentActivityLog,
  DocumentActivityLog,
  ServicePackageActivityLog,
} from "@/types/audit-logs.types";

export const mockUserActivity: UserActivityLog[] = [
  { id: "UA001", user: "Sarah Khan", action: "Logged In", module: "System", details: "Successful login from Chrome on Windows", dateTime: "2026-07-27T09:00:00", ipAddress: "192.168.1.101" },
  { id: "UA002", user: "Mike Johnson", action: "Updated Profile", module: "User Management", details: "Changed phone number", dateTime: "2026-07-27T08:45:00", ipAddress: "192.168.1.102" },
  { id: "UA003", user: "Emily Brown", action: "Created Lead", module: "Lead Management", details: "Added new lead: Maria Garcia", dateTime: "2026-07-27T08:30:00", ipAddress: "192.168.1.103" },
  { id: "UA004", user: "Sarah Khan", action: "Updated Student", module: "Student Management", details: "Modified Aisha Patel record", dateTime: "2026-07-27T08:15:00", ipAddress: "192.168.1.101" },
  { id: "UA005", user: "David Wilson", action: "Created Invoice", module: "Accounts & Payments", details: "Invoice INV-2026-013 for Raj Kumar", dateTime: "2026-07-27T08:00:00", ipAddress: "192.168.1.104" },
  { id: "UA006", user: "Emily Brown", action: "Uploaded Document", module: "Document Management", details: "Passport copy for Chen Wei", dateTime: "2026-07-27T07:45:00", ipAddress: "192.168.1.103" },
  { id: "UA007", user: "Mike Johnson", action: "Logged Out", module: "System", details: "Session ended", dateTime: "2026-07-26T18:30:00", ipAddress: "192.168.1.102" },
  { id: "UA008", user: "Sarah Khan", action: "Deleted Lead", module: "Lead Management", details: "Removed duplicate lead: Test Lead", dateTime: "2026-07-26T17:00:00", ipAddress: "192.168.1.101" },
  { id: "UA009", user: "Lisa Anderson", action: "Exported Report", module: "Reports & Analytics", details: "Exported Payment Report as Excel", dateTime: "2026-07-26T16:00:00", ipAddress: "192.168.1.105" },
  { id: "UA010", user: "David Wilson", action: "Changed Password", module: "System", details: "Password updated successfully", dateTime: "2026-07-26T15:00:00", ipAddress: "192.168.1.104" },
];

export const mockLeadActivity: LeadActivityLog[] = [
  { id: "LA001", lead: "Maria Garcia", action: "Created", performedBy: "Emily Brown", details: "New lead from Website form", dateTime: "2026-07-27T08:30:00" },
  { id: "LA002", lead: "Lisa Thompson", action: "Status Changed", performedBy: "Sarah Khan", details: "New → Contacted", dateTime: "2026-07-27T08:00:00" },
  { id: "LA003", lead: "Global Edu Partners", action: "Assigned", performedBy: "Mike Johnson", details: "Assigned to Sarah Khan", dateTime: "2026-07-27T07:30:00" },
  { id: "LA004", lead: "Aisha Patel", action: "Converted", performedBy: "Sarah Khan", details: "Lead converted to Student", dateTime: "2026-07-26T16:00:00" },
  { id: "LA005", lead: "Test Lead", action: "Deleted", performedBy: "Sarah Khan", details: "Removed duplicate entry", dateTime: "2026-07-26T15:30:00" },
  { id: "LA006", lead: "Chen Wei", action: "Note Added", performedBy: "Emily Brown", details: "Follow-up scheduled for Jul 28", dateTime: "2026-07-26T14:00:00" },
  { id: "LA007", lead: "Priya Sharma", action: "Status Changed", performedBy: "Mike Johnson", details: "Contacted → Interested", dateTime: "2026-07-26T12:00:00" },
  { id: "LA008", lead: "David Kim", action: "Created", performedBy: "Lisa Anderson", details: "New lead from Referral", dateTime: "2026-07-26T10:00:00" },
];

export const mockPaymentActivity: PaymentActivityLog[] = [
  { id: "PA001", invoicePayment: "INV-2026-010", action: "Payment Received", amount: "$2,500", performedBy: "System", details: "Payment from Ahmed Hassan via Bank Transfer", dateTime: "2026-07-27T08:30:00" },
  { id: "PA002", invoicePayment: "INV-2026-011", action: "Invoice Created", amount: "$2,200", performedBy: "David Wilson", details: "Invoice for David Kim - University Application", dateTime: "2026-07-27T08:00:00" },
  { id: "PA003", invoicePayment: "INV-2026-008", action: "Partial Payment", amount: "$1,000", performedBy: "System", details: "Partial payment from Chen Wei", dateTime: "2026-07-26T16:00:00" },
  { id: "PA004", invoicePayment: "INV-2026-007", action: "Payment Received", amount: "$3,200", performedBy: "System", details: "Full payment from Sarah O'Connor", dateTime: "2026-07-26T14:00:00" },
  { id: "PA005", invoicePayment: "INV-2026-005", action: "Invoice Overdue", amount: "$4,200", performedBy: "System", details: "Invoice for Fatima Al-Hassan is overdue", dateTime: "2026-07-26T10:00:00" },
  { id: "PA006", invoicePayment: "INV-2026-009", action: "Refund Processed", amount: "$500", performedBy: "Mike Johnson", details: "Refund for cancelled service", dateTime: "2026-07-25T15:00:00" },
];

export const mockDocumentActivity: DocumentActivityLog[] = [
  { id: "DA001", document: "Aisha Patel - Passport", action: "Upload", performedBy: "Emily Brown", details: "Passport copy uploaded", dateTime: "2026-07-27T09:00:00" },
  { id: "DA002", document: "Chen Wei - Passport", action: "Verify", performedBy: "Sarah Khan", details: "Document verified - all details match", dateTime: "2026-07-27T08:30:00" },
  { id: "DA003", document: "James Wilson - SOP", action: "Upload", performedBy: "Mike Johnson", details: "SOP v2 uploaded for review", dateTime: "2026-07-27T08:00:00" },
  { id: "DA004", document: "Fatima Al-Hassan - IELTS", action: "Reject", performedBy: "Sarah Khan", details: "Score below minimum requirement", dateTime: "2026-07-26T16:00:00" },
  { id: "DA005", document: "Raj Kumar - Financial Docs", action: "Upload", performedBy: "Emily Brown", details: "Bank statement and sponsor letter", dateTime: "2026-07-26T14:00:00" },
  { id: "DA006", document: "Test Document", action: "Delete", performedBy: "David Wilson", details: "Removed uploaded in error", dateTime: "2026-07-26T12:00:00" },
  { id: "DA007", document: "Sarah O'Connor - Offer Letter", action: "Verify", performedBy: "Mike Johnson", details: "Offer letter verified from University of Melbourne", dateTime: "2026-07-26T10:00:00" },
  { id: "DA008", document: "Priya Sharma - Visa", action: "Upload", performedBy: "Emily Brown", details: "Visa copy uploaded", dateTime: "2026-07-25T15:00:00" },
];

export const mockServicePackageActivity: ServicePackageActivityLog[] = [
  { id: "SPA001", servicePackage: "Visa Processing", action: "Price Updated", performedBy: "Admin", details: "Price changed from $2,800 to $3,000", dateTime: "2026-07-27T09:00:00" },
  { id: "SPA002", servicePackage: "Canada Study Package", action: "Created", performedBy: "Admin", details: "New premium package added", dateTime: "2026-07-27T08:00:00" },
  { id: "SPA003", servicePackage: "IELTS Coaching", action: "Assigned", performedBy: "Sarah Khan", details: "Assigned to Aisha Patel", dateTime: "2026-07-26T16:00:00" },
  { id: "SPA004", servicePackage: "SOP Writing", action: "Status Updated", performedBy: "Mike Johnson", details: "Marked as completed for James Wilson", dateTime: "2026-07-26T14:00:00" },
  { id: "SPA005", servicePackage: "Australia Study Package", action: "Discount Applied", performedBy: "Admin", details: "10% early bird discount enabled", dateTime: "2026-07-26T12:00:00" },
  { id: "SPA006", servicePackage: "Document Verification", action: "Deactivated", performedBy: "Admin", details: "Temporarily unavailable", dateTime: "2026-07-25T10:00:00" },
];
