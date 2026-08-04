"use client";

import { AllLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function HotLeadsPage() {
  const hotLeads = mockLeads.filter((l) => l.priority === "Hot" && l.status !== "Converted" && l.status !== "Lost");

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Hot Leads</h1>
        <p className="text-sm text-gray-500 mt-1">High-priority leads that need immediate attention</p>
      </div>

      <Card className="!rounded-xl">
        <AllLeadsTable data={hotLeads} />
      </Card>
    </div>
  );
}
