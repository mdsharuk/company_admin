"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CallLogsTable } from "@/modules/call-center";
import { Card } from "@/modules/@common";
import { mockCallLogs } from "@/data/call-center.data";

export default function CallCenterCallLogsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <Card>
        <div className="p-0">
          <CallLogsTable data={mockCallLogs} />
        </div>
      </Card>
    </div>
  );
}
