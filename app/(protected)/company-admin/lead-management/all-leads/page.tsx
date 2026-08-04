"use client";

import { useSearchParams } from "next/navigation";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllLeadsTable } from "@/modules/lead-management";
import { mockLeads } from "@/data/lead-management.data";

export default function LeadDashboardPage() {
  const searchParams = useSearchParams();
  const viewId = searchParams.get("view") || undefined;

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllLeadsTable data={mockLeads} initialViewId={viewId} />
    </div>
  );
}
