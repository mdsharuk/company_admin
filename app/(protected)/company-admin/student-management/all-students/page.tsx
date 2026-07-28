"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllStudentsTable } from "@/modules/student-management";
import { Card } from "@/modules/@common";
import { mockStudents } from "@/data/student-management.data";
import { useRouter } from "next/navigation";

export default function AllStudentsPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <Card>
        <div className="p-0">
          <AllStudentsTable
            data={mockStudents}
            onAdd={() => router.push("/company-admin/student-management/add-student")}
          />
        </div>
      </Card>
    </div>
  );
}
