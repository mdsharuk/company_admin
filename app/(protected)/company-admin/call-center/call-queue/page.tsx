"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CallCenterDashboard, CallQueueTable } from "@/modules/call-center";
import { Card } from "@/modules/@common";
import { mockCallQueue } from "@/data/call-center.data";

export default function CallCenterCallQueuePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CallCenterDashboard />
      <Card>
        <div className="p-0">
          <CallQueueTable data={mockCallQueue} />
        </div>
      </Card>
    </div>
  );
}
