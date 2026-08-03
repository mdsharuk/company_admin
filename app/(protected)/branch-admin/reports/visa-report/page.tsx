"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CheckCircle2, Clock, FileText, Globe, Plane, ThumbsUp, XCircle } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type StatusRow = { key: string; status: string; count: number };
type OfficerRow = { key: string; name: string; assigned: number; submitted: number; approved: number; refused: number; rate: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const VISA_STATUSES: StatusRow[] = [
  { key: "1", status: "Preparing", count: 16 },
  { key: "2", status: "Submitted", count: 104 },
  { key: "3", status: "Approved", count: 84 },
  { key: "4", status: "Refused", count: 10 },
  { key: "5", status: "Pending Decision", count: 10 },
];

const OFFICER_PERFORMANCE: OfficerRow[] = [
  { key: "1", name: "Ali Khan", assigned: 48, submitted: 42, approved: 34, refused: 4, rate: 89.5 },
  { key: "2", name: "Sara Malik", assigned: 40, submitted: 36, approved: 30, refused: 3, rate: 90.9 },
  { key: "3", name: "Hassan Ibrahim", assigned: 32, submitted: 26, approved: 20, refused: 3, rate: 87.0 },
];

const MONTHLY = [
  { month: "2026-01", submitted: 10, approved: 8 },
  { month: "2026-02", submitted: 12, approved: 10 },
  { month: "2026-03", submitted: 11, approved: 9 },
  { month: "2026-04", submitted: 13, approved: 11 },
  { month: "2026-05", submitted: 14, approved: 12 },
  { month: "2026-06", submitted: 13, approved: 11 },
  { month: "2026-07", submitted: 15, approved: 12 },
  { month: "2026-08", submitted: 16, approved: 11 },
];

const STATUS_COLORS: Record<string, string> = {
  "Preparing": "orange",
  "Submitted": "blue",
  "Approved": "success",
  "Refused": "error",
  "Pending Decision": "gold",
};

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
    render: (count: number) => `${((count / 120) * 100).toFixed(1)}%`,
  },
];

const officerColumns: ColumnsType<OfficerRow> = [
  { title: "Officer", dataIndex: "name", key: "name", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Assigned Files", dataIndex: "assigned", key: "assigned", sorter: (a, b) => a.assigned - b.assigned },
  { title: "Submitted", dataIndex: "submitted", key: "submitted", render: (val: number) => <Tag color="blue">{val}</Tag> },
  { title: "Approved", dataIndex: "approved", key: "approved", render: (val: number) => <Tag color="success">{val}</Tag> },
  { title: "Refused", dataIndex: "refused", key: "refused", render: (val: number) => <Tag color="error">{val}</Tag> },
  { title: "Success Rate", dataIndex: "rate", key: "rate", render: (val: number) => <Tag color="geekblue">{val.toFixed(1)}%</Tag> },
];

export default function VisaReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const totalVisaFiles = 120;
  const totalApproved = VISA_STATUSES.find((s) => s.status === "Approved")?.count ?? 0;
  const totalRefused = VISA_STATUSES.find((s) => s.status === "Refused")?.count ?? 0;
  const decided = totalApproved + totalRefused;
  const successRate = decided > 0 ? ((totalApproved / decided) * 100).toFixed(1) : "0.0";
  const refusalRate = decided > 0 ? ((totalRefused / decided) * 100).toFixed(1) : "0.0";

  const filteredMonthly = !dateRange || !dateRange[0] || !dateRange[1]
    ? MONTHLY
    : MONTHLY.filter((item) => {
        const m = dayjs(item.month);
        return m.isAfter(dateRange[0]!.subtract(1, "day")) && m.isBefore(dateRange[1]!.add(1, "day"));
      });

  const handleReset = () => setDateRange(null);

  const chartData = filteredMonthly.map((item) => ({
    label: dayjs(item.month).format("MMM"),
    values: [item.submitted, item.approved],
  }));

  const totalAssigned = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.assigned, 0);
  const totalSubmitted = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.submitted, 0);
  const totalApprovedAll = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.approved, 0);
  const totalRefusedAll = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.refused, 0);
  const avgOfficerSuccess = totalSubmitted > 0 ? ((totalApprovedAll / totalSubmitted) * 100).toFixed(1) : "0.0";

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Visa Report</h1>
          <p className="text-sm text-gray-500 mt-1">Visa file processing and approval analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Visa Files" value={String(totalVisaFiles)} icon={FileText} change="20.5%" up />
        <StatCard label="Preparing" value="16" icon={Clock} change="5.2%" up={false} />
        <StatCard label="Submitted" value="104" icon={Plane} change="12.4%" up />
        <StatCard label="Approved" value={String(totalApproved)} icon={CheckCircle2} change="15.8%" up />
        <StatCard label="Refused" value={String(totalRefused)} icon={XCircle} change="3.1%" up={false} />
        <StatCard label="Pending Decisions" value="10" icon={Globe} change="1.8%" up={false} />
        <StatCard label="Success Rate" value={`${successRate}%`} icon={ThumbsUp} change="4.2%" up />
        <StatCard label="Refusal Rate" value={`${refusalRate}%`} icon={FileText} change="2.4%" up={false} />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Visa Files Trend</span>
              <span className="text-xs text-gray-400">Submitted vs approved files</span>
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
            labels={["Submitted", "Approved"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Visa Status</h3>
              <p className="text-xs text-gray-400 mt-0.5">Percentages are of total visa files</p>
            </div>
            <Plane size={18} className="text-gray-300" />
          </div>
          <Table columns={statusColumns} dataSource={VISA_STATUSES} rowKey="key" pagination={false} scroll={{ x: 500 }} />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Visa Officer Performance</h3>
              <p className="text-xs text-gray-400 mt-0.5">Officers ranked by files submitted and approvals</p>
            </div>
            <span className="text-xs text-gray-400">Avg success rate: {avgOfficerSuccess}%</span>
          </div>
          <Table
            columns={officerColumns}
            dataSource={OFFICER_PERFORMANCE}
            rowKey="key"
            pagination={false}
            scroll={{ x: 700 }}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                <Table.Summary.Cell index={1}><span className="font-semibold">{totalAssigned}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={2}><Tag color="blue">{totalSubmitted}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={3}><Tag color="success">{totalApprovedAll}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={4}><Tag color="error">{totalRefusedAll}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={5}><Tag color="geekblue">{avgOfficerSuccess}%</Tag></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
