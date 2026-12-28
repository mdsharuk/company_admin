export const ROLE_HOME_ROUTES: Record<string, string> = {
  system_admin: "/dashboard/platform-overview",
  company_admin: "/company-admin/dashboard/company-overview",
  branch_admin: "/branch-admin/dashboard/branch-overview",
  student: "/portal/dashboard",
};

export const DEFAULT_HOME_ROUTE = "/dashboard";

const ROLE_PROFILE_ROUTES: Record<string, string> = {
  system_admin: "/dashboard/platform-overview",
  company_admin: "/company-admin/profile/my-profile",
  branch_admin: "/branch-admin/profile/my-profile",
  student: "/portal/my-profile",
};

export function getRoleHomeRoute(role?: string | null): string {
  return (role && ROLE_HOME_ROUTES[role]) || DEFAULT_HOME_ROUTE;
}

export function getRoleProfileRoute(role?: string | null): string {
  return (
    (role && ROLE_PROFILE_ROUTES[role]) || getRoleHomeRoute(role)
  );
}
