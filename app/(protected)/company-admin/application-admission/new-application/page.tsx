"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllApplicationsTable } from "@/modules/application-admission";
import { mockApplications } from "@/data/application-admission.data";

export default function NewApplicationPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllApplicationsTable data={mockApplications} onAdd={() => router.push("/company-admin/application-admission/new-application")} />
    </div>
  );
}
