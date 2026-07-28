"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AddProductForm } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function AddProductPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddProductForm onSubmit={() => router.push("/company-admin/services-products-packages/all-products")} />
    </div>
  );
}
