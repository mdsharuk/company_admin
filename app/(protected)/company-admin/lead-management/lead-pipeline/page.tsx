"use client";

import { LeadPipelineBoard } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card } from "antd";

export default function LeadPipelinePage() {
  const handleStatusChange = (leadId: string, newStatus: string) => {
    console.log(`Lead ${leadId} moved to ${newStatus}`);
  };

  const handleLeadClick = (leadId: string) => {
    console.log(`Lead ${leadId} clicked`);
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Pipeline</h1>
        <p className="text-sm text-gray-500 mt-1">Drag and drop leads between pipeline stages</p>
      </div>

      <Card className="!rounded-xl !overflow-hidden">
        <LeadPipelineBoard
          leads={mockLeads}
          onStatusChange={handleStatusChange}
          onLeadClick={handleLeadClick}
        />
      </Card>
    </div>
  );
}
