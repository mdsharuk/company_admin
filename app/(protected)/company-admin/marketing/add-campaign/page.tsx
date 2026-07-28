"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AddCampaignForm from "@/modules/marketing/_components/add-campaign-form";

export default function MarketingAddCampaignPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddCampaignForm onSubmit={() => { message.success("Campaign created"); router.push("/company-admin/marketing/campaigns"); }} onCancel={() => router.back()} />
    </div>
  );
}
