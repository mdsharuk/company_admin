"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CounsellorDashboard, CounsellingLeadsTable } from "@/modules/counselling";
import { Card } from "@/modules/@common";
import { mockCounsellingLeads } from "@/data/counselling.data";

export default function CounsellingLeadsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CounsellorDashboard />
      <Card>
        <div className="p-0">
          <CounsellingLeadsTable data={mockCounsellingLeads} />
        </div>
      </Card>
    </div>
  );
}
