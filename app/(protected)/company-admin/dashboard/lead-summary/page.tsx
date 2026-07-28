"use client";

import { StatCard, StatCardGrid, BarChart, ProgressBar, Card, CardHeader, CardPadding, SimpleTable, StatusBadge } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, UserPlus, Flame, CheckCircle, XCircle } from "lucide-react";

const statCards = [
  { label: "Total Leads", value: "1,284", change: "+12.5%", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
  { label: "New Leads", value: "186", change: "+24.1%", up: true, icon: UserPlus, color: "bg-emerald-50 text-emerald-600" },
  { label: "Hot Leads", value: "94", change: "+8.7%", up: true, icon: Flame, color: "bg-orange-50 text-orange-600" },
  { label: "Converted", value: "412", change: "+18.3%", up: true, icon: CheckCircle, color: "bg-violet-50 text-violet-600" },
  { label: "Lost Leads", value: "67", change: "-3.2%", up: false, icon: XCircle, color: "bg-red-50 text-red-600" },
];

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
  { label: "Social Media", count: 245, pct: 19, color: "bg-emerald-300" },
  { label: "Walk-in", count: 156, pct: 12, color: "bg-emerald-200" },
  { label: "Agent", count: 98, pct: 8, color: "bg-emerald-100" },
  { label: "Other", count: 53, pct: 4, color: "bg-gray-300" },
];

type LeadRecord = { id: string; name: string; source: string; status: string; assigned: string; date: string; [key: string]: unknown };

const recentLeads: LeadRecord[] = [
  { id: "LD-1284", name: "Rahul Sharma", source: "Website", status: "New", assigned: "Sarah Khan", date: "2026-07-23" },
  { id: "LD-1283", name: "Aisha Patel", source: "Referral", status: "Contacted", assigned: "James Wilson", date: "2026-07-22" },
  { id: "LD-1282", name: "Mohammed Ali", source: "Social Media", status: "Qualified", assigned: "Sarah Khan", date: "2026-07-22" },
  { id: "LD-1281", name: "Priya Gupta", source: "Walk-in", status: "Proposal", assigned: "Emily Brown", date: "2026-07-21" },
  { id: "LD-1280", name: "James Wilson", source: "Agent", status: "Negotiation", assigned: "James Wilson", date: "2026-07-21" },
  { id: "LD-1279", name: "Sara Johnson", source: "Website", status: "Converted", assigned: "Emily Brown", date: "2026-07-20" },
  { id: "LD-1278", name: "Arjun Reddy", source: "Referral", status: "New", assigned: "Sarah Khan", date: "2026-07-20" },
  { id: "LD-1277", name: "Fatima Khan", source: "Social Media", status: "Lost", assigned: "James Wilson", date: "2026-07-19" },
];

const statusColor: Record<string, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-yellow-100 text-yellow-700",
  Qualified: "bg-purple-100 text-purple-700",
  Proposal: "bg-indigo-100 text-indigo-700",
  Negotiation: "bg-orange-100 text-orange-700",
  Converted: "bg-emerald-100 text-emerald-700",
  Lost: "bg-red-100 text-red-700",
};

const columns = [
  { key: "id", title: "Lead ID", render: (v: unknown) => <span className="font-mono text-xs text-gray-600">{String(v)}</span> },
  { key: "name", title: "Name", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "source", title: "Source" },
  { key: "status", title: "Status", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={statusColor} /> },
  { key: "assigned", title: "Assigned To", hideOnMobile: true },
  { key: "date", title: "Date", hideOnMobile: true, render: (v: unknown) => <span className="text-xs text-gray-500">{String(v)}</span> },
];

export default function LeadSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Track and manage your lead pipeline</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Recent Leads</h2>
            <div className="flex gap-2">
              <select className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-600">
                <option>All Status</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Converted</option>
              </select>
              <select className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-600">
                <option>All Source</option><option>Website</option><option>Referral</option><option>Social Media</option>
              </select>
            </div>
          </div>
          <SimpleTable columns={columns} data={recentLeads} />
        </CardPadding>
      </Card>
    </div>
  );
}
