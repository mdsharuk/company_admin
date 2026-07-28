"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import LeadSourcesTable from "@/modules/marketing/_components/lead-sources-table";

export default function MarketingLeadSourcesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <LeadSourcesTable />
    </div>
  );
}
