"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AddStudentForm } from "@/modules/student-management";

export default function AddStudentPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add New Student</h1>
        <p className="text-sm text-gray-500 mt-1">Complete all sections to register a new student</p>
      </div>
      <AddStudentForm />
    </div>
  );
}
