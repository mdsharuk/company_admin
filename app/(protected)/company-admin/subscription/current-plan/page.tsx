"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CurrentPlanComponent from "@/modules/subscription/_components/current-plan";

export default function CurrentPlanPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CurrentPlanComponent />
    </div>
  );
}
