"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AllProductsTable } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockProducts } from "@/data/services-products-packages.data";

export default function AllProductsPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllProductsTable data={mockProducts} onAdd={() => router.push("/company-admin/services-products-packages/add-product")} />
    </div>
  );
}
