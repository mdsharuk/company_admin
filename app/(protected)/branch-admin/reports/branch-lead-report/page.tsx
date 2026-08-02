"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, CardHeader, CardPadding } from "@/modules/@common";

export default function BranchLeadReportPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Lead Report</h1>
          <p className="text-sm text-gray-500 mt-1">Generate lead reports for this branch</p>
        </div>
      </div>
      <Card>
        <CardPadding>
          <CardHeader title="Branch Lead Report" description="Generate lead reports for this branch" />
          <p className="text-sm text-gray-500">This page is under development.</p>
        </CardPadding>
      </Card>
    </div>
  );
}
