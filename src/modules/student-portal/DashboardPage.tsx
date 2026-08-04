"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Progress, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  FileText,
  BadgeCheck,
  Plane,
  ListTodo,
  Wallet,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardHeader,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  studentApplications,
  studentVisa,
  studentTasks,
  studentInvoices,
  studentStatCards,
} from "@/data/student-portal.data";
import type {
  StudentApplication,
  StudentInvoice,
  StudentTask,
} from "@/types/student-portal.types";

interface DashboardPageProps {
  activeSection?: string;
}

const appStatusColor: Record<string, string> = {
  Draft: "default",
  Submitted: "blue",
  Pending: "orange",
  "Offer Received": "green",
  Rejected: "red",
};

const invoiceStatusColor: Record<string, string> = {
  Paid: "green",
  Partial: "orange",
  Unpaid: "red",
};

const taskStatusColor: Record<string, string> = {
  Pending: "orange",
  Completed: "green",
  Overdue: "red",
};

export default function DashboardPage({ activeSection }: DashboardPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "application-overview",
      label: "Application Overview",
      children: <ApplicationOverview />,
    },
    {
      key: "visa-overview",
      label: "Visa Overview",
      children: <VisaOverview />,
    },
    {
      key: "payment-summary",
      label: "Payment Summary",
      children: <PaymentSummary />,
    },
    {
      key: "pending-tasks",
      label: "Pending Tasks",
      children: <PendingTasks />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "application-overview";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Dashboard" },
        ]}
      />

      <StatCardGrid>
        <StatCard
          label="Total Applications"
          value={String(studentStatCards.totalApplications)}
          change="+1 this month"
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Offers Received"
          value={String(studentStatCards.offersReceived)}
          change="16%"
          icon={BadgeCheck}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Visa Progress"
          value={`${studentStatCards.visaProgress}%`}
          icon={Plane}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Pending Tasks"
          value={String(studentStatCards.pendingTasks)}
          change="2 due soon"
          up={false}
          icon={ListTodo}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Amount Due"
          value={`$${studentStatCards.unpaidAmount}`}
          change="awaiting"
          up={false}
          icon={Wallet}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          label="Verified Documents"
          value={String(studentStatCards.verifiedDocuments)}
          icon={CheckCircle}
          color="bg-cyan-50 text-cyan-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader
            title="Application & Visa Summary"
            description="Track your application, visa, payments and pending tasks in one place."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/dashboard/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function ApplicationOverview() {
  const columns: ColumnsType<StudentApplication> = [
    {
      title: "Application ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "University", dataIndex: "university", key: "university" },
    { title: "Course", dataIndex: "course", key: "course" },
    { title: "Country", dataIndex: "country", key: "country" },
    { title: "Intake", dataIndex: "intake", key: "intake" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={appStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentApplications}
      pagination={false}
      scroll={{ x: 720 }}
    />
  );
}

function VisaOverview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Overall Visa Progress</p>
          <Progress percent={studentVisa.overallProgress} strokeColor="#0B3A5D" />
          <p className="text-xs text-gray-500 mt-1">
            Current stage:{" "}
            <span className="font-medium">{studentVisa.stage}</span>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-gray-200 p-3">
            <p className="text-xs text-gray-500">Medical</p>
            <p className="text-sm font-semibold mt-1">
              {studentVisa.medical.status}
            </p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3">
            <p className="text-xs text-gray-500">Biometric</p>
            <p className="text-sm font-semibold mt-1">
              {studentVisa.biometric.status}
            </p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3">
            <p className="text-xs text-gray-500">Result</p>
            <p className="text-sm font-semibold mt-1">
              {studentVisa.result.status}
            </p>
          </div>
        </div>
      </div>
      <Card>
        <CardPadding>
          <CardHeader
            title="Visa Checklist"
            description={`${studentVisa.checklist.filter((c) => c.status === "Completed").length}/${studentVisa.checklist.length} completed`}
          />
          <ul className="space-y-2">
            {studentVisa.checklist.map((c) => (
              <li
                key={c.item}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-gray-700">{c.item}</span>
                <Tag
                  color={
                    c.status === "Completed"
                      ? "green"
                      : c.status === "Pending"
                        ? "orange"
                        : "blue"
                  }
                >
                  {c.status}
                </Tag>
              </li>
            ))}
          </ul>
        </CardPadding>
      </Card>
    </div>
  );
}

function PaymentSummary() {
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

  const totalInvoiced = studentInvoices.reduce((s, i) => s + i.amount, 0);
  const totalPaid = studentInvoices.reduce((s, i) => s + i.paidAmount, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Total Invoiced</p>
          <p className="text-lg font-bold text-gray-900">
            ${totalInvoiced.toLocaleString()}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Total Paid</p>
          <p className="text-lg font-bold text-emerald-600">
            ${totalPaid.toLocaleString()}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-3">
          <p className="text-xs text-gray-500">Outstanding</p>
          <p className="text-lg font-bold text-red-600">
            ${(totalInvoiced - totalPaid).toLocaleString()}
          </p>
        </div>
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={studentInvoices}
        pagination={false}
        scroll={{ x: 640 }}
      />
    </div>
  );
}

function PendingTasks() {
  const pending = studentTasks.filter((t) => t.status !== "Completed");
  const columns: ColumnsType<StudentTask> = [
    { title: "Task", dataIndex: "title", key: "title" },
    {
      title: "Related To",
      dataIndex: "relatedTo",
      key: "relatedTo",
      render: (v: string) => <Tag>{v}</Tag>,
    },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={taskStatusColor[v]}>{v}</Tag>,
    },
    {
      title: "",
      key: "action",
      render: () => (
        <Button
          type="link"
          className="!p-0"
          style={{ color: "#0B3A5D" }}
          icon={<ArrowRight size={14} />}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Table
        rowKey="id"
        columns={columns}
        dataSource={pending}
        pagination={false}
        scroll={{ x: 640 }}
      />
      <p className="text-xs text-gray-500">
        {pending.length} task(s) awaiting your action.
      </p>
    </div>
  );
}
