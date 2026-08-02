"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, DatePicker, Tabs } from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  DownloadOutlined,
  FilterOutlined,
  BarChartOutlined,
  FileTextOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { BarChart3, TrendingUp, Users, Target, FileText } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockLeadData = [
  { id: 1, month: "2026-01", newLeads: 145, contacted: 120, qualified: 85, converted: 42, lost: 18, conversionRate: 35.0, topSource: "Website" },
  { id: 2, month: "2026-02", newLeads: 168, contacted: 142, qualified: 98, converted: 51, lost: 22, conversionRate: 35.9, topSource: "Referral" },
  { id: 3, month: "2026-03", newLeads: 192, contacted: 165, qualified: 112, converted: 63, lost: 15, conversionRate: 36.3, topSource: "Social Media" },
  { id: 4, month: "2026-04", newLeads: 178, contacted: 150, qualified: 104, converted: 55, lost: 20, conversionRate: 36.7, topSource: "Website" },
  { id: 5, month: "2026-05", newLeads: 205, contacted: 178, qualified: 125, converted: 72, lost: 19, conversionRate: 37.6, topSource: "Referral" },
  { id: 6, month: "2026-06", newLeads: 220, contacted: 190, qualified: 138, converted: 81, lost: 16, conversionRate: 38.6, topSource: "Social Media" },
  { id: 7, month: "2026-07", newLeads: 198, contacted: 170, qualified: 118, converted: 68, lost: 21, conversionRate: 38.2, topSource: "Website" },
  { id: 8, month: "2026-08", newLeads: 235, contacted: 205, qualified: 150, converted: 89, lost: 18, conversionRate: 39.6, topSource: "Referral" },
];

const sourceOptions = [
  { value: "Website", label: "Website" },
  { value: "Referral", label: "Referral" },
  { value: "Social Media", label: "Social Media" },
  { value: "Walk-in", label: "Walk-in" },
];

export default function BranchLeadReportPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockLeadData.filter((item) => {
      if (sourceFilter && item.topSource !== sourceFilter) return false;
      if (searchText && !item.month.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [sourceFilter, searchText]);

  const totalLeads = useMemo(() => filteredData.reduce((sum, item) => sum + item.newLeads, 0), [filteredData]);
  const avgConversion = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.conversionRate, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const topSource = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredData.forEach((item) => { counts[item.topSource] = (counts[item.topSource] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  }, [filteredData]);
  const avgMonthlyLeads = useMemo(() => Math.round(totalLeads / (filteredData.length || 1)), [totalLeads, filteredData]);

  const columns = [
    { title: "Month", dataIndex: "month", key: "month", render: (val: string) => dayjs(val).format("MMM YYYY") },
    { title: "New Leads", dataIndex: "newLeads", key: "newLeads", sorter: (a: any, b: any) => a.newLeads - b.newLeads },
    { title: "Contacted", dataIndex: "contacted", key: "contacted" },
    { title: "Qualified", dataIndex: "qualified", key: "qualified" },
    { title: "Converted", dataIndex: "converted", key: "converted", render: (val: number) => <Tag color="success">{val}</Tag> },
    { title: "Lost", dataIndex: "lost", key: "lost", render: (val: number) => <Tag color="error">{val}</Tag> },
    { title: "Conversion Rate (%)", dataIndex: "conversionRate", key: "conversionRate", render: (val: number) => <Tag color="blue">{val}%</Tag> },
    { title: "Top Source", dataIndex: "topSource", key: "topSource", render: (val: string) => <Tag>{val}</Tag> },
  ];

  const handleReset = () => {
    setDateRange(null);
    setSourceFilter(null);
    setSearchText("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Lead Report</h1>
          <p className="text-sm text-gray-500 mt-1">Lead generation and conversion analytics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Leads"
          value={String(totalLeads)}
          icon={BarChart3}
          change="12.5%"
          up={true}
        />
        <StatCard
          label="Conversion Rate"
          value={`${avgConversion}%`}
          icon={TrendingUp}
          change="3.2%"
          up={true}
        />
        <StatCard
          label="Top Source"
          value={topSource}
          icon={Target}
        />
        <StatCard
          label="Avg Monthly Leads"
          value={String(avgMonthlyLeads)}
          icon={Users}
          change="8.1%"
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
              placeholder="Source"
              value={sourceFilter}
              onChange={setSourceFilter}
              options={sourceOptions}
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
