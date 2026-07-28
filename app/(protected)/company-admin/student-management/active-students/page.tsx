"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllStudentsTable } from "@/modules/student-management";
import { Card } from "@/modules/@common";
import { mockStudents } from "@/data/student-management.data";

export default function ActiveStudentsPage() {
  const activeStudents = mockStudents.filter((s) => s.status === "Active");
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <Card>
        <div className="p-0">
          <AllStudentsTable data={activeStudents} prefilteredStatus="Active" />
        </div>
      </Card>
    </div>
  );
}
