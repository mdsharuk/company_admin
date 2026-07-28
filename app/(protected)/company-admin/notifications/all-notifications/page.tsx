"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AllNotifications from "@/modules/notifications/_components/all-notifications";

export default function AllNotificationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllNotifications />
    </div>
  );
}
