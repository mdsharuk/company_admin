"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import BulkMessaging from "@/modules/marketing/_components/bulk-messaging";

export default function MarketingBulkMessagingPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <BulkMessaging onSubmit={() => {}} />
    </div>
  );
}
