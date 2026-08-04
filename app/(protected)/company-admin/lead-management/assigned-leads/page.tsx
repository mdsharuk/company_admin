"use client";

import { AssignedLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function AssignedLeadsPage() {
  const assignedLeads = mockLeads.filter((l) => l.assignedToId && l.status !== "Converted" && l.status !== "Lost");

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Assigned Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads that have been assigned to counsellors</p>
      </div>

      <Card className="!rounded-xl">
        <AssignedLeadsTable data={assignedLeads} />
      </Card>
    </div>
  );
}
