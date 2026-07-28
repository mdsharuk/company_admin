"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AddServiceForm } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function AddServicePage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddServiceForm onSubmit={() => router.push("/company-admin/services-products-packages/all-services")} />
    </div>
  );
}
