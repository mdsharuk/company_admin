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
import { DollarSign, TrendingUp, Clock, AlertCircle } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockPaymentData = [
  { id: 1, month: "2026-01", totalInvoiced: 125000, totalReceived: 108500, totalPending: 12500, totalOverdue: 4000, collectionRate: 86.8, avgPaymentTime: 12 },
  { id: 2, month: "2026-02", totalInvoiced: 142000, totalReceived: 125800, totalPending: 13200, totalOverdue: 3000, collectionRate: 88.6, avgPaymentTime: 11 },
  { id: 3, month: "2026-03", totalInvoiced: 158000, totalReceived: 142200, totalPending: 12800, totalOverdue: 3000, collectionRate: 90.0, avgPaymentTime: 10 },
  { id: 4, month: "2026-04", totalInvoiced: 135000, totalReceived: 121500, totalPending: 10500, totalOverdue: 3000, collectionRate: 90.0, avgPaymentTime: 10 },
  { id: 5, month: "2026-05", totalInvoiced: 168000, totalReceived: 155000, totalPending: 10000, totalOverdue: 3000, collectionRate: 92.3, avgPaymentTime: 9 },
  { id: 6, month: "2026-06", totalInvoiced: 182000, totalReceived: 169200, totalPending: 10800, totalOverdue: 2000, collectionRate: 92.9, avgPaymentTime: 8 },
  { id: 7, month: "2026-07", totalInvoiced: 175000, totalReceived: 163000, totalPending: 9500, totalOverdue: 2500, collectionRate: 93.1, avgPaymentTime: 8 },
  { id: 8, month: "2026-08", totalInvoiced: 198000, totalReceived: 186200, totalPending: 10000, totalOverdue: 1800, collectionRate: 94.0, avgPaymentTime: 7 },
];

const statusOptions = [
  { value: "received", label: "Received" },
  { value: "pending", label: "Pending" },
  { value: "overdue", label: "Overdue" },
];

export default function PaymentSummaryPage() {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockPaymentData.filter((item) => {
      if (searchText && !item.month.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [searchText]);

  const totalRevenue = useMemo(() => filteredData.reduce((sum, item) => sum + item.totalReceived, 0), [filteredData]);
  const avgCollection = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.collectionRate, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const avgPaymentTime = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.avgPaymentTime, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const totalOutstanding = useMemo(() => filteredData.reduce((sum, item) => sum + item.totalPending + item.totalOverdue, 0), [filteredData]);

  const columns = [
    { title: "Month", dataIndex: "month", key: "month", render: (val: string) => dayjs(val).format("MMM YYYY") },
    { title: "Invoiced", dataIndex: "totalInvoiced", key: "totalInvoiced", render: (val: number) => `$${val.toLocaleString()}`, sorter: (a: any, b: any) => a.totalInvoiced - b.totalInvoiced },
    { title: "Received", dataIndex: "totalReceived", key: "totalReceived", render: (val: number) => <Tag color="success">${val.toLocaleString()}</Tag> },
    { title: "Pending", dataIndex: "totalPending", key: "totalPending", render: (val: number) => <Tag color="warning">${val.toLocaleString()}</Tag> },
    { title: "Overdue", dataIndex: "totalOverdue", key: "totalOverdue", render: (val: number) => <Tag color="error">${val.toLocaleString()}</Tag> },
    { title: "Collection Rate (%)", dataIndex: "collectionRate", key: "collectionRate", render: (val: number) => <Tag color="blue">{val}%</Tag> },
    { title: "Avg Payment Days", dataIndex: "avgPaymentTime", key: "avgPaymentTime", render: (val: number) => <Tag>{val} days</Tag> },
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
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payment Report</h1>
          <p className="text-sm text-gray-500 mt-1">Financial overview and payment analytics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          change="14.2%"
          up={true}
        />
        <StatCard
          label="Collection Rate"
          value={`${avgCollection}%`}
          icon={TrendingUp}
          change="3.8%"
          up={true}
        />
        <StatCard
          label="Avg Payment Time"
          value={`${avgPaymentTime} days`}
          icon={Clock}
          change="6.5%"
          up={true}
        />
        <StatCard
          label="Outstanding"
          value={`$${totalOutstanding.toLocaleString()}`}
          icon={AlertCircle}
          change="8.2%"
          up={false}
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
