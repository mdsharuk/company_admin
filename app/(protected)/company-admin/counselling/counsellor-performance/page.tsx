"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CounsellorPerformance } from "@/modules/counselling";
import { mockCounsellorPerformance } from "@/data/counselling.data";

export default function CounsellorPerformancePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CounsellorPerformance data={mockCounsellorPerformance} />
    </div>
  );
}
