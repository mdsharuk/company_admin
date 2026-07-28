"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import LandingPageLeadsTable from "@/modules/marketing/_components/landing-page-leads-table";

export default function MarketingLandingPageLeadsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <LandingPageLeadsTable />
    </div>
  );
}
