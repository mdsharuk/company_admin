"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, DatePicker } from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  DownloadOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { FileText, TrendingUp, Building2, Clock } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockAdmissionData = [
  { id: 1, month: "2026-01", applications: 95, submitted: 82, pending: 8, approved: 78, rejected: 5, acceptanceRate: 93.9, topUniversity: "University of Toronto" },
  { id: 2, month: "2026-02", applications: 112, submitted: 98, pending: 10, approved: 89, rejected: 7, acceptanceRate: 92.7, topUniversity: "University of Melbourne" },
  { id: 3, month: "2026-03", applications: 128, submitted: 115, pending: 12, approved: 105, rejected: 8, acceptanceRate: 92.1, topUniversity: "University of Toronto" },
  { id: 4, month: "2026-04", applications: 105, submitted: 92, pending: 9, approved: 85, rejected: 6, acceptanceRate: 93.4, topUniversity: "University of British Columbia" },
  { id: 5, month: "2026-05", applications: 142, submitted: 128, pending: 14, approved: 118, rejected: 8, acceptanceRate: 93.7, topUniversity: "University of Melbourne" },
  { id: 6, month: "2026-06", applications: 155, submitted: 140, pending: 15, approved: 130, rejected: 10, acceptanceRate: 92.9, topUniversity: "University of Toronto" },
  { id: 7, month: "2026-07", applications: 138, submitted: 122, pending: 11, approved: 112, rejected: 9, acceptanceRate: 93.3, topUniversity: "University of British Columbia" },
  { id: 8, month: "2026-08", applications: 168, submitted: 152, pending: 16, approved: 142, rejected: 10, acceptanceRate: 93.4, topUniversity: "University of Melbourne" },
];

const statusOptions = [
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

export default function AdmissionReportPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockAdmissionData.filter((item) => {
      if (searchText && !item.month.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [searchText]);

  const totalApplications = useMemo(() => filteredData.reduce((sum, item) => sum + item.applications, 0), [filteredData]);
  const avgAcceptance = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.acceptanceRate, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const topUniversity = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredData.forEach((item) => { counts[item.topUniversity] = (counts[item.topUniversity] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  }, [filteredData]);

  const columns = [
    { title: "Month", dataIndex: "month", key: "month", render: (val: string) => dayjs(val).format("MMM YYYY") },
    { title: "Applications", dataIndex: "applications", key: "applications", sorter: (a: any, b: any) => a.applications - b.applications },
    { title: "Submitted", dataIndex: "submitted", key: "submitted" },
    { title: "Pending", dataIndex: "pending", key: "pending", render: (val: number) => <Tag color="warning">{val}</Tag> },
    { title: "Approved", dataIndex: "approved", key: "approved", render: (val: number) => <Tag color="success">{val}</Tag> },
    { title: "Rejected", dataIndex: "rejected", key: "rejected", render: (val: number) => <Tag color="error">{val}</Tag> },
    { title: "Acceptance Rate (%)", dataIndex: "acceptanceRate", key: "acceptanceRate", render: (val: number) => <Tag color="blue">{val}%</Tag> },
    { title: "Top University", dataIndex: "topUniversity", key: "topUniversity", render: (val: string) => <Tag>{val}</Tag> },
  ];

  const handleReset = () => {
    setDateRange(null);
    setStatusFilter(null);
    setSearchText("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Admission Report</h1>
          <p className="text-sm text-gray-500 mt-1">Application and admission statistics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Applications"
          value={String(totalApplications)}
          icon={FileText}
          change="18.5%"
          up={true}
        />
        <StatCard
          label="Acceptance Rate"
          value={`${avgAcceptance}%`}
          icon={TrendingUp}
          change="2.3%"
          up={true}
        />
        <StatCard
          label="Top University"
          value={topUniversity}
          icon={Building2}
        />
        <StatCard
          label="Processing Time"
          value="3.2 days"
          icon={Clock}
          change="5.0%"
          up={true}
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <RangePicker
              value={dateRange as any}
              onChange={(dates) => setDateRange(dates as any)}
              className="w-64"
            />
            <Select
              placeholder="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={statusOptions}
              allowClear
              className="w-40"
            />
            <Input
              placeholder="Search..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
            />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            scroll={{ x: 1100 }}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
