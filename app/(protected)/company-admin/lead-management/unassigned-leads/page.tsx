"use client";

import { UnassignedLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function UnassignedLeadsPage() {
  const unassignedLeads = mockLeads.filter((l) => !l.assignedToId);

  const handleAssign = (leadId: string, counsellorId: string, counsellorName: string) => {
    console.log(`Assigning lead ${leadId} to ${counsellorName} (${counsellorId})`);
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Unassigned Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads waiting to be assigned to a counsellor</p>
      </div>

      <Card className="!rounded-xl">
        <UnassignedLeadsTable data={unassignedLeads} onAssign={handleAssign} />
      </Card>
    </div>
  );
}
