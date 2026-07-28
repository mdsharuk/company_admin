"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AllServicesTable } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockServices } from "@/data/services-products-packages.data";

export default function AllServicesPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllServicesTable data={mockServices} onAdd={() => router.push("/company-admin/services-products-packages/add-service")} />
    </div>
  );
}
