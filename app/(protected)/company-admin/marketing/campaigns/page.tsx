"use client";

import React, { useState } from "react";
import { Modal } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CampaignsTable from "@/modules/marketing/_components/campaigns-table";
import type { Campaign } from "@/types/marketing.types";

export default function MarketingCampaignsPage() {
  const [viewingCampaign, setViewingCampaign] = useState<Campaign | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CampaignsTable onView={(c) => setViewingCampaign(c)} />
      <Modal open={!!viewingCampaign} onCancel={() => setViewingCampaign(null)} footer={null} width={600}>
        {viewingCampaign && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Campaign Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500 block">Name</span><span className="font-medium">{viewingCampaign.name}</span></div>
              <div><span className="text-gray-500 block">Channel</span><span className="font-medium">{viewingCampaign.channel}</span></div>
              <div><span className="text-gray-500 block">Status</span><span className="font-medium">{viewingCampaign.status}</span></div>
              <div><span className="text-gray-500 block">Target</span><span className="font-medium">{viewingCampaign.target}</span></div>
              <div><span className="text-gray-500 block">Budget</span><span className="font-medium">${viewingCampaign.budget.toLocaleString()}</span></div>
              <div><span className="text-gray-500 block">Spent</span><span className="font-medium">${viewingCampaign.spent.toLocaleString()}</span></div>
              <div><span className="text-gray-500 block">Leads Generated</span><span className="font-medium">{viewingCampaign.leadsGenerated}</span></div>
              <div><span className="text-gray-500 block">Conversions</span><span className="font-medium">{viewingCampaign.conversions}</span></div>
              <div><span className="text-gray-500 block">Start Date</span><span className="font-medium">{viewingCampaign.startDate}</span></div>
              <div><span className="text-gray-500 block">End Date</span><span className="font-medium">{viewingCampaign.endDate}</span></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
