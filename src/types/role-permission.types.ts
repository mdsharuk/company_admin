// ============================================================================
// types/role-permission.types.ts - Role & Permission Type Definitions
// ============================================================================

export interface Role {
  id: string;
  name: string;
  description: string;
  type: "Default" | "Custom";
  userCount: number;
  createdAt: string;
}

export interface Permission {
  id: string;
  module: string;
  action: string;
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
}

export interface RolePermission {
  roleId: string;
  roleName: string;
  permissions: Permission[];
}

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: MenuItem[];
}

export interface MenuAccess {
  roleId: string;
  roleName: string;
  menuAccess: Record<string, boolean>;
}

export type PermissionAction = "view" | "add" | "edit" | "delete";
