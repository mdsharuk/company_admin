"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AssignServiceForm } from "@/modules/student-service-assignment";

export default function AssignServiceToStudentPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AssignServiceForm onSubmit={() => router.push("/company-admin/student-service-assignment/student-purchased-services")} />
    </div>
  );
}
