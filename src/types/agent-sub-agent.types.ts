export type AgentStatus = "Active" | "Inactive" | "Suspended";
export type CommissionStatus = "Pending" | "Approved" | "Paid" | "Rejected";
export type LeadStatus = "New" | "Contacted" | "Converted" | "Lost";
export type StudentStatus = "Enrolled" | "Dropped" | "Completed";

export type Agent = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  commissionRate: number;
  assignedRegion: string;
  totalLeads: number;
  totalStudents: number;
  commissionEarned: number;
  status: AgentStatus;
  createdAt: string;
};

export type SubAgent = {
  id: string;
  agentId: string;
  agentName: string;
  name: string;
  email: string;
  phone: string;
  commissionRate: number;
  totalLeads: number;
  totalStudents: number;
  commissionEarned: number;
  status: AgentStatus;
  createdAt: string;
};

export type AgentLead = {
  id: string;
  agentId: string;
  agentName: string;
  leadName: string;
  email: string;
  phone: string;
  country: string;
  course: string;
  status: LeadStatus;
  submittedAt: string;
};

export type AgentStudent = {
  id: string;
  agentId: string;
  agentName: string;
  studentName: string;
  email: string;
  phone: string;
  course: string;
  country: string;
  enrolledAt: string;
};

export type AgentCommission = {
  id: string;
  agentId: string;
  agentName: string;
  studentName: string;
  invoiceNumber: string;
  commissionAmount: number;
  status: CommissionStatus;
  createdAt: string;
  approvedAt?: string;
  paidAt?: string;
};
