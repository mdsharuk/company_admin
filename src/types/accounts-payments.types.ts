export type InvoiceStatus = "Paid" | "Unpaid" | "Partial" | "Overdue" | "Refunded";
export type RefundStatus = "Pending" | "Approved" | "Rejected" | "Processed";
export type CommissionStatus = "Pending" | "Approved" | "Paid" | "Rejected";

export type Invoice = {
  id: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  serviceName?: string;
  packageName?: string;
  amount: number;
  tax: number;
  totalAmount: number;
  dueDate: string;
  paidAmount: number;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
};

export type Receipt = {
  id: string;
  receiptNumber: string;
  invoiceId: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  amount: number;
  paymentMethod: string;
  paidAt: string;
  notes?: string;
};

export type Refund = {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  originalAmount: number;
  refundAmount: number;
  reason: string;
  status: RefundStatus;
  requestedAt: string;
  processedAt?: string;
};

export type ExpenseCategory = {
  id: string;
  name: string;
  description: string;
  itemCount: number;
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  paidBy: string;
  notes?: string;
};

export type ServiceChargePayment = {
  id: string;
  studentName: string;
  serviceName: string;
  amount: number;
  paidAt: string;
  status: InvoiceStatus;
};

export type PackagePayment = {
  id: string;
  studentName: string;
  packageName: string;
  amount: number;
  paidAt: string;
  status: InvoiceStatus;
};

export type AgentCommission = {
  id: string;
  agentName: string;
  studentName: string;
  invoiceNumber: string;
  commissionRate: number;
  commissionAmount: number;
  invoiceAmount: number;
  status: CommissionStatus;
  createdAt: string;
  approvedAt?: string;
  paidAt?: string;
};
