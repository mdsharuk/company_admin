"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { PackageHistoryTable } from "@/modules/student-service-assignment";
import { mockPackageAssignments } from "@/data/student-service-assignment.data";

export default function StudentPackageHistoryPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PackageHistoryTable data={mockPackageAssignments} />
    </div>
  );
}
