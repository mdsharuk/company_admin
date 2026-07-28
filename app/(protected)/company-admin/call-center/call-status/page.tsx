"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CallStatusManager } from "@/modules/call-center";
import { mockCallOutcomes } from "@/data/call-center.data";

export default function CallCenterCallStatusPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CallStatusManager data={mockCallOutcomes} />
    </div>
  );
}
