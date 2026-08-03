"use client";

import { useMemo, useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { BarChart3, CheckCircle2, Flame, PhoneCall, Target, UserCheck, UserPlus, Users, XCircle } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type SourceRow = { key: string; source: string; leads: number; converted: number; revenue: number };
type StatusRow = { key: string; status: string; count: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const MONTHLY = [
  { month: "2026-01", newLeads: 52, converted: 19, assigned: 33, unassigned: 19, contacted: 14, hot: 9, lost: 6 },
  { month: "2026-02", newLeads: 61, converted: 24, assigned: 40, unassigned: 21, contacted: 17, hot: 11, lost: 7 },
  { month: "2026-03", newLeads: 58, converted: 21, assigned: 38, unassigned: 20, contacted: 15, hot: 10, lost: 5 },
  { month: "2026-04", newLeads: 64, converted: 26, assigned: 42, unassigned: 22, contacted: 18, hot: 12, lost: 6 },
  { month: "2026-05", newLeads: 71, converted: 28, assigned: 46, unassigned: 25, contacted: 19, hot: 13, lost: 6 },
  { month: "2026-06", newLeads: 67, converted: 29, assigned: 45, unassigned: 22, contacted: 18, hot: 12, lost: 5 },
  { month: "2026-07", newLeads: 75, converted: 32, assigned: 50, unassigned: 25, contacted: 20, hot: 14, lost: 6 },
  { month: "2026-08", newLeads: 92, converted: 37, assigned: 58, unassigned: 34, contacted: 21, hot: 15, lost: 6 },
];

const LEAD_SOURCES: SourceRow[] = [
  { key: "1", source: "Website", leads: 185, converted: 72, revenue: 1480000 },
  { key: "2", source: "Referral", leads: 120, converted: 55, revenue: 1100000 },
  { key: "3", source: "Social Media", leads: 98, converted: 34, revenue: 680000 },
  { key: "4", source: "Walk-in", leads: 65, converted: 28, revenue: 560000 },
  { key: "5", source: "Agent", leads: 42, converted: 19, revenue: 380000 },
  { key: "6", source: "Email Campaign", leads: 30, converted: 8, revenue: 160000 },
];

const LEAD_STATUSES: StatusRow[] = [
  { key: "1", status: "New", count: 68 },
  { key: "2", status: "Contacted", count: 142 },
  { key: "3", status: "Follow-Up Required", count: 30 },
  { key: "4", status: "Interested", count: 37 },
  { key: "5", status: "Converted", count: 216 },
  { key: "6", status: "Lost", count: 47 },
];

const STATUS_COLORS: Record<string, string> = {
  "New": "blue",
  "Contacted": "geekblue",
  "Follow-Up Required": "orange",
  "Interested": "purple",
  "Converted": "success",
  "Lost": "error",
};

const sourceColumns: ColumnsType<SourceRow> = [
  { title: "Source", dataIndex: "source", key: "source", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Leads", dataIndex: "leads", key: "leads", sorter: (a, b) => a.leads - b.leads },
  { title: "Converted", dataIndex: "converted", key: "converted", render: (val: number) => <Tag color="success">{val}</Tag> },
  {
    title: "Conversion Rate",
    dataIndex: "converted",
    key: "rate",
    render: (value: number, record: SourceRow) => {
      const rate = record.leads > 0 ? ((value / record.leads) * 100).toFixed(1) : "0.0";
      return <Tag color="blue">{rate}%</Tag>;
    },
  },
  { title: "Revenue", dataIndex: "revenue", key: "revenue", render: (val: number) => `Tk ${val.toLocaleString()}`, sorter: (a, b) => a.revenue - b.revenue },
];

const statusColumns: ColumnsType<StatusRow> = [
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (val: string) => <Tag color={STATUS_COLORS[val]}>{val}</Tag>,
  },
  { title: "Count", dataIndex: "count", key: "count", sorter: (a, b) => a.count - b.count },
  {
    title: "Percentage",
    dataIndex: "count",
    key: "percentage",
    render: (count: number) => {
      const total = LEAD_STATUSES.reduce((sum, s) => sum + s.count, 0);
      return `${((count / total) * 100).toFixed(1)}%`;
    },
  },
];

export default function BranchLeadReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const filteredMonthly = !dateRange || !dateRange[0] || !dateRange[1]
    ? MONTHLY
    : MONTHLY.filter((item) => {
        const m = dayjs(item.month);
        return m.isAfter(dateRange[0]!.subtract(1, "day")) && m.isBefore(dateRange[1]!.add(1, "day"));
      });

  const totals = useMemo(() => {
    return filteredMonthly.reduce(
      (acc, item) => {
        acc.newLeads += item.newLeads;
        acc.converted += item.converted;
        acc.assigned += item.assigned;
        acc.unassigned += item.unassigned;
        acc.contacted += item.contacted;
        acc.hot += item.hot;
        acc.lost += item.lost;
        return acc;
      },
      { newLeads: 0, converted: 0, assigned: 0, unassigned: 0, contacted: 0, hot: 0, lost: 0 }
    );
  }, [filteredMonthly]);

  const conversionRate = totals.newLeads > 0 ? ((totals.converted / totals.newLeads) * 100).toFixed(1) : "0.0";

  const handleReset = () => setDateRange(null);

  const chartData = useMemo(
    () =>
      filteredMonthly.map((item) => ({
        label: dayjs(item.month).format("MMM"),
        values: [item.newLeads, item.converted],
      })),
    [filteredMonthly]
  );

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Lead Report</h1>
          <p className="text-sm text-gray-500 mt-1">Lead generation and conversion analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Leads" value={String(totals.newLeads)} icon={Users} change="12.5%" up />
        <StatCard label="New Leads" value="68" icon={UserPlus} change="8.3%" up />
        <StatCard label="Assigned Leads" value={String(totals.assigned)} icon={UserCheck} change="6.9%" up />
        <StatCard label="Unassigned Leads" value={String(totals.unassigned)} icon={Target} change="4.2%" up={false} />
        <StatCard label="Contacted Leads" value={String(totals.contacted)} icon={PhoneCall} change="5.1%" up />
        <StatCard label="Hot Leads" value={String(totals.hot)} icon={Flame} change="9.4%" up />
        <StatCard label="Lost Leads" value={String(totals.lost)} icon={XCircle} change="2.8%" up={false} />
        <StatCard label="Converted Leads" value={String(totals.converted)} icon={CheckCircle2} change="18.6%" up />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Leads Trend</span>
              <span className="text-xs text-gray-400">Conversion rate: {conversionRate}%</span>
            </div>
            <div className="flex items-center gap-2">
              <RangePicker
                value={dateRange}
                onChange={(dates) => setDateRange(dates)}
                className="w-64"
                size="small"
              />
              <Button size="small" icon={<ReloadOutlined />} onClick={handleReset} style={{ transition: "none" }}>Reset</Button>
            </div>
          </div>
          <BarChart
            data={chartData}
            colors={["bg-blue-500", "bg-emerald-500"]}
            labels={["New Leads", "Converted"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Lead Source Analysis</h3>
              <p className="text-xs text-gray-400 mt-0.5">Leads generated from each source and their conversion</p>
            </div>
            <BarChart3 size={18} className="text-gray-300" />
          </div>
          <Table
            columns={sourceColumns}
            dataSource={LEAD_SOURCES}
            rowKey="key"
            pagination={false}
            scroll={{ x: 700 }}
            summary={() => {
              const totalLeads = LEAD_SOURCES.reduce((sum, s) => sum + s.leads, 0);
              const totalConverted = LEAD_SOURCES.reduce((sum, s) => sum + s.converted, 0);
              const totalRevenue = LEAD_SOURCES.reduce((sum, s) => sum + s.revenue, 0);
              return (
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                  <Table.Summary.Cell index={1}><span className="font-semibold">{totalLeads}</span></Table.Summary.Cell>
                  <Table.Summary.Cell index={2}><Tag color="success">{totalConverted}</Tag></Table.Summary.Cell>
                  <Table.Summary.Cell index={3}><Tag color="blue">{(totalLeads > 0 ? (totalConverted / totalLeads) * 100 : 0).toFixed(1)}%</Tag></Table.Summary.Cell>
                  <Table.Summary.Cell index={4}><span className="font-semibold">Tk {totalRevenue.toLocaleString()}</span></Table.Summary.Cell>
                </Table.Summary.Row>
              );
            }}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Lead Status Breakdown</h3>
              <p className="text-xs text-gray-400 mt-0.5">Current pipeline status of all branch leads</p>
            </div>
            <Target size={18} className="text-gray-300" />
          </div>
          <Table columns={statusColumns} dataSource={LEAD_STATUSES} rowKey="key" pagination={false} scroll={{ x: 500 }} />
        </CardPadding>
      </Card>
    </div>
  );
}
