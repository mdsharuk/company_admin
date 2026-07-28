"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import UpgradePlanComponent from "@/modules/subscription/_components/upgrade-plan";

export default function UpgradePlanPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <UpgradePlanComponent />
    </div>
  );
}
