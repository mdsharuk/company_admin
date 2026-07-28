"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import DocumentActivityComponent from "@/modules/audit-logs/_components/document-activity";

export default function DocumentActivityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <DocumentActivityComponent />
    </div>
  );
}
