"use client";

import { use } from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { LeadView } from "@/modules/lead-management/_components/lead-view";
import { mockLeads } from "@/data/lead-management.data";

export default function ViewLeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lead = mockLeads.find((l) => l.id === id) || null;

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Company Admin", href: "/company-admin" },
          { label: "Lead Management", href: "/company-admin/lead-management/all-leads" },
          { label: "All Leads", href: "/company-admin/lead-management/all-leads" },
          { label: lead?.name || "View Lead" },
        ]}
      />
      <LeadView lead={lead} />
    </div>
  );
}
