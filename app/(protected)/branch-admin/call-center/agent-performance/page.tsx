"use client";

import { useState, useMemo } from "react";
import { Table, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, BarChart, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Phone, PhoneIncoming, PhoneMissed, TrendingUp } from "lucide-react";

type AgentStat = {
  id: string;
  name: string;
  totalCalls: number;
  connected: number;
  missed: number;
  avgDuration: string;
  avgDurationSec: number;
  conversionRate: number;
  callbacks: number;
};

const mockAgentStats: AgentStat[] = [
  { id: "AG-001", name: "Ali Khan", totalCalls: 42, connected: 28, missed: 8, avgDuration: "3m 45s", avgDurationSec: 225, conversionRate: 32, callbacks: 6 },
  { id: "AG-002", name: "Sara Malik", totalCalls: 38, connected: 25, missed: 6, avgDuration: "4m 10s", avgDurationSec: 250, conversionRate: 28, callbacks: 7 },
  { id: "AG-003", name: "Hassan Ibrahim", totalCalls: 35, connected: 22, missed: 9, avgDuration: "3m 20s", avgDurationSec: 200, conversionRate: 24, callbacks: 4 },
];

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function AgentPerformancePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    return mockAgentStats.filter((agent) =>
      !searchTerm || agent.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalCalls = mockAgentStats.reduce((s, a) => s + a.totalCalls, 0);
  const totalConnected = mockAgentStats.reduce((s, a) => s + a.connected, 0);
  const totalMissed = mockAgentStats.reduce((s, a) => s + a.missed, 0);
  const avgConversion = Math.round(mockAgentStats.reduce((s, a) => s + a.conversionRate, 0) / mockAgentStats.length);

  const statCards = [
    { label: "Total Calls", value: String(totalCalls), change: "+12%", up: true, icon: Phone, color: "bg-blue-50 text-blue-600" },
    { label: "Connected", value: String(totalConnected), change: "+8%", up: true, icon: PhoneIncoming, color: "bg-emerald-50 text-emerald-600" },
    { label: "Missed", value: String(totalMissed), change: "-5%", up: false, icon: PhoneMissed, color: "bg-amber-50 text-amber-600" },
    { label: "Avg Conversion", value: `${avgConversion}%`, change: "+3%", up: true, icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
  ];

  const barData = mockAgentStats.map((agent) => ({
    label: agent.name.split(" ")[0],
    values: [agent.connected, agent.missed, agent.callbacks],
  }));

  const columns = [
    { title: "Agent", dataIndex: "name", width: 220, render: (name: string) => (
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "Total Calls", dataIndex: "totalCalls", width: 120, sorter: (a: AgentStat, b: AgentStat) => a.totalCalls - b.totalCalls, render: (v: number) => <span className="text-sm font-semibold text-gray-900">{v}</span> },
    { title: "Connected", dataIndex: "connected", width: 120, sorter: (a: AgentStat, b: AgentStat) => a.connected - b.connected, render: (v: number) => <span className="text-sm font-medium text-emerald-600">{v}</span> },
    { title: "Missed", dataIndex: "missed", width: 100, sorter: (a: AgentStat, b: AgentStat) => a.missed - b.missed, render: (v: number) => <span className={`text-sm font-medium ${v > 7 ? "text-red-600" : "text-gray-600"}`}>{v}</span> },
    { title: "Avg Duration", dataIndex: "avgDuration", width: 120, render: (v: string) => <span className="text-sm text-gray-600 font-mono">{v}</span> },
    { title: "Conversion Rate", dataIndex: "conversionRate", width: 140, sorter: (a: AgentStat, b: AgentStat) => a.conversionRate - b.conversionRate, render: (v: number) => (
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden max-w-[80px]">
          <div className="h-full rounded-full" style={{ width: `${v}%`, backgroundColor: v >= 30 ? "#10b981" : v >= 20 ? "#f59e0b" : "#ef4444" }} />
        </div>
        <span className="text-sm font-medium text-gray-900">{v}%</span>
      </div>
    )},
    { title: "Callbacks", dataIndex: "callbacks", width: 100, render: (v: number) => <span className="text-sm text-gray-600">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Agent Performance</h1>
        <p className="text-sm text-gray-500 mt-1">Call center team performance overview for this branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card>
            <CardPadding>
              <CardHeader title="Agent Comparison" description="Calls connected, missed, and callbacks per agent" />
              <BarChart data={barData} colors={["bg-emerald-500", "bg-amber-500", "bg-blue-400"]} labels={["Connected", "Missed", "Callbacks"]} height={220} />
            </CardPadding>
          </Card>
        </div>

        <div>
          <Card>
            <CardPadding>
              <CardHeader title="Quick Stats" description="Branch-wide metrics" />
              <div className="space-y-3">
                {mockAgentStats.map((agent) => (
                  <div key={agent.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(agent.name) }}>{getInitials(agent.name)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{agent.name}</p>
                      <p className="text-xs text-gray-500">{agent.totalCalls} calls &middot; {agent.conversionRate}% conversion</p>
                    </div>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0" style={{ backgroundColor: agent.conversionRate >= 30 ? "#ecfdf5" : agent.conversionRate >= 20 ? "#fffbeb" : "#fef2f2", color: agent.conversionRate >= 30 ? "#059669" : agent.conversionRate >= 20 ? "#d97706" : "#dc2626" }}>
                      {agent.conversionRate}%
                    </div>
                  </div>
                ))}
              </div>
            </CardPadding>
          </Card>
        </div>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Detailed Agent Report" description="Sortable performance metrics" />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search agent..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => setSearchTerm("")}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" pagination={false} />
        </CardPadding>
      </Card>
    </div>
  );
}
