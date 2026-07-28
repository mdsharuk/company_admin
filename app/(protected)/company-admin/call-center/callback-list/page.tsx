"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CallbackListTable } from "@/modules/call-center";
import { Card } from "@/modules/@common";
import { mockCallbackList } from "@/data/call-center.data";

export default function CallCenterCallbackListPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <Card>
        <div className="p-0">
          <CallbackListTable data={mockCallbackList} />
        </div>
      </Card>
    </div>
  );
}
