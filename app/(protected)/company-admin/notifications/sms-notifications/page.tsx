"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import SMSNotifications from "@/modules/notifications/_components/sms-notifications";

export default function SMSNotificationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <SMSNotifications />
    </div>
  );
}
