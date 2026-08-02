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
import { Users, TrendingUp, Globe, BarChart3 } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockStudentData = [
  { id: 1, month: "2026-01", newEnrollments: 42, activeStudents: 310, completed: 28, withdrawn: 8, retentionRate: 97.4, topCountry: "Nigeria" },
  { id: 2, month: "2026-02", newEnrollments: 55, activeStudents: 352, completed: 35, withdrawn: 12, retentionRate: 96.7, topCountry: "India" },
  { id: 3, month: "2026-03", newEnrollments: 61, activeStudents: 398, completed: 41, withdrawn: 10, retentionRate: 97.5, topCountry: "Nigeria" },
  { id: 4, month: "2026-04", newEnrollments: 48, activeStudents: 420, completed: 38, withdrawn: 15, retentionRate: 96.5, topCountry: "Philippines" },
  { id: 5, month: "2026-05", newEnrollments: 72, activeStudents: 475, completed: 45, withdrawn: 9, retentionRate: 98.1, topCountry: "India" },
  { id: 6, month: "2026-06", newEnrollments: 65, activeStudents: 512, completed: 52, withdrawn: 11, retentionRate: 97.9, topCountry: "Nigeria" },
  { id: 7, month: "2026-07", newEnrollments: 58, activeStudents: 540, completed: 48, withdrawn: 14, retentionRate: 97.4, topCountry: "Pakistan" },
  { id: 8, month: "2026-08", newEnrollments: 78, activeStudents: 598, completed: 55, withdrawn: 10, retentionRate: 98.3, topCountry: "India" },
];

const countryOptions = [
  { value: "Nigeria", label: "Nigeria" },
  { value: "India", label: "India" },
  { value: "Philippines", label: "Philippines" },
  { value: "Pakistan", label: "Pakistan" },
  { value: "Ghana", label: "Ghana" },
];

export default function BranchStudentReportPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [countryFilter, setCountryFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockStudentData.filter((item) => {
      if (countryFilter && item.topCountry !== countryFilter) return false;
      if (searchText && !item.month.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [countryFilter, searchText]);

  const totalStudents = useMemo(() => filteredData.reduce((sum, item) => sum + item.newEnrollments, 0), [filteredData]);
  const avgRetention = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.retentionRate, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const topCountry = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredData.forEach((item) => { counts[item.topCountry] = (counts[item.topCountry] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  }, [filteredData]);
  const monthlyAvg = useMemo(() => Math.round(totalStudents / (filteredData.length || 1)), [totalStudents, filteredData]);

  const columns = [
    { title: "Month", dataIndex: "month", key: "month", render: (val: string) => dayjs(val).format("MMM YYYY") },
    { title: "New Enrollments", dataIndex: "newEnrollments", key: "newEnrollments", sorter: (a: any, b: any) => a.newEnrollments - b.newEnrollments },
    { title: "Active", dataIndex: "activeStudents", key: "activeStudents", render: (val: number) => <Tag color="blue">{val}</Tag> },
    { title: "Completed", dataIndex: "completed", key: "completed", render: (val: number) => <Tag color="success">{val}</Tag> },
    { title: "Withdrawn", dataIndex: "withdrawn", key: "withdrawn", render: (val: number) => <Tag color="error">{val}</Tag> },
    { title: "Retention Rate (%)", dataIndex: "retentionRate", key: "retentionRate", render: (val: number) => <Tag color="green">{val}%</Tag> },
    { title: "Top Country", dataIndex: "topCountry", key: "topCountry", render: (val: string) => <Tag>{val}</Tag> },
  ];

  const handleReset = () => {
    setDateRange(null);
    setCountryFilter(null);
    setSearchText("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Student Report</h1>
          <p className="text-sm text-gray-500 mt-1">Student enrollment and progress analytics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Students"
          value={String(totalStudents)}
          icon={Users}
          change="15.3%"
          up={true}
        />
        <StatCard
          label="Retention Rate"
          value={`${avgRetention}%`}
          icon={TrendingUp}
          change="2.1%"
          up={true}
        />
        <StatCard
          label="Top Country"
          value={topCountry}
          icon={Globe}
        />
        <StatCard
          label="Monthly Average"
          value={String(monthlyAvg)}
          icon={BarChart3}
          change="9.8%"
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
              placeholder="Country"
              value={countryFilter}
              onChange={setCountryFilter}
              options={countryOptions}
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
