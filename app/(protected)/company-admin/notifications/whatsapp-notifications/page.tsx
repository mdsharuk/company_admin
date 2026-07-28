"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import WhatsAppNotifications from "@/modules/notifications/_components/whatsapp-notifications";

export default function WhatsAppNotificationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <WhatsAppNotifications />
    </div>
  );
}
