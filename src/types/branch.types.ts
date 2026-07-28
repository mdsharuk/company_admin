// ============================================================================
// types/branch.types.ts - Branch Management Type Definitions
// ============================================================================

export interface Branch {
  id: string;
  name: string;
  location: string;
  address: string;
  city: string;
  country: string;
  contactNumber: string;
  manager: string;
  managerId: string;
  openingDate: string;
  status: "Active" | "Inactive";
  totalUsers: number;
  totalLeads: number;
  totalStudents: number;
  totalApplications: number;
  revenue: number;
  createdAt: string;
  updatedAt: string;
}

export interface BranchUser {
  id: string;
  userId: string;
  userName: string;
  role: string;
  status: "Active" | "Inactive" | "Suspended";
  lastLogin: string;
  branchId: string;
  branchName: string;
  email: string;
  phone?: string;
}

export interface BranchPerformance {
  branchId: string;
  branchName: string;
  leads: number;
  students: number;
  applications: number;
  revenue: number;
  conversionRate: number;
  growthRate: number;
}

export type BranchFilterStatus = "All" | "Active" | "Inactive";
export type BranchUserFilterStatus = "All" | "Active" | "Inactive" | "Suspended";
export type PerformanceMetric = "leads" | "students" | "applications" | "revenue";
