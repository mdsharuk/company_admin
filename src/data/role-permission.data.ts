// ============================================================================
// data/role-permission.data.ts - Mock Data for Role & Permission
// ============================================================================

import type { Role, RolePermission, MenuAccess, MenuItem } from "@/types/role-permission.types";

export const mockRoles: Role[] = [
  { id: "ROLE-001", name: "Admin", description: "Full system access with all permissions", type: "Default", userCount: 3, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-002", name: "Branch Manager", description: "Manages branch operations and staff", type: "Default", userCount: 6, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-003", name: "Senior Counsellor", description: "Senior level counselling access", type: "Default", userCount: 4, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-004", name: "Counsellor", description: "Standard counselling access", type: "Default", userCount: 8, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-005", name: "Junior Counsellor", description: "Limited counselling access", type: "Default", userCount: 2, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-006", name: "Marketing Executive", description: "Marketing and campaign management", type: "Default", userCount: 3, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-007", name: "Viewer", description: "Read-only access to all modules", type: "Default", userCount: 1, createdAt: "2020-01-01T00:00:00Z" },
  { id: "ROLE-008", name: "Visa Specialist", description: "Custom role for visa processing", type: "Custom", userCount: 2, createdAt: "2023-06-15T00:00:00Z" },
  { id: "ROLE-009", name: "Document Manager", description: "Custom role for document handling", type: "Custom", userCount: 1, createdAt: "2023-08-20T00:00:00Z" },
  { id: "ROLE-010", name: "Branch Admin", description: "Manages a specific branch with branch-level access", type: "Default", userCount: 6, createdAt: "2024-01-01T00:00:00Z" },
];

export const modules = [
  "Lead Management",
  "Student Management",
  "Application / Admission",
  "Visa Processing",
  "Document Management",
  "Counselling",
  "Call Center",
  "Marketing",
  "Accounts & Payments",
  "Reports / Analytics",
  "User Management",
  "Branch Management",
  "Role & Permission",
  "Settings",
];

export const actions = ["View", "Add", "Edit", "Delete"];

export const mockRolePermissions: RolePermission[] = [
  {
    roleId: "ROLE-001",
    roleName: "Admin",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: true,
      add: true,
      edit: true,
      delete: true,
    })),
  },
  {
    roleId: "ROLE-002",
    roleName: "Branch Manager",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: true,
      add: !["Settings", "Role & Permission", "User Management"].includes(mod),
      edit: !["Settings", "Role & Permission"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-003",
    roleName: "Senior Counsellor",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Lead Management", "Student Management", "Application / Admission", "Visa Processing", "Document Management", "Counselling", "Call Center"].includes(mod),
      add: ["Lead Management", "Student Management", "Application / Admission", "Document Management", "Counselling"].includes(mod),
      edit: ["Lead Management", "Student Management", "Application / Admission", "Document Management"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-004",
    roleName: "Counsellor",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Lead Management", "Student Management", "Application / Admission", "Document Management", "Counselling"].includes(mod),
      add: ["Lead Management", "Student Management", "Counselling"].includes(mod),
      edit: ["Lead Management", "Student Management"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-005",
    roleName: "Junior Counsellor",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Lead Management", "Student Management", "Counselling"].includes(mod),
      add: ["Lead Management", "Counsellor"].includes(mod),
      edit: false,
      delete: false,
    })),
  },
  {
    roleId: "ROLE-006",
    roleName: "Marketing Executive",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Lead Management", "Marketing", "Reports / Analytics"].includes(mod),
      add: ["Lead Management", "Marketing"].includes(mod),
      edit: ["Marketing"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-007",
    roleName: "Viewer",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: true,
      add: false,
      edit: false,
      delete: false,
    })),
  },
  {
    roleId: "ROLE-008",
    roleName: "Visa Specialist",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Student Management", "Application / Admission", "Visa Processing", "Document Management"].includes(mod),
      add: false,
      edit: ["Visa Processing", "Document Management"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-009",
    roleName: "Document Manager",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Student Management", "Application / Admission", "Document Management"].includes(mod),
      add: ["Document Management"].includes(mod),
      edit: ["Document Management"].includes(mod),
      delete: false,
    })),
  },
  {
    roleId: "ROLE-010",
    roleName: "Branch Admin",
    permissions: modules.map((mod) => ({
      id: `PERM-${mod.replace(/\s+/g, "-").toLowerCase()}`,
      module: mod,
      action: "all",
      view: ["Lead Management", "Student Management", "Application / Admission", "Visa Processing", "Document Management", "Counselling", "Call Center", "Accounts & Payments", "Reports / Analytics", "Branch Management"].includes(mod),
      add: ["Lead Management", "Student Management", "Counselling", "Call Center", "User Management"].includes(mod),
      edit: ["Lead Management", "Student Management", "Counselling", "Call Center", "Branch Management"].includes(mod),
      delete: false,
    })),
  },
];

export const sidebarMenuItems: MenuItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard", path: "/dashboard" },
  { id: "company-profile", label: "Company Profile", icon: "Building2", path: "/company-admin/company-profile", children: [
    { id: "company-information", label: "Company Information", icon: "Info", path: "/company-admin/company-profile/company-information" },
    { id: "business-settings", label: "Business Settings", icon: "Settings", path: "/company-admin/company-profile/business-settings" },
    { id: "contact-details", label: "Contact Details", icon: "Phone", path: "/company-admin/company-profile/contact-details" },
    { id: "logo-branding", label: "Logo & Branding", icon: "Palette", path: "/company-admin/company-profile/logo-branding" },
  ]},
  { id: "branch-management", label: "Branch Management", icon: "GitBranch", path: "/company-admin/branch-management", children: [
    { id: "all-branches", label: "All Branches", icon: "Building", path: "/company-admin/branch-management/all-branches" },
    { id: "add-new-branch", label: "Add New Branch", icon: "Plus", path: "/company-admin/branch-management/add-new-branch" },
    { id: "branch-users", label: "Branch Users", icon: "Users", path: "/company-admin/branch-management/branch-users" },
    { id: "branch-performance", label: "Branch Performance", icon: "BarChart", path: "/company-admin/branch-management/branch-performance" },
  ]},
  { id: "user-management", label: "User Management", icon: "Users", path: "/company-admin/user-management", children: [
    { id: "all-users", label: "All Users", icon: "List", path: "/company-admin/user-management/all-users" },
    { id: "add-new-user", label: "Add New User", icon: "UserPlus", path: "/company-admin/user-management/add-new-user" },
    { id: "role-assignment", label: "Role Assignment", icon: "Shield", path: "/company-admin/user-management/role-assignment" },
    { id: "user-activity", label: "User Activity", icon: "Activity", path: "/company-admin/user-management/user-activity" },
    { id: "deactivated-users", label: "Deactivated Users", icon: "UserX", path: "/company-admin/user-management/deactivated-users" },
  ]},
  { id: "role-permission", label: "Role & Permission", icon: "Shield", path: "/company-admin/role-permission", children: [
    { id: "role-list", label: "Role List", icon: "List", path: "/company-admin/role-permission/role-list" },
    { id: "permission-matrix", label: "Permission Matrix", icon: "Grid", path: "/company-admin/role-permission/permission-matrix" },
    { id: "custom-permission", label: "Custom Permission", icon: "Settings", path: "/company-admin/role-permission/custom-permission" },
    { id: "menu-access-control", label: "Menu Access Control", icon: "Menu", path: "/company-admin/role-permission/menu-access-control" },
  ]},
  { id: "lead-management", label: "Lead Management", icon: "Users", path: "/company-admin/lead-management" },
  { id: "call-center", label: "Call Center", icon: "Phone", path: "/company-admin/call-center" },
  { id: "counselling", label: "Counselling", icon: "MessageSquare", path: "/company-admin/counselling" },
  { id: "student-management", label: "Student Management", icon: "GraduationCap", path: "/company-admin/student-management" },
  { id: "services-products-packages", label: "Services, Products & Packages", icon: "Package", path: "/company-admin/services-products-packages" },
  { id: "student-service-assignment", label: "Student Service Assignment", icon: "ClipboardList", path: "/company-admin/student-service-assignment" },
  { id: "application-admission", label: "Application / Admission", icon: "FileText", path: "/company-admin/application-admission" },
  { id: "visa-processing", label: "Visa Processing", icon: "Globe", path: "/company-admin/visa-processing" },
  { id: "document-management", label: "Document Management", icon: "FolderOpen", path: "/company-admin/document-management" },
  { id: "accounts-payments", label: "Accounts & Payments", icon: "DollarSign", path: "/company-admin/accounts-payments" },
  { id: "reports-analytics", label: "Reports / Analytics", icon: "BarChart3", path: "/company-admin/reports-analytics" },
  { id: "settings", label: "Settings", icon: "Settings", path: "/company-admin/settings" },
];

export const mockMenuAccess: MenuAccess[] = [
  { roleId: "ROLE-001", roleName: "Admin", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, true])) },
  { roleId: "ROLE-002", roleName: "Branch Manager", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, !["settings", "reports-analytics"].includes(m.id)])) },
  { roleId: "ROLE-003", roleName: "Senior Counsellor", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "lead-management", "student-management", "application-admission", "visa-processing", "document-management", "counselling", "call-center"].includes(m.id)])) },
  { roleId: "ROLE-004", roleName: "Counsellor", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "lead-management", "student-management", "counselling"].includes(m.id)])) },
  { roleId: "ROLE-005", roleName: "Junior Counsellor", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "lead-management", "student-management"].includes(m.id)])) },
  { roleId: "ROLE-006", roleName: "Marketing Executive", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "lead-management", "reports-analytics"].includes(m.id)])) },
  { roleId: "ROLE-007", roleName: "Viewer", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, true])) },
  { roleId: "ROLE-008", roleName: "Visa Specialist", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "student-management", "application-admission", "visa-processing", "document-management"].includes(m.id)])) },
  { roleId: "ROLE-009", roleName: "Document Manager", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "student-management", "application-admission", "document-management"].includes(m.id)])) },
  { roleId: "ROLE-010", roleName: "Branch Admin", menuAccess: Object.fromEntries(sidebarMenuItems.map((m) => [m.id, ["dashboard", "lead-management", "student-management", "application-admission", "visa-processing", "document-management", "counselling", "call-center", "accounts-payments", "reports-analytics", "branch-management"].includes(m.id)])) },
];
