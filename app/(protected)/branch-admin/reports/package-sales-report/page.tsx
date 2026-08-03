"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Award, DollarSign, Package, ShoppingBag, Star, TrendingUp } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type PackageRow = { key: string; packageName: string; unitsSold: number; revenue: number; topSelling: boolean };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const PACKAGE_DATA: PackageRow[] = [
  { key: "1", packageName: "Standard Processing", unitsSold: 210, revenue: 420000, topSelling: true },
  { key: "2", packageName: "Document Review", unitsSold: 178, revenue: 267000, topSelling: false },
  { key: "3", packageName: "Pre-Departure Orientation", unitsSold: 145, revenue: 217500, topSelling: false },
  { key: "4", packageName: "Premium Consultation", unitsSold: 125, revenue: 625000, topSelling: false },
  { key: "5", packageName: "Express Visa Service", unitsSold: 85, revenue: 510000, topSelling: false },
  { key: "6", packageName: "University Placement", unitsSold: 62, revenue: 930000, topSelling: false },
];

const totalUnits = PACKAGE_DATA.reduce((sum, p) => sum + p.unitsSold, 0);
const totalRevenue = PACKAGE_DATA.reduce((sum, p) => sum + p.revenue, 0);
const topSelling = PACKAGE_DATA.reduce((a, b) => (b.unitsSold > a.unitsSold ? b : a)).packageName;

const columns: ColumnsType<PackageRow> = [
  {
    title: "Package",
    dataIndex: "packageName",
    key: "packageName",
    render: (val: string) => (
      <span className="flex items-center gap-2">
        <span className="font-medium text-gray-900">{val}</span>
        {val === topSelling && <Tag color="gold">★ Top-Selling</Tag>}
      </span>
    ),
  },
  { title: "Units Sold", dataIndex: "unitsSold", key: "unitsSold", sorter: (a, b) => a.unitsSold - b.unitsSold },
  {
    title: "Revenue Generated",
    dataIndex: "revenue",
    key: "revenue",
    render: (val: number) => <span className="font-medium text-gray-900">Tk {val.toLocaleString()}</span>,
    sorter: (a, b) => a.revenue - b.revenue,
  },
  {
    title: "Market Share",
    dataIndex: "unitsSold",
    key: "share",
    render: (value: number) => `${((value / totalUnits) * 100).toFixed(1)}%`,
  },
];

export default function PackageSalesReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const highestRevenue = PACKAGE_DATA.reduce((a, b) => (b.revenue > a.revenue ? b : a)).packageName;
  const avgPackagePrice = totalUnits > 0 ? Math.round(totalRevenue / totalUnits) : 0;

  const handleReset = () => setDateRange(null);

  const chartData = PACKAGE_DATA.map((item) => ({
    label: item.packageName.length > 12 ? item.packageName.substring(0, 11) + "…" : item.packageName,
    values: [item.unitsSold],
  }));

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Package Sales Report</h1>
          <p className="text-sm text-gray-500 mt-1">Service package sales and revenue analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Units Sold" value={String(totalUnits)} icon={ShoppingBag} change="22.5%" up />
        <StatCard label="Total Revenue Generated" value={`Tk ${totalRevenue.toLocaleString()}`} icon={DollarSign} change="18.3%" up />
        <StatCard label="Top-Selling Package" value={topSelling} icon={Star} />
        <StatCard label="Highest Revenue" value={highestRevenue} icon={Award} />
        <StatCard label="Avg Package Price" value={`Tk ${avgPackagePrice.toLocaleString()}`} icon={TrendingUp} change="4.6%" up />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Units Sold by Package</span>
              <span className="text-xs text-gray-400">Total {totalUnits} units</span>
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
          <BarChart data={chartData} colors={["bg-blue-500"]} />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Package Sales Breakdown</h3>
              <p className="text-xs text-gray-400 mt-0.5">Units sold and revenue generated by each package</p>
            </div>
            <Package size={18} className="text-gray-300" />
          </div>
          <Table
            columns={columns}
            dataSource={PACKAGE_DATA}
            rowKey="key"
            pagination={false}
            scroll={{ x: 700 }}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                <Table.Summary.Cell index={1}><span className="font-semibold">{totalUnits}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={2}><span className="font-semibold">Tk {totalRevenue.toLocaleString()}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={3}><span className="font-semibold">100%</span></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
