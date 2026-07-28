"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AllPackagesTable } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockPackages } from "@/data/services-products-packages.data";

export default function AllPackagesPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllPackagesTable data={mockPackages} onAdd={() => router.push("/company-admin/services-products-packages/add-package")} />
    </div>
  );
}
