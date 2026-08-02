"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, DatePicker, Progress } from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  DownloadOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { BarChart3, DollarSign, Star, TrendingUp } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const mockPackageData = [
  { id: 1, packageName: "Premium Consultation", totalSold: 125, revenue: 62500, avgPrice: 500, mostPopular: true, satisfaction: 4.8 },
  { id: 2, packageName: "Standard Processing", totalSold: 210, revenue: 42000, avgPrice: 200, mostPopular: true, satisfaction: 4.5 },
  { id: 3, packageName: "Express Visa Service", totalSold: 85, revenue: 51000, avgPrice: 600, mostPopular: false, satisfaction: 4.7 },
  { id: 4, packageName: "Document Review", totalSold: 178, revenue: 26700, avgPrice: 150, mostPopular: true, satisfaction: 4.3 },
  { id: 5, packageName: "University Placement", totalSold: 62, revenue: 93000, avgPrice: 1500, mostPopular: false, satisfaction: 4.9 },
  { id: 6, packageName: "Pre-Departure Orientation", totalSold: 145, revenue: 21750, avgPrice: 150, mostPopular: false, satisfaction: 4.4 },
];

const packageOptions = [
  { value: "Premium Consultation", label: "Premium Consultation" },
  { value: "Standard Processing", label: "Standard Processing" },
  { value: "Express Visa Service", label: "Express Visa Service" },
  { value: "Document Review", label: "Document Review" },
  { value: "University Placement", label: "University Placement" },
  { value: "Pre-Departure Orientation", label: "Pre-Departure Orientation" },
];

export default function PackageSalesReportPage() {
  const [packageFilter, setPackageFilter] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockPackageData.filter((item) => {
      if (packageFilter && item.packageName !== packageFilter) return false;
      if (searchText && !item.packageName.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [packageFilter, searchText]);

  const totalSold = useMemo(() => filteredData.reduce((sum, item) => sum + item.totalSold, 0), [filteredData]);
  const totalRevenue = useMemo(() => filteredData.reduce((sum, item) => sum + item.revenue, 0), [filteredData]);
  const topPackage = useMemo(() => {
    return filteredData.sort((a, b) => b.totalSold - a.totalSold)[0]?.packageName || "N/A";
  }, [filteredData]);
  const avgSatisfaction = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.satisfaction, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);

  const columns = [
    { title: "Package", dataIndex: "packageName", key: "packageName", render: (val: string) => <span style={{ fontWeight: 500 }}>{val}</span> },
    { title: "Units Sold", dataIndex: "totalSold", key: "totalSold", sorter: (a: any, b: any) => a.totalSold - b.totalSold },
    { title: "Revenue", dataIndex: "revenue", key: "revenue", render: (val: number) => <Tag color="success">Tk {val.toLocaleString()}</Tag>, sorter: (a: any, b: any) => a.revenue - b.revenue },
    { title: "Avg Price", dataIndex: "avgPrice", key: "avgPrice", render: (val: number) => `Tk ${val}` },
    { title: "Popular", dataIndex: "mostPopular", key: "mostPopular", render: (val: boolean) => val ? <Tag color="gold">★ Popular</Tag> : <Tag>-</Tag> },
    { title: "Satisfaction", dataIndex: "satisfaction", key: "satisfaction", render: (val: number) => <Progress percent={val * 20} size="small" format={() => `${val} ★`} /> },
  ];

  const handleReset = () => {
    setPackageFilter(null);
    setDateRange(null);
    setSearchText("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Package Sales Report</h1>
          <p className="text-sm text-gray-500 mt-1">Service package sales analytics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Packages Sold"
          value={String(totalSold)}
          icon={BarChart3}
          change="22.5%"
          up={true}
        />
        <StatCard
          label="Total Revenue"
          value={`Tk ${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          change="18.3%"
          up={true}
        />
        <StatCard
          label="Top Package"
          value={topPackage}
          icon={Star}
        />
        <StatCard
          label="Avg Satisfaction"
          value={`${avgSatisfaction} ★`}
          icon={TrendingUp}
          change="3.1%"
          up={true}
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Select
              placeholder="Package"
              value={packageFilter}
              onChange={setPackageFilter}
              options={packageOptions}
              allowClear
              className="w-40"
            />
            <RangePicker
              value={dateRange as any}
              onChange={(dates) => setDateRange(dates as any)}
              className="w-64"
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
