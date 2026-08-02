"use client";

import { StatCard, StatCardGrid, BarChart, SimpleTable, StatusBadge, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, UserPlus, Flame, CheckCircle, XCircle } from "lucide-react";
import type { SimpleTableColumn } from "@/modules/@common";

const statCards = [
  { label: "Total Branch Leads", value: "248", change: "+18.2%", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
  { label: "New Leads", value: "42", change: "+22.5%", up: true, icon: UserPlus, color: "bg-emerald-50 text-emerald-600" },
  { label: "Hot Leads", value: "18", change: "+8.1%", up: true, icon: Flame, color: "bg-amber-50 text-amber-600" },
  { label: "Converted Leads", value: "34", change: "+15.3%", up: true, icon: CheckCircle, color: "bg-violet-50 text-violet-600" },
  { label: "Lost Leads", value: "12", change: "-5.2%", up: false, icon: XCircle, color: "bg-rose-50 text-rose-600" },
];

const pipelineData = [
  { label: "New", values: [42] },
  { label: "Contacted", values: [68] },
  { label: "Counselling", values: [52] },
  { label: "Application", values: [38] },
  { label: "Converted", values: [34] },
  { label: "Lost", values: [12] },
];

const sourceData = [
  { label: "Facebook", values: [85] },
  { label: "Google", values: [62] },
  { label: "Website", values: [45] },
  { label: "Referral", values: [32] },
  { label: "Walk-in", values: [24] },
];

const recentLeads = [
  { id: "LEAD-201", name: "Rahul Sharma", phone: "+91-98765-43210", source: "Facebook", status: "New", assigned: "Hassan Ibrahim", date: "2024-06-02" },
  { id: "LEAD-202", name: "Priya Patel", phone: "+91-87654-32109", source: "Google", status: "Contacted", assigned: "Aisha Malik", date: "2024-06-02" },
  { id: "LEAD-203", name: "Arjun Reddy", phone: "+91-76543-21098", source: "Website", status: "Counselling", assigned: "Mariam Saeed", date: "2024-06-01" },
  { id: "LEAD-204", name: "Sarah Johnson", phone: "+44-7890-123456", source: "Referral", status: "Hot", assigned: "Hassan Ibrahim", date: "2024-06-01" },
  { id: "LEAD-205", name: "Mohammed Ali", phone: "+971-50-555-1234", source: "Walk-in", status: "Application", assigned: "Aisha Malik", date: "2024-05-31" },
  { id: "LEAD-206", name: "Aisha Khan", phone: "+971-50-666-2345", source: "Facebook", status: "Converted", assigned: "Mariam Saeed", date: "2024-05-30" },
  { id: "LEAD-207", name: "James Wilson", phone: "+61-412-345-678", source: "Google", status: "New", assigned: "Unassigned", date: "2024-05-30" },
  { id: "LEAD-208", name: "Fatima Zahra", phone: "+971-50-777-3456", source: "Facebook", status: "Lost", assigned: "Hassan Ibrahim", date: "2024-05-29" },
];

const statusColorMap: Record<string, string> = {
  "New": "bg-blue-100 text-blue-700",
  "Contacted": "bg-yellow-100 text-yellow-700",
  "Counselling": "bg-purple-100 text-purple-700",
  "Hot": "bg-orange-100 text-orange-700",
  "Application": "bg-cyan-100 text-cyan-700",
  "Converted": "bg-green-100 text-green-700",
  "Lost": "bg-red-100 text-red-700",
};

const columns: SimpleTableColumn<Record<string, unknown>>[] = [
  { key: "id", title: "Lead ID" },
  { key: "name", title: "Name" },
  { key: "phone", title: "Phone", hideOnMobile: true },
  { key: "source", title: "Source", hideOnMobile: true },
  { key: "status", title: "Status", render: (v) => <StatusBadge value={String(v)} colorMap={statusColorMap} /> },
  { key: "assigned", title: "Assigned To", hideOnMobile: true },
  { key: "date", title: "Date", hideOnTablet: true },
];

export default function LeadSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of all leads for this branch.</p>
        </div>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardPadding>
            <CardHeader title="Lead Pipeline" description="Leads by stage" />
            <BarChart
              data={pipelineData}
              colors={["bg-blue-500"]}
              labels={["Pipeline"]}
              height={160}
            />
          </CardPadding>
        </Card>

        <Card>
          <CardPadding>
            <CardHeader title="Lead Source Breakdown" description="Which channels bring leads" />
            <BarChart
              data={sourceData}
              colors={["bg-emerald-500"]}
              labels={["Sources"]}
              height={160}
            />
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Recent Leads" description="Branch-scoped leads with filters" />
          <SimpleTable columns={columns} data={recentLeads} rowKey="id" />
        </CardPadding>
      </Card>
    </div>
  );
}
