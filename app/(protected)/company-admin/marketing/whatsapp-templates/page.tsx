"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import TemplateManager from "@/modules/marketing/_components/template-manager";

export default function MarketingWhatsappTemplatesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <TemplateManager type="WhatsApp" />
    </div>
  );
}
