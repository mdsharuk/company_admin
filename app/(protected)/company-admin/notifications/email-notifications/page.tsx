"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import EmailNotifications from "@/modules/notifications/_components/email-notifications";

export default function EmailNotificationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <EmailNotifications />
    </div>
  );
}
