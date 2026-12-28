"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Dashboard } from "@/modules/dashboard";
import { AppLoader } from "@/components/ui/AppLoader";
import type { RootState } from "@/store";
import { ROLE_HOME_ROUTES } from "@/lib/role-routes";

export default function DashboardPage() {
  const router = useRouter();
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const roleDashboard = role ? ROLE_HOME_ROUTES[role] : undefined;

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
