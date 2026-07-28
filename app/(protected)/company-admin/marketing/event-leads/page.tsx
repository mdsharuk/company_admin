"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import EventLeadsTable from "@/modules/marketing/_components/event-leads-table";

export default function MarketingEventLeadsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <EventLeadsTable />
    </div>
  );
}
