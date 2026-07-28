"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import UsageLimitComponent from "@/modules/subscription/_components/usage-limit";

export default function UsageLimitPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <UsageLimitComponent />
    </div>
  );
}
