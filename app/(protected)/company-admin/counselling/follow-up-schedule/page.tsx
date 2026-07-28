"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { FollowUpSchedule } from "@/modules/counselling";
import { Card } from "@/modules/@common";
import { mockFollowUps } from "@/data/counselling.data";

export default function FollowUpSchedulePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <Card>
        <div className="p-0">
          <FollowUpSchedule data={mockFollowUps} />
        </div>
      </Card>
    </div>
  );
}
