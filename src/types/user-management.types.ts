// ============================================================================
// types/user-management.types.ts - User Management Type Definitions
// ============================================================================

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  branch: string;
  branchId: string;
  status: "Active" | "Inactive" | "Suspended";
  lastLogin: string;
  profilePhoto?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

export interface UserActivity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  timestamp: string;
}

export interface DeactivatedUser {
  id: string;
  userId: string;
  userName: string;
  email: string;
  role: string;
  deactivatedDate: string;
  deactivatedBy: string;
  reason?: string;
}

export type UserFilterStatus = "All" | "Active" | "Inactive" | "Suspended";
export type UserFilterRole = "All" | string;
export type UserFilterBranch = "All" | string;
