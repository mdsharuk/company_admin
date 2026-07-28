import type {
  Invoice, Receipt, Refund, Expense, ExpenseCategory, ServiceChargePayment, PackagePayment, AgentCommission,
} from "@/types/accounts-payments.types";

export const mockInvoices: Invoice[] = [
  { id: "INV001", invoiceNumber: "INV-2026-001", studentId: "STU001", studentName: "Aisha Patel", serviceName: "Visa Application Assistance", amount: 250, tax: 25, totalAmount: 275, dueDate: "2026-07-15", paidAmount: 275, status: "Paid", createdAt: "2026-06-15" },
  { id: "INV002", invoiceNumber: "INV-2026-002", studentId: "STU002", studentName: "James Wilson", packageName: "Canada Study Package", amount: 800, tax: 80, totalAmount: 880, dueDate: "2026-07-20", paidAmount: 0, status: "Unpaid", createdAt: "2026-06-20" },
  { id: "INV003", invoiceNumber: "INV-2026-003", studentId: "STU003", studentName: "Fatima Al-Hassan", serviceName: "University Application", amount: 300, tax: 30, totalAmount: 330, dueDate: "2026-07-10", paidAmount: 150, status: "Partial", createdAt: "2026-06-10" },
  { id: "INV004", invoiceNumber: "INV-2026-004", studentId: "STU004", studentName: "Raj Kumar", serviceName: "SOP Writing", amount: 150, tax: 0, totalAmount: 150, dueDate: "2026-06-30", paidAmount: 0, status: "Overdue", createdAt: "2026-06-01" },
  { id: "INV005", invoiceNumber: "INV-2026-005", studentId: "STU005", studentName: "Maria Garcia", packageName: "Australia Study Package", amount: 950, tax: 95, totalAmount: 1045, dueDate: "2026-07-25", paidAmount: 1045, status: "Paid", createdAt: "2026-06-25" },
  { id: "INV006", invoiceNumber: "INV-2026-006", studentId: "STU001", studentName: "Aisha Patel", serviceName: "IELTS Preparation", amount: 500, tax: 50, totalAmount: 550, dueDate: "2026-08-01", paidAmount: 550, status: "Paid", createdAt: "2026-07-01" },
  { id: "INV007", invoiceNumber: "INV-2026-007", studentId: "STU006", studentName: "Chen Wei", serviceName: "Accommodation Booking", amount: 100, tax: 0, totalAmount: 100, dueDate: "2026-07-18", paidAmount: 0, status: "Unpaid", createdAt: "2026-06-18" },
  { id: "INV008", invoiceNumber: "INV-2026-008", studentId: "STU007", studentName: "Sarah O'Connor", packageName: "UK Premium Package", amount: 1200, tax: 120, totalAmount: 1320, dueDate: "2026-07-30", paidAmount: 660, status: "Partial", createdAt: "2026-06-30" },
  { id: "INV009", invoiceNumber: "INV-2026-009", studentId: "STU002", studentName: "James Wilson", serviceName: "Airport Pickup", amount: 75, tax: 7.5, totalAmount: 82.5, dueDate: "2026-08-05", paidAmount: 0, status: "Unpaid", createdAt: "2026-07-05" },
  { id: "INV010", invoiceNumber: "INV-2026-010", studentId: "STU008", studentName: "Ahmed Hassan", serviceName: "Visa Application Assistance", amount: 250, tax: 25, totalAmount: 275, dueDate: "2026-07-28", paidAmount: 275, status: "Paid", createdAt: "2026-06-28" },
  { id: "INV011", invoiceNumber: "INV-2026-011", studentId: "STU003", studentName: "Fatima Al-Hassan", serviceName: "IELTS Preparation", amount: 500, tax: 50, totalAmount: 550, dueDate: "2026-06-25", paidAmount: 0, status: "Overdue", createdAt: "2026-05-25" },
  { id: "INV012", invoiceNumber: "INV-2026-012", studentId: "STU009", studentName: "Lisa Thompson", serviceName: "University Application", amount: 300, tax: 30, totalAmount: 330, dueDate: "2026-08-10", paidAmount: 330, status: "Paid", createdAt: "2026-07-10" },
  { id: "INV013", invoiceNumber: "INV-2026-013", studentId: "STU010", studentName: "David Kim", serviceName: "SOP Writing", amount: 150, tax: 0, totalAmount: 150, dueDate: "2026-08-15", paidAmount: 0, status: "Unpaid", createdAt: "2026-07-15" },
  { id: "INV014", invoiceNumber: "INV-2026-014", studentId: "STU004", studentName: "Raj Kumar", packageName: "Canada Study Package", amount: 800, tax: 80, totalAmount: 880, dueDate: "2026-08-20", paidAmount: 440, status: "Partial", createdAt: "2026-07-20" },
  { id: "INV015", invoiceNumber: "INV-2026-015", studentId: "STU005", studentName: "Maria Garcia", serviceName: "Visa Application Assistance", amount: 250, tax: 25, totalAmount: 275, dueDate: "2026-08-25", paidAmount: 275, status: "Paid", createdAt: "2026-07-25" },
  { id: "INV016", invoiceNumber: "INV-2026-016", studentId: "STU011", studentName: "Omar Farooq", serviceName: "Accommodation Booking", amount: 100, tax: 0, totalAmount: 100, dueDate: "2026-07-22", paidAmount: 100, status: "Paid", createdAt: "2026-06-22" },
  { id: "INV017", invoiceNumber: "INV-2026-017", studentId: "STU006", studentName: "Chen Wei", packageName: "UK Premium Package", amount: 1200, tax: 120, totalAmount: 1320, dueDate: "2026-09-01", paidAmount: 0, status: "Unpaid", createdAt: "2026-08-01" },
  { id: "INV018", invoiceNumber: "INV-2026-018", studentId: "STU012", studentName: "Priya Sharma", serviceName: "IELTS Preparation", amount: 500, tax: 50, totalAmount: 550, dueDate: "2026-08-12", paidAmount: 550, status: "Paid", createdAt: "2026-07-12" },
  { id: "INV019", invoiceNumber: "INV-2026-019", studentId: "STU007", studentName: "Sarah O'Connor", serviceName: "Airport Pickup", amount: 75, tax: 7.5, totalAmount: 82.5, dueDate: "2026-06-20", paidAmount: 82.5, status: "Paid", createdAt: "2026-05-20" },
  { id: "INV020", invoiceNumber: "INV-2026-020", studentId: "STU009", studentName: "Lisa Thompson", serviceName: "SOP Writing", amount: 150, tax: 0, totalAmount: 150, dueDate: "2026-08-30", paidAmount: 0, status: "Refunded", createdAt: "2026-07-30" },
];

export const mockReceipts: Receipt[] = [
  { id: "RCT001", receiptNumber: "RCT-2026-001", invoiceId: "INV001", invoiceNumber: "INV-2026-001", studentId: "STU001", studentName: "Aisha Patel", amount: 275, paymentMethod: "Credit Card", paidAt: "2026-06-15" },
  { id: "RCT002", receiptNumber: "RCT-2026-002", invoiceId: "INV005", invoiceNumber: "INV-2026-005", studentId: "STU005", studentName: "Maria Garcia", amount: 1045, paymentMethod: "Bank Transfer", paidAt: "2026-06-25" },
  { id: "RCT003", receiptNumber: "RCT-2026-003", invoiceId: "INV006", invoiceNumber: "INV-2026-006", studentId: "STU001", studentName: "Aisha Patel", amount: 550, paymentMethod: "Credit Card", paidAt: "2026-07-01" },
  { id: "RCT004", receiptNumber: "RCT-2026-004", invoiceId: "INV010", invoiceNumber: "INV-2026-010", studentId: "STU008", studentName: "Ahmed Hassan", amount: 275, paymentMethod: "Cash", paidAt: "2026-06-28" },
  { id: "RCT005", receiptNumber: "RCT-2026-005", invoiceId: "INV012", invoiceNumber: "INV-2026-012", studentId: "STU009", studentName: "Lisa Thompson", amount: 330, paymentMethod: "Bank Transfer", paidAt: "2026-07-10" },
  { id: "RCT006", receiptNumber: "RCT-2026-006", invoiceId: "INV015", invoiceNumber: "INV-2026-015", studentId: "STU005", studentName: "Maria Garcia", amount: 275, paymentMethod: "Credit Card", paidAt: "2026-07-25" },
  { id: "RCT007", receiptNumber: "RCT-2026-007", invoiceId: "INV016", invoiceNumber: "INV-2026-016", studentId: "STU011", studentName: "Omar Farooq", amount: 100, paymentMethod: "Cash", paidAt: "2026-06-22" },
  { id: "RCT008", receiptNumber: "RCT-2026-008", invoiceId: "INV018", invoiceNumber: "INV-2026-018", studentId: "STU012", studentName: "Priya Sharma", amount: 550, paymentMethod: "Bank Transfer", paidAt: "2026-07-12" },
  { id: "RCT009", receiptNumber: "RCT-2026-009", invoiceId: "INV019", invoiceNumber: "INV-2026-019", studentId: "STU007", studentName: "Sarah O'Connor", amount: 82.5, paymentMethod: "Credit Card", paidAt: "2026-05-20" },
  { id: "RCT010", receiptNumber: "RCT-2026-010", invoiceId: "INV003", invoiceNumber: "INV-2026-003", studentId: "STU003", studentName: "Fatima Al-Hassan", amount: 150, paymentMethod: "Bank Transfer", paidAt: "2026-06-12" },
  { id: "RCT011", receiptNumber: "RCT-2026-011", invoiceId: "INV008", invoiceNumber: "INV-2026-008", studentId: "STU007", studentName: "Sarah O'Connor", amount: 660, paymentMethod: "Credit Card", paidAt: "2026-07-05" },
  { id: "RCT012", receiptNumber: "RCT-2026-012", invoiceId: "INV014", invoiceNumber: "INV-2026-014", studentId: "STU004", studentName: "Raj Kumar", amount: 440, paymentMethod: "Bank Transfer", paidAt: "2026-07-22" },
];

export const mockRefunds: Refund[] = [
  { id: "REF001", invoiceId: "INV020", invoiceNumber: "INV-2026-020", studentId: "STU009", studentName: "Lisa Thompson", originalAmount: 150, refundAmount: 150, reason: "Service not delivered — counsellor unavailable", status: "Processed", requestedAt: "2026-08-01", processedAt: "2026-08-03" },
  { id: "REF002", invoiceId: "INV011", invoiceNumber: "INV-2026-011", studentId: "STU003", studentName: "Fatima Al-Hassan", originalAmount: 550, refundAmount: 275, reason: "Partial refund — course rescheduled", status: "Pending", requestedAt: "2026-08-05" },
  { id: "REF003", invoiceId: "INV004", invoiceNumber: "INV-2026-004", studentId: "STU004", studentName: "Raj Kumar", originalAmount: 150, refundAmount: 150, reason: "Duplicate payment made in error", status: "Approved", requestedAt: "2026-08-02", processedAt: "2026-08-04" },
  { id: "REF004", invoiceId: "INV009", invoiceNumber: "INV-2026-009", studentId: "STU002", studentName: "James Wilson", originalAmount: 82.5, refundAmount: 82.5, reason: "Airport pickup cancelled within 24 hours", status: "Rejected", requestedAt: "2026-08-06" },
  { id: "REF005", invoiceId: "INV013", invoiceNumber: "INV-2026-013", studentId: "STU010", studentName: "David Kim", originalAmount: 150, refundAmount: 75, reason: "Partial refund — SOP revision only, not full rewrite", status: "Pending", requestedAt: "2026-08-07" },
];

export const mockExpenses: Expense[] = [
  { id: "EXP001", description: "Office rent — July 2026", amount: 2500, category: "Rent & Utilities", date: "2026-07-01", paidBy: "Finance Dept" },
  { id: "EXP002", description: "Team lunch — client meeting", amount: 180, category: "Food & Entertainment", date: "2026-07-03", paidBy: "Sarah Khan" },
  { id: "EXP003", description: "Printer paper and ink", amount: 65, category: "Office Supplies", date: "2026-07-05", paidBy: "Admin" },
  { id: "EXP004", description: "Internet service — July", amount: 120, category: "Rent & Utilities", date: "2026-07-01", paidBy: "Finance Dept" },
  { id: "EXP005", description: "Staff training workshop", amount: 450, category: "Training & Development", date: "2026-07-08", paidBy: "HR Dept" },
  { id: "EXP006", description: "Google Ads campaign", amount: 800, category: "Marketing", date: "2026-07-10", paidBy: "Marketing Team" },
  { id: "EXP007", description: "Client transport — airport pickup", amount: 75, category: "Travel & Transport", date: "2026-07-12", paidBy: "Mike Johnson" },
  { id: "EXP008", description: "Software license renewal", amount: 300, category: "Software & Tools", date: "2026-07-15", paidBy: "IT Dept" },
  { id: "EXP009", description: "Electricity bill — July", amount: 200, category: "Rent & Utilities", date: "2026-07-18", paidBy: "Finance Dept" },
  { id: "EXP010", description: "Stationery and form printing", amount: 40, category: "Office Supplies", date: "2026-07-20", paidBy: "Admin" },
  { id: "EXP011", description: "Social media ad — Facebook", amount: 350, category: "Marketing", date: "2026-07-22", paidBy: "Marketing Team" },
  { id: "EXP012", description: "Staff performance bonuses", amount: 1200, category: "Salaries & Bonuses", date: "2026-07-25", paidBy: "Finance Dept" },
];

export const mockExpenseCategories: ExpenseCategory[] = [
  { id: "EC001", name: "Rent & Utilities", description: "Office rent, electricity, water, internet", itemCount: 3 },
  { id: "EC002", name: "Food & Entertainment", description: "Client meetings, team meals, events", itemCount: 2 },
  { id: "EC003", name: "Office Supplies", description: "Stationery, printer supplies, furniture", itemCount: 2 },
  { id: "EC004", name: "Marketing", description: "Online ads, campaigns, promotional materials", itemCount: 2 },
  { id: "EC005", name: "Travel & Transport", description: "Client transport, staff travel, fuel", itemCount: 1 },
  { id: "EC006", name: "Software & Tools", description: "Software licenses, tool subscriptions", itemCount: 1 },
  { id: "EC007", name: "Training & Development", description: "Staff training, workshops, certifications", itemCount: 1 },
  { id: "EC008", name: "Salaries & Bonuses", description: "Staff salaries, bonuses, commissions", itemCount: 1 },
];

export const mockServiceChargePayments: ServiceChargePayment[] = [
  { id: "SCP001", studentName: "Aisha Patel", serviceName: "Visa Application Assistance", amount: 275, paidAt: "2026-06-15", status: "Paid" },
  { id: "SCP002", studentName: "Aisha Patel", serviceName: "IELTS Preparation", amount: 550, paidAt: "2026-07-01", status: "Paid" },
  { id: "SCP003", studentName: "Ahmed Hassan", serviceName: "Visa Application Assistance", amount: 275, paidAt: "2026-06-28", status: "Paid" },
  { id: "SCP004", studentName: "Lisa Thompson", serviceName: "University Application", amount: 330, paidAt: "2026-07-10", status: "Paid" },
  { id: "SCP005", studentName: "Maria Garcia", serviceName: "Visa Application Assistance", amount: 275, paidAt: "2026-07-25", status: "Paid" },
  { id: "SCP006", studentName: "Omar Farooq", serviceName: "Accommodation Booking", amount: 100, paidAt: "2026-06-22", status: "Paid" },
  { id: "SCP007", studentName: "Priya Sharma", serviceName: "IELTS Preparation", amount: 550, paidAt: "2026-07-12", status: "Paid" },
  { id: "SCP008", studentName: "Sarah O'Connor", serviceName: "Airport Pickup", amount: 82.5, paidAt: "2026-05-20", status: "Paid" },
  { id: "SCP009", studentName: "Fatima Al-Hassan", serviceName: "University Application", amount: 150, paidAt: "2026-06-12", status: "Partial" },
  { id: "SCP010", studentName: "Chen Wei", serviceName: "Accommodation Booking", amount: 100, paidAt: "2026-07-18", status: "Unpaid" },
];

export const mockPackagePayments: PackagePayment[] = [
  { id: "PKG001", studentName: "Maria Garcia", packageName: "Australia Study Package", amount: 1045, paidAt: "2026-06-25", status: "Paid" },
  { id: "PKG002", studentName: "Sarah O'Connor", packageName: "UK Premium Package", amount: 660, paidAt: "2026-07-05", status: "Partial" },
  { id: "PKG003", studentName: "James Wilson", packageName: "Canada Study Package", amount: 0, paidAt: "", status: "Unpaid" },
  { id: "PKG004", studentName: "Raj Kumar", packageName: "Canada Study Package", amount: 440, paidAt: "2026-07-22", status: "Partial" },
  { id: "PKG005", studentName: "Chen Wei", packageName: "UK Premium Package", amount: 0, paidAt: "", status: "Unpaid" },
  { id: "PKG006", studentName: "Lisa Thompson", packageName: "Australia Study Package", amount: 1045, paidAt: "2026-07-15", status: "Paid" },
];

export const mockAgentCommissions: AgentCommission[] = [
  { id: "COM001", agentName: "Global Edu Partners", studentName: "Aisha Patel", invoiceNumber: "INV-2026-001", commissionRate: 10, commissionAmount: 27.5, invoiceAmount: 275, status: "Paid", createdAt: "2026-06-15", approvedAt: "2026-06-17", paidAt: "2026-06-20" },
  { id: "COM002", agentName: "Study Abroad Inc", studentName: "James Wilson", invoiceNumber: "INV-2026-002", commissionRate: 12, commissionAmount: 105.6, invoiceAmount: 880, status: "Approved", createdAt: "2026-06-20", approvedAt: "2026-06-22" },
  { id: "COM003", agentName: "Global Edu Partners", studentName: "Maria Garcia", invoiceNumber: "INV-2026-005", commissionRate: 10, commissionAmount: 104.5, invoiceAmount: 1045, status: "Paid", createdAt: "2026-06-25", approvedAt: "2026-06-27", paidAt: "2026-06-30" },
  { id: "COM004", agentName: "International Students Ltd", studentName: "Ahmed Hassan", invoiceNumber: "INV-2026-010", commissionRate: 8, commissionAmount: 22, invoiceAmount: 275, status: "Pending", createdAt: "2026-06-28" },
  { id: "COM005", agentName: "Study Abroad Inc", studentName: "Lisa Thompson", invoiceNumber: "INV-2026-012", commissionRate: 12, commissionAmount: 39.6, invoiceAmount: 330, status: "Pending", createdAt: "2026-07-10" },
  { id: "COM006", agentName: "Global Edu Partners", studentName: "Priya Sharma", invoiceNumber: "INV-2026-018", commissionRate: 10, commissionAmount: 55, invoiceAmount: 550, status: "Approved", createdAt: "2026-07-12", approvedAt: "2026-07-14" },
  { id: "COM007", agentName: "International Students Ltd", studentName: "Omar Farooq", invoiceNumber: "INV-2026-016", commissionRate: 8, commissionAmount: 8, invoiceAmount: 100, status: "Paid", createdAt: "2026-06-22", approvedAt: "2026-06-24", paidAt: "2026-06-28" },
  { id: "COM008", agentName: "Study Abroad Inc", studentName: "Raj Kumar", invoiceNumber: "INV-2026-014", commissionRate: 12, commissionAmount: 105.6, invoiceAmount: 880, status: "Pending", createdAt: "2026-07-20" },
  { id: "COM009", agentName: "Global Edu Partners", studentName: "Sarah O'Connor", invoiceNumber: "INV-2026-008", commissionRate: 10, commissionAmount: 132, invoiceAmount: 1320, status: "Rejected", createdAt: "2026-06-30" },
  { id: "COM010", agentName: "International Students Ltd", studentName: "Chen Wei", invoiceNumber: "INV-2026-017", commissionRate: 8, commissionAmount: 105.6, invoiceAmount: 1320, status: "Pending", createdAt: "2026-08-01" },
];

export const mockDashboardStats = {
  totalRevenue: 7890,
  totalPaid: 5577.5,
  totalDue: 2802.5,
  totalExpense: 6280,
  revenueChange: "+12.5%",
  paidChange: "+8.3%",
  dueChange: "-5.2%",
  expenseChange: "+3.1%",
};

export const mockRevenueTrend = [
  { label: "Jan", values: [4200, 3100] },
  { label: "Feb", values: [5100, 3800] },
  { label: "Mar", values: [4800, 3200] },
  { label: "Apr", values: [6200, 4500] },
  { label: "May", values: [5500, 3900] },
  { label: "Jun", values: [7100, 4800] },
  { label: "Jul", values: [7890, 5577] },
];
