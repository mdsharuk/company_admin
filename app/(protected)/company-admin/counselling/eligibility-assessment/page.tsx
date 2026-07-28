"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { EligibilityAssessmentTable } from "@/modules/counselling";
import { mockEligibilityAssessments } from "@/data/counselling.data";

export default function EligibilityAssessmentPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <EligibilityAssessmentTable data={mockEligibilityAssessments} />
    </div>
  );
}
