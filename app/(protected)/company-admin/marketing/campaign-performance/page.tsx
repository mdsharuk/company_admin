"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CampaignPerformanceDashboard from "@/modules/marketing/_components/campaign-performance-dashboard";

export default function MarketingCampaignPerformancePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CampaignPerformanceDashboard />
    </div>
  );
}
