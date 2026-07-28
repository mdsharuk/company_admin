"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { PurchasedServicesTable } from "@/modules/student-service-assignment";
import { mockServiceAssignments } from "@/data/student-service-assignment.data";

export default function StudentPurchasedServicesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PurchasedServicesTable data={mockServiceAssignments} />
    </div>
  );
}
