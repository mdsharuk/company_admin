"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllLeadsTable } from "@/modules/lead-management";
import { mockLeads } from "@/data/lead-management.data";

export default function LeadDashboardPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllLeadsTable data={mockLeads} />
    </div>
  );
}
