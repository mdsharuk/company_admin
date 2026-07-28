"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import NotificationSettingsComponent from "@/modules/settings/_components/notification-settings";

export default function NotificationSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <NotificationSettingsComponent />
    </div>
  );
}
