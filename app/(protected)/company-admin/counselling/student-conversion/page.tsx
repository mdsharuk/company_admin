"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { StudentConversionForm } from "@/modules/counselling";

export default function StudentConversionPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <StudentConversionForm />
    </div>
  );
}
