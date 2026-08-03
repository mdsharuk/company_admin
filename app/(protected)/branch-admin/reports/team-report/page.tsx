"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Award, Banknote, Building2, CheckCircle2, FileText, Plane, Target, Users, Wallet } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type SummaryRow = { key: string; metric: string; value: string };
type StaffRow = { key: string; rank: number; name: string; role: string; leadsHandled: number; conversions: number; tasksCompleted: number; rate: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const STAFF_PERFORMANCE: StaffRow[] = [
  { key: "1", rank: 1, name: "Ali Khan", role: "Branch Manager", leadsHandled: 195, conversions: 82, tasksCompleted: 58, rate: 42.1 },
  { key: "2", rank: 2, name: "Sara Malik", role: "Senior Counselor", leadsHandled: 168, conversions: 71, tasksCompleted: 49, rate: 42.3 },
  { key: "3", rank: 3, name: "Hassan Ibrahim", role: "Counselor", leadsHandled: 152, conversions: 63, tasksCompleted: 44, rate: 41.4 },
];

const BRANCH_SUMMARY: SummaryRow[] = [
  { key: "1", metric: "Total Leads", value: "540" },
  { key: "2", metric: "Converted Students", value: "216" },
  { key: "3", metric: "Applications", value: "168" },
  { key: "4", metric: "Visa Approved", value: "84" },
  { key: "5", metric: "Revenue Collected", value: "Tk 3,520,000" },
  { key: "6", metric: "Due Amount", value: "Tk 660,000" },
  { key: "7", metric: "Active Staff", value: "3" },
  { key: "8", metric: "Conversion Rate", value: "40.0%" },
];

const summaryColumns: ColumnsType<SummaryRow> = [
  { title: "Metric", dataIndex: "metric", key: "metric", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Value", dataIndex: "value", key: "value", render: (val: string) => <span className="text-gray-700">{val}</span> },
];

const staffColumns: ColumnsType<StaffRow> = [
  {
    title: "Rank",
    dataIndex: "rank",
    key: "rank",
    width: 70,
    render: (val: number) =>
      val === 1 ? <Tag color="gold"><Award size={12} className="inline mr-1" />1</Tag> : <Tag>{val}</Tag>,
  },
  { title: "Staff", dataIndex: "name", key: "name", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Role", dataIndex: "role", key: "role", render: (val: string) => <Tag color="blue">{val}</Tag> },
  { title: "Leads Handled", dataIndex: "leadsHandled", key: "leadsHandled", sorter: (a, b) => a.leadsHandled - b.leadsHandled },
  { title: "Conversions", dataIndex: "conversions", key: "conversions", render: (val: number) => <Tag color="success">{val}</Tag>, sorter: (a, b) => a.conversions - b.conversions },
  { title: "Tasks Completed", dataIndex: "tasksCompleted", key: "tasksCompleted", sorter: (a, b) => a.tasksCompleted - b.tasksCompleted },
  { title: "Conversion Rate", dataIndex: "rate", key: "rate", render: (val: number) => <Tag color="blue">{val.toFixed(1)}%</Tag> },
];

export default function TeamReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const totalLeadsHandled = STAFF_PERFORMANCE.reduce((sum, s) => sum + s.leadsHandled, 0);
  const totalConversions = STAFF_PERFORMANCE.reduce((sum, s) => sum + s.conversions, 0);
  const totalTasks = STAFF_PERFORMANCE.reduce((sum, s) => sum + s.tasksCompleted, 0);
  const avgConversion = totalLeadsHandled > 0 ? ((totalConversions / totalLeadsHandled) * 100).toFixed(1) : "0.0";

  const handleReset = () => setDateRange(null);

  const chartData = STAFF_PERFORMANCE.map((item) => ({
    label: item.name.split(" ")[0],
    values: [item.leadsHandled, item.conversions],
  }));

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Report</h1>
          <p className="text-sm text-gray-500 mt-1">Branch performance and staff productivity metrics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Branch" value="Main Branch" icon={Building2} />
        <StatCard label="Total Leads" value={String(totalLeadsHandled)} icon={Target} change="12.5%" up />
        <StatCard label="Converted Students" value={String(totalConversions)} icon={CheckCircle2} change="18.6%" up />
        <StatCard label="Applications" value="168" icon={FileText} change="9.2%" up />
        <StatCard label="Visa Approved" value="84" icon={Plane} change="7.8%" up />
        <StatCard label="Revenue Collected" value="Tk 3,520,000" icon={Banknote} change="14.2%" up />
        <StatCard label="Due Amount" value="Tk 660,000" icon={Wallet} change="5.3%" up={false} />
        <StatCard label="Active Staff" value="3" icon={Users} />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Staff Performance</span>
              <span className="text-xs text-gray-400">Leads handled vs conversions</span>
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
            labels={["Leads Handled", "Conversions"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Branch Summary</h3>
              <p className="text-xs text-gray-400 mt-0.5">Overall performance of the branch for the selected period</p>
            </div>
            <span className="text-xs text-gray-400">Avg conversion rate: {avgConversion}%</span>
          </div>
          <Table columns={summaryColumns} dataSource={BRANCH_SUMMARY} rowKey="key" pagination={false} />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Staff Performance Ranking</h3>
              <p className="text-xs text-gray-400 mt-0.5">Staff ranked by leads handled, conversions and tasks completed</p>
            </div>
            <span className="text-xs text-gray-400">Tasks completed: {totalTasks}</span>
          </div>
          <Table
            columns={staffColumns}
            dataSource={STAFF_PERFORMANCE}
            rowKey="key"
            pagination={false}
            scroll={{ x: 800 }}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} />
                <Table.Summary.Cell index={1}><span className="font-semibold">Total</span></Table.Summary.Cell>
                <Table.Summary.Cell index={2} />
                <Table.Summary.Cell index={3}><span className="font-semibold">{totalLeadsHandled}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={4}><Tag color="success">{totalConversions}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={5}><span className="font-semibold">{totalTasks}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={6}><Tag color="blue">{avgConversion}%</Tag></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
