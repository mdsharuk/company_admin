"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Dashboard } from "@/modules/dashboard";
import { AppLoader } from "@/components/ui/AppLoader";
import type { RootState } from "@/store";

const ROLE_DASHBOARD_ROUTES: Record<string, string> = {
  company_admin: "/company-admin/dashboard/company-overview",
  branch_admin: "/branch-admin/dashboard/branch-overview",
  student: "/portal/dashboard",
};

export default function DashboardPage() {
  const router = useRouter();
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const roleDashboard = role ? ROLE_DASHBOARD_ROUTES[role] : undefined;

  useEffect(() => {
    if (roleDashboard) {
      router.replace(roleDashboard);
    }
  }, [roleDashboard, router]);

  if (roleDashboard) {
    return <AppLoader fullScreen label="Preparing your workspace..." />;
  }

  // Preserve the existing dashboard for any future role without a dedicated
  // landing route until that role is added to the map above.
  return <Dashboard />;
}
