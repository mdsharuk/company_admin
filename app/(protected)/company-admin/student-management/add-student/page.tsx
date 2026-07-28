"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AddStudentForm } from "@/modules/student-management";

export default function AddStudentPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddStudentForm />
    </div>
  );
}
