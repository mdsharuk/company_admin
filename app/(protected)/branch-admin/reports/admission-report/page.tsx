"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Building2, CheckCircle2, Clock, FileText, FileX2, Send, UserCheck } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type StatusRow = { key: string; status: string; count: number };
type OfficerRow = { key: string; name: string; assigned: number; submitted: number; offers: number; rejected: number; rate: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const APPLICATION_STATUSES: StatusRow[] = [
  { key: "1", status: "Draft", count: 18 },
  { key: "2", status: "Submitted", count: 52 },
  { key: "3", status: "Pending", count: 12 },
  { key: "4", status: "Offer Received (Conditional)", count: 26 },
  { key: "5", status: "Offer Received (Unconditional)", count: 38 },
  { key: "6", status: "Rejected", count: 22 },
];

const OFFICER_PERFORMANCE: OfficerRow[] = [
  { key: "1", name: "Ali Khan", assigned: 68, submitted: 56, offers: 28, rejected: 9, rate: 50.0 },
  { key: "2", name: "Sara Malik", assigned: 52, submitted: 44, offers: 22, rejected: 8, rate: 50.0 },
  { key: "3", name: "Hassan Ibrahim", assigned: 48, submitted: 40, offers: 14, rejected: 5, rate: 35.0 },
];

const MONTHLY = [
  { month: "2026-01", applications: 16, offers: 6 },
  { month: "2026-02", applications: 19, offers: 7 },
  { month: "2026-03", applications: 16, offers: 6 },
  { month: "2026-04", applications: 21, offers: 8 },
  { month: "2026-05", applications: 23, offers: 9 },
  { month: "2026-06", applications: 21, offers: 9 },
  { month: "2026-07", applications: 25, offers: 10 },
  { month: "2026-08", applications: 27, offers: 9 },
];

const STATUS_COLORS: Record<string, string> = {
  "Draft": "default",
  "Submitted": "blue",
  "Pending": "orange",
  "Offer Received (Conditional)": "geekblue",
  "Offer Received (Unconditional)": "success",
  "Rejected": "error",
};

const totalApplications = APPLICATION_STATUSES.reduce((sum, s) => sum + s.count, 0);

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
    render: (count: number) => `${((count / totalApplications) * 100).toFixed(1)}%`,
  },
];

const officerColumns: ColumnsType<OfficerRow> = [
  { title: "Officer", dataIndex: "name", key: "name", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Assigned", dataIndex: "assigned", key: "assigned", sorter: (a, b) => a.assigned - b.assigned },
  { title: "Submitted", dataIndex: "submitted", key: "submitted", render: (val: number) => <Tag color="blue">{val}</Tag> },
  { title: "Offer Received", dataIndex: "offers", key: "offers", render: (val: number) => <Tag color="success">{val}</Tag> },
  { title: "Rejected", dataIndex: "rejected", key: "rejected", render: (val: number) => <Tag color="error">{val}</Tag> },
  { title: "Success Rate", dataIndex: "rate", key: "rate", render: (val: number) => <Tag color="geekblue">{val.toFixed(1)}%</Tag> },
];

export default function AdmissionReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const filteredMonthly = !dateRange || !dateRange[0] || !dateRange[1]
    ? MONTHLY
    : MONTHLY.filter((item) => {
        const m = dayjs(item.month);
        return m.isAfter(dateRange[0]!.subtract(1, "day")) && m.isBefore(dateRange[1]!.add(1, "day"));
      });

  const handleReset = () => setDateRange(null);

  const chartData = filteredMonthly.map((item) => ({
    label: dayjs(item.month).format("MMM"),
    values: [item.applications, item.offers],
  }));

  const totalAssigned = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.assigned, 0);
  const totalSubmitted = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.submitted, 0);
  const totalOffers = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.offers, 0);
  const totalRejected = OFFICER_PERFORMANCE.reduce((sum, o) => sum + o.rejected, 0);
  const avgSuccess = totalSubmitted > 0 ? ((totalOffers / totalSubmitted) * 100).toFixed(1) : "0.0";

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Admission Report</h1>
          <p className="text-sm text-gray-500 mt-1">Application and admission offer analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Applications" value={String(totalApplications)} icon={FileText} change="18.5%" up />
        <StatCard label="Draft" value="18" icon={FileX2} change="3.2%" up={false} />
        <StatCard label="Submitted" value="52" icon={Send} change="11.4%" up />
        <StatCard label="Pending" value="12" icon={Clock} change="2.1%" up={false} />
        <StatCard label="Offer (Conditional)" value="26" icon={Building2} change="6.8%" up />
        <StatCard label="Offer (Unconditional)" value="38" icon={CheckCircle2} change="9.7%" up />
        <StatCard label="Rejected" value="22" icon={UserCheck} change="4.5%" up={false} />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Applications Trend</span>
              <span className="text-xs text-gray-400">Applications vs offers received</span>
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
            labels={["Applications", "Offer Received"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Application Status</h3>
              <p className="text-xs text-gray-400 mt-0.5">Breakdown of all applications by current status</p>
            </div>
            <FileText size={18} className="text-gray-300" />
          </div>
          <Table
            columns={statusColumns}
            dataSource={APPLICATION_STATUSES}
            rowKey="key"
            pagination={false}
            scroll={{ x: 600 }}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                <Table.Summary.Cell index={1}><span className="font-semibold">{totalApplications}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={2}><span className="font-semibold">100%</span></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Admission Officer Performance</h3>
              <p className="text-xs text-gray-400 mt-0.5">Officers ranked by submitted applications and offers received</p>
            </div>
            <span className="text-xs text-gray-400">Avg success rate: {avgSuccess}%</span>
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
                <Table.Summary.Cell index={3}><Tag color="success">{totalOffers}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={4}><Tag color="error">{totalRejected}</Tag></Table.Summary.Cell>
                <Table.Summary.Cell index={5}><Tag color="geekblue">{avgSuccess}%</Tag></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
