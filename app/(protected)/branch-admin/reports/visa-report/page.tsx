"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, DatePicker } from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  DownloadOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { FileText, TrendingUp, Globe, Clock } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockVisaData = [
  { id: 1, month: "2026-01", applications: 68, approved: 58, rejected: 5, pending: 5, successRate: 85.3, topDestination: "Canada", avgProcessingDays: 18 },
  { id: 2, month: "2026-02", applications: 75, approved: 65, rejected: 6, pending: 4, successRate: 86.7, topDestination: "Australia", avgProcessingDays: 16 },
  { id: 3, month: "2026-03", applications: 82, approved: 72, rejected: 5, pending: 5, successRate: 87.8, topDestination: "Canada", avgProcessingDays: 15 },
  { id: 4, month: "2026-04", applications: 70, approved: 61, rejected: 6, pending: 3, successRate: 87.1, topDestination: "United Kingdom", avgProcessingDays: 14 },
  { id: 5, month: "2026-05", applications: 88, approved: 78, rejected: 6, pending: 4, successRate: 88.6, topDestination: "Australia", avgProcessingDays: 13 },
  { id: 6, month: "2026-06", applications: 95, approved: 85, rejected: 7, pending: 3, successRate: 89.5, topDestination: "Canada", avgProcessingDays: 12 },
  { id: 7, month: "2026-07", applications: 90, approved: 81, rejected: 6, pending: 3, successRate: 90.0, topDestination: "United Kingdom", avgProcessingDays: 12 },
  { id: 8, month: "2026-08", applications: 102, approved: 93, rejected: 5, pending: 4, successRate: 91.2, topDestination: "Canada", avgProcessingDays: 11 },
];

const destinationOptions = [
  { value: "Canada", label: "Canada" },
  { value: "Australia", label: "Australia" },
  { value: "United Kingdom", label: "United Kingdom" },
  { value: "USA", label: "USA" },
  { value: "New Zealand", label: "New Zealand" },
];

export default function VisaReportPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [destinationFilter, setDestinationFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockVisaData.filter((item) => {
      if (destinationFilter && item.topDestination !== destinationFilter) return false;
      if (searchText && !item.month.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [destinationFilter, searchText]);

  const totalApplications = useMemo(() => filteredData.reduce((sum, item) => sum + item.applications, 0), [filteredData]);
  const avgSuccessRate = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.successRate, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const topDestination = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredData.forEach((item) => { counts[item.topDestination] = (counts[item.topDestination] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  }, [filteredData]);
  const avgProcessingDays = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.avgProcessingDays, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);

  const columns = [
    { title: "Month", dataIndex: "month", key: "month", render: (val: string) => dayjs(val).format("MMM YYYY") },
    { title: "Applications", dataIndex: "applications", key: "applications", sorter: (a: any, b: any) => a.applications - b.applications },
    { title: "Approved", dataIndex: "approved", key: "approved", render: (val: number) => <Tag color="success">{val}</Tag> },
    { title: "Rejected", dataIndex: "rejected", key: "rejected", render: (val: number) => <Tag color="error">{val}</Tag> },
    { title: "Pending", dataIndex: "pending", key: "pending", render: (val: number) => <Tag color="warning">{val}</Tag> },
    { title: "Success Rate (%)", dataIndex: "successRate", key: "successRate", render: (val: number) => <Tag color="blue">{val}%</Tag> },
    { title: "Top Destination", dataIndex: "topDestination", key: "topDestination", render: (val: string) => <Tag>{val}</Tag> },
    { title: "Avg Days", dataIndex: "avgProcessingDays", key: "avgProcessingDays", render: (val: number) => <Tag>{val} days</Tag> },
  ];

  const handleReset = () => {
    setDateRange(null);
    setDestinationFilter(null);
    setSearchText("");
  };

  return (
    <div>
      <Breadcrumb />
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 4 }}>Visa Report</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>Visa application success rates and analytics</p>

      <StatCardGrid>
        <StatCard
          label="Total Applications"
          value={String(totalApplications)}
          icon={FileText}
          change="20.5%"
          up={true}
        />
        <StatCard
          label="Success Rate"
          value={`${avgSuccessRate}%`}
          icon={TrendingUp}
          change="4.2%"
          up={true}
        />
        <StatCard
          label="Top Destination"
          value={topDestination}
          icon={Globe}
        />
        <StatCard
          label="Avg Processing Time"
          value={`${avgProcessingDays} days`}
          icon={Clock}
          change="12.5%"
          up={true}
        />
      </StatCardGrid>

      <Card>
        <CardHeader
          title="Visa Analytics"
          action={
            <Space>
              <Button icon={<DownloadOutlined />} style={{ transition: "none" }}>Export CSV</Button>
              <Button icon={<FileTextOutlined />} style={{ transition: "none" }}>Export PDF</Button>
            </Space>
          }
        />
        <CardPadding>
          <Space style={{ marginBottom: 16 }} wrap>
            <RangePicker
              value={dateRange as any}
              onChange={(dates) => setDateRange(dates as any)}
              style={{ width: 280 }}
            />
            <Select
              placeholder="Destination"
              value={destinationFilter}
              onChange={setDestinationFilter}
              options={destinationOptions}
              allowClear
              style={{ width: 180 }}
            />
            <Input
              placeholder="Search..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 200 }}
            />
            <Button icon={<ReloadOutlined />} onClick={handleReset} style={{ transition: "none" }}>Reset</Button>
          </Space>

          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total) => `Total ${total} records`,
            }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
