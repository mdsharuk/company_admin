"use client";

import { AssignedLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function AssignedLeadsPage() {
  const assignedLeads = mockLeads.filter((l) => l.assignedToId && l.status !== "Converted" && l.status !== "Lost");

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Assigned Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads that have been assigned to counsellors</p>
      </div>

      <Card className="!rounded-xl">
        <AssignedLeadsTable data={assignedLeads} />
      </Card>
    </div>
  );
}
