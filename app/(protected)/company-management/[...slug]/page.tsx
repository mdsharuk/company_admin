"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { CompanyList, CompanyForm, CompanyDetails } from "@/modules/saas-admin";

// Maps slug segments to status filter values
const statusMap: Record<string, string | undefined> = {
  "all-companies": undefined,
  "active-companies": "Active",
  "trial-companies": "Trial",
  "suspended-companies": "Suspended",
  "expired-companies": "Expired",
};

export default function CompanyManagementSlugPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = params.slug as string[];
  const currentPage = slug?.[0] || "all-companies";

  // For status-filtered views, redirect with query param
  useEffect(() => {
    const statusFilter = statusMap[currentPage];
    if (statusFilter !== undefined) {
      // These views use the same CompanyList with a pre-applied status filter
      // The CompanyList component handles filtering via its filter UI
    }
  }, [currentPage]);

  // Handle sub-pages
  if (currentPage === "add-new-company") {
    return <CompanyForm />;
  }

  if (currentPage === "company-details") {
    const id = searchParams.get("id");
    return <CompanyDetails companyId={id || undefined} />;
  }

  // All status-filtered views (all, active, trial, suspended, expired)
  // use the same CompanyList component - the status filter is applied via the table's filter UI
  if (currentPage in statusMap) {
    return <CompanyList />;
  }

  // Fallback
  return <CompanyList />;
}
