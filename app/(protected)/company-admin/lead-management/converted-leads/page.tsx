"use client";

import { AllLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function ConvertedLeadsPage() {
  const convertedLeads = mockLeads.filter((l) => l.status === "Converted");

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Converted Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads that have been successfully converted to students</p>
      </div>

      <Card className="!rounded-xl">
        <AllLeadsTable data={convertedLeads} />
      </Card>
    </div>
  );
}
