"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Button, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  studentInvoices,
  studentPayments,
  studentPackages,
} from "@/data/student-portal.data";
import type { StudentInvoice, StudentPayment } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface PaymentsPageProps {
  activeSection?: string;
}

const invoiceStatusColor: Record<string, string> = {
  Paid: "green",
  Partial: "orange",
  Unpaid: "red",
};

export default function PaymentsPage({ activeSection }: PaymentsPageProps) {
  const router = useRouter();

  const totalInvoiced = studentInvoices.reduce((s, i) => s + i.amount, 0);
  const totalPaid = studentInvoices.reduce((s, i) => s + i.paidAmount, 0);

  const tabs = [
    {
      key: "invoice-list",
      label: "Invoice List",
      children: <InvoiceList />,
    },
    {
      key: "package-invoice",
      label: "Package Invoice",
      children: <PackageInvoice />,
    },
    {
      key: "payment-history",
      label: "Payment History",
      children: <PaymentHistory />,
    },
    {
      key: "due-payments",
      label: "Due Payments",
      children: <DuePayments />,
    },
    {
      key: "receipt-download",
      label: "Receipt Download",
      children: <ReceiptDownload />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "invoice-list";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Payments" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MiniStat label="Total Invoiced" value={`$${totalInvoiced.toLocaleString()}`} />
        <MiniStat label="Total Paid" value={`$${totalPaid.toLocaleString()}`} />
        <MiniStat label="Outstanding" value={`$${(totalInvoiced - totalPaid).toLocaleString()}`} />
      </div>

      <Card>
        <CardPadding>
          <CardHeader
            title="Payments"
            description="View your invoices, payment history, due payments and receipts."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/payments/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function InvoiceList() {
  const columns: ColumnsType<StudentInvoice> = [
    {
      title: "Invoice ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Issued On", dataIndex: "issuedDate", key: "issuedDate" },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (v: number) => `$${v.toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={invoiceStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentInvoices}
      pagination={false}
      scroll={{ x: 720 }}
    />
  );
}

function PackageInvoice() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {studentPackages.map((p) => {
        const inv = studentInvoices.find((i) => i.title.includes(p.name.split("(")[0].trim()));
        return (
          <Card key={p.id}>
            <CardPadding>
              <CardHeader
                title={p.name}
                description={`Purchased ${p.purchasedDate}`}
              />
              <Descriptions
                bordered
                size="small"
                column={1}
                items={[
                  { key: "1", label: "Package Price", children: `$${p.price.toLocaleString()}` },
                  {
                    key: "2",
                    label: "Invoice",
                    children: inv ? `${inv.id} (${inv.status})` : "â€”",
                  },
                  {
                    key: "3",
                    label: "Paid",
                    children: inv ? `$${inv.paidAmount.toLocaleString()}` : "â€”",
                  },
                ]}
              />
            </CardPadding>
          </Card>
        );
      })}
    </div>
  );
}

function PaymentHistory() {
  const columns: ColumnsType<StudentPayment> = [
    {
      title: "Payment ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "Invoice", dataIndex: "invoiceId", key: "invoiceId" },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Method", dataIndex: "method", key: "method" },
    { title: "Reference", dataIndex: "reference", key: "reference" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (v: number) => <span className="font-semibold">${v.toLocaleString()}</span>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentPayments}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}

function DuePayments() {
  const due = studentInvoices.filter((i) => i.status !== "Paid");
  const columns: ColumnsType<StudentInvoice> = [
    {
      title: "Invoice ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
    {
      title: "Balance",
      key: "balance",
      render: (_, record) => `$${(record.amount - record.paidAmount).toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={invoiceStatusColor[v]}>{v}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Button type="primary" size="small" style={navyButtonStyle}>
          Pay Now
        </Button>
      ),
    },
  ];

  if (due.length === 0) {
    return <p className="text-sm text-gray-500">No outstanding payments. All invoices are settled.</p>;
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={due}
      pagination={false}
      scroll={{ x: 720 }}
    />
  );
}

function ReceiptDownload() {
  const columns: ColumnsType<StudentPayment> = [
    { title: "Payment ID", dataIndex: "id", key: "id", render: (v: string) => <span className="font-medium">{v}</span> },
    { title: "Invoice", dataIndex: "invoiceId", key: "invoiceId" },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (v: number) => `$${v.toLocaleString()}`,
    },
    {
      title: "Receipt",
      key: "receipt",
      render: () => (
        <Button
          type="primary"
          size="small"
          style={navyButtonStyle}
          icon={<DownloadOutlined />}
        >
          Download
        </Button>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentPayments}
      pagination={false}
      scroll={{ x: 560 }}
    />
  );
}