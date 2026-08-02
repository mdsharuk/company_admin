"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, CardHeader, CardPadding } from "@/modules/@common";

export default function SubmittedApplicationsPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Submitted Applications</h1>
          <p className="text-sm text-gray-500 mt-1">Applications submitted to institutions</p>
        </div>
      </div>
      <Card>
        <CardPadding>
          <CardHeader title="Submitted Applications" description="Applications submitted to institutions" />
          <p className="text-sm text-gray-500">This page is under development.</p>
        </CardPadding>
      </Card>
    </div>
  );
}
