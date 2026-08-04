"use client";

import { LeadSourceTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeadSources } from "@/data/lead-management.data";
import { Card } from "antd";

export default function LeadSourcePage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Sources</h1>
        <p className="text-sm text-gray-500 mt-1">Manage lead sources and track their performance</p>
      </div>

      <Card className="!rounded-xl">
        <LeadSourceTable data={mockLeadSources} />
      </Card>
    </div>
  );
}
