"use client";

import { LeadDashboardStats } from "@/modules/lead-management";
import { Card, CardHeader, CardPadding, ProgressBar } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllLeadsTable } from "@/modules/lead-management";
import { mockLeads } from "@/data/lead-management.data";
import { useRouter } from "next/navigation";

const funnelData = [
  { label: "New", count: 186, pct: 100, color: "bg-blue-500" },
  { label: "Contacted", count: 142, pct: 76, color: "bg-blue-400" },
  { label: "Qualified", count: 98, pct: 53, color: "bg-violet-500" },
  { label: "Proposal", count: 64, pct: 34, color: "bg-indigo-500" },
  { label: "Negotiation", count: 38, pct: 20, color: "bg-orange-500" },
  { label: "Converted", count: 24, pct: 13, color: "bg-emerald-500" },
];

const sourceData = [
  { label: "Website", count: 420, pct: 33, color: "bg-emerald-500" },
  { label: "Referral", count: 312, pct: 24, color: "bg-emerald-400" },
  { label: "Google Ads", count: 312, pct: 24, color: "bg-emerald-300" },
  { label: "Facebook", count: 245, pct: 19, color: "bg-emerald-200" },
  { label: "Walk-in", count: 156, pct: 12, color: "bg-emerald-100" },
  { label: "Other", count: 53, pct: 4, color: "bg-gray-300" },
];

export default function LeadDashboardPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lead Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your lead pipeline and performance</p>
      </div>

      <LeadDashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardPadding>
            <CardHeader title="Lead Pipeline Funnel" />
            <ProgressBar items={funnelData} />
          </CardPadding>
        </Card>
        <Card>
          <CardPadding>
            <CardHeader title="Lead Source Breakdown" />
            <ProgressBar items={sourceData} />
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <AllLeadsTable
            data={mockLeads}
            onAdd={() => router.push("/company-admin/lead-management/add-new-lead")}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
