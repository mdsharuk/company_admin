"use client";

import { AllLeadsTable } from "@/modules/lead-management";
import { mockLeads } from "@/data/lead-management.data";

export default function LeadDashboardPage() {
  return (
    <div className="space-y-6">
      <AllLeadsTable data={mockLeads} />
    </div>
  );
}
