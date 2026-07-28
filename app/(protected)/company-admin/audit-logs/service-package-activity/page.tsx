"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ServicePackageActivityComponent from "@/modules/audit-logs/_components/service-package-activity";

export default function ServicePackageActivityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ServicePackageActivityComponent />
    </div>
  );
}
