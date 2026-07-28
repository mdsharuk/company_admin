"use client";

import { AllLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function LostLeadsPage() {
  const lostLeads = mockLeads.filter((l) => l.status === "Lost");

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lost Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads that were not converted and marked as lost</p>
      </div>

      <Card className="!rounded-xl">
        <AllLeadsTable data={lostLeads} />
      </Card>
    </div>
  );
}
