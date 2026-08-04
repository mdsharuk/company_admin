"use client";

import { AllLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function FollowUpLeadsPage() {
  const followUpLeads = mockLeads.filter(
    (l) => l.followUpDate && l.status !== "Converted" && l.status !== "Lost"
  );

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Follow-up Required</h1>
        <p className="text-sm text-gray-500 mt-1">Leads with upcoming or overdue follow-up dates</p>
      </div>

      <Card className="!rounded-xl">
        <AllLeadsTable data={followUpLeads} />
      </Card>
    </div>
  );
}
