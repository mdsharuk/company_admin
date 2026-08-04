"use client";

import { LeadStatusManager } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeadStatuses } from "@/data/lead-management.data";

export default function LeadStatusPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Status Management</h1>
        <p className="text-sm text-gray-500 mt-1">Configure and manage lead statuses in the pipeline</p>
      </div>

      <LeadStatusManager statuses={mockLeadStatuses} />
    </div>
  );
}
