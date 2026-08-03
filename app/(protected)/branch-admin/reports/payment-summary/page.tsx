"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { BadgePercent, Banknote, Clock, CreditCard, Receipt, TrendingUp, Undo2, Wallet } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type InvoiceRow = { key: string; status: string; count: number; amount: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const INVOICE_REPORT: InvoiceRow[] = [
  { key: "1", status: "Paid", count: 148, amount: 2950000 },
  { key: "2", status: "Partial", count: 32, amount: 570000 },
  { key: "3", status: "Unpaid", count: 41, amount: 660000 },
  { key: "4", status: "Cancelled", count: 12, amount: 180000 },
];

const MONTHLY = [
  { month: "2026-01", invoiced: 420000, collected: 350000 },
  { month: "2026-02", invoiced: 510000, collected: 420000 },
  { month: "2026-03", invoiced: 480000, collected: 390000 },
  { month: "2026-04", invoiced: 550000, collected: 440000 },
  { month: "2026-05", invoiced: 590000, collected: 480000 },
  { month: "2026-06", invoiced: 570000, collected: 465000 },
  { month: "2026-07", invoiced: 620000, collected: 500000 },
  { month: "2026-08", invoiced: 620000, collected: 475000 },
];

const STATUS_COLORS: Record<string, string> = {
  "Paid": "success",
  "Partial": "gold",
  "Unpaid": "warning",
  "Cancelled": "default",
};

export default function PaymentSummaryPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const totalInvoiceAmount = INVOICE_REPORT.reduce((sum, i) => sum + i.amount, 0);
  const totalPaidAmount = INVOICE_REPORT.find((i) => i.status === "Paid")?.amount ?? 0;
  const totalPartial = INVOICE_REPORT.find((i) => i.status === "Partial")?.amount ?? 0;
  const totalDueAmount = INVOICE_REPORT.find((i) => i.status === "Unpaid")?.amount ?? 0;
  const totalDiscount = 180000;
  const totalExpense = 240000;
  const totalCollected = totalPaidAmount + totalPartial;
  const netRevenue = totalCollected - totalExpense;
  const refundAmount = 75000;

  const filteredMonthly = !dateRange || !dateRange[0] || !dateRange[1]
    ? MONTHLY
    : MONTHLY.filter((item) => {
        const m = dayjs(item.month);
        return m.isAfter(dateRange[0]!.subtract(1, "day")) && m.isBefore(dateRange[1]!.add(1, "day"));
      });

  const formatTk = (val: number) => `Tk ${val.toLocaleString()}`;

  const invoiceColumns: ColumnsType<InvoiceRow> = [
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (val: string) => <Tag color={STATUS_COLORS[val]}>{val}</Tag>,
    },
    { title: "Count", dataIndex: "count", key: "count", sorter: (a, b) => a.count - b.count },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (val: number) => <span className="font-medium text-gray-900">{formatTk(val)}</span>,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: "Share",
      dataIndex: "amount",
      key: "share",
      render: (value: number) => `${((value / totalInvoiceAmount) * 100).toFixed(1)}%`,
    },
  ];

  const handleReset = () => setDateRange(null);

  const chartData = filteredMonthly.map((item) => ({
    label: dayjs(item.month).format("MMM"),
    values: [item.invoiced, item.collected],
  }));

  const totalInvoices = INVOICE_REPORT.reduce((sum, i) => sum + i.count, 0);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payment Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Financial overview and invoice collection analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Invoice Amount" value={formatTk(totalInvoiceAmount)} icon={Wallet} change="14.2%" up />
        <StatCard label="Total Paid Amount" value={formatTk(totalCollected)} icon={CreditCard} change="18.5%" up />
        <StatCard label="Total Due Amount" value={formatTk(totalDueAmount)} icon={Clock} change="5.3%" up={false} />
        <StatCard label="Total Discount" value={formatTk(totalDiscount)} icon={BadgePercent} change="3.2%" up />
        <StatCard label="Total Expense" value={formatTk(totalExpense)} icon={Receipt} change="7.1%" up={false} />
        <StatCard label="Net Revenue" value={formatTk(netRevenue)} icon={TrendingUp} change="12.9%" up />
        <StatCard label="Refund Amount" value={formatTk(refundAmount)} icon={Undo2} change="2.4%" up={false} />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Payment Trend</span>
              <span className="text-xs text-gray-400">Invoiced vs collected amounts</span>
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
            labels={["Invoiced", "Collected"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Invoice Report</h3>
              <p className="text-xs text-gray-400 mt-0.5">Invoices grouped by payment status</p>
            </div>
            <Banknote size={18} className="text-gray-300" />
          </div>
          <Table
            columns={invoiceColumns}
            dataSource={INVOICE_REPORT}
            rowKey="key"
            pagination={false}
            scroll={{ x: 600 }}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                <Table.Summary.Cell index={1}><span className="font-semibold">{totalInvoices}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={2}><span className="font-semibold">{formatTk(totalInvoiceAmount)}</span></Table.Summary.Cell>
                <Table.Summary.Cell index={3}><span className="font-semibold">100%</span></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
