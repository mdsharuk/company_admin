"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AssignPackageForm } from "@/modules/student-service-assignment";

export default function AssignPackageToStudentPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AssignPackageForm onSubmit={() => router.push("/company-admin/student-service-assignment/student-package-history")} />
    </div>
  );
}
