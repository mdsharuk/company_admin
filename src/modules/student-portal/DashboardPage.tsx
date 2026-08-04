"use client";

import { useRouter } from "next/navigation";
import { Tabs, Tag, Progress, Button } from "antd";
import {
  FileText,
  BadgeCheck,
  Plane,
  ListTodo,
  Wallet,
  ArrowRight,
  CheckCircle,
  Clock,
  Send,
  Eye,
  Download,
  ExternalLink,
  CircleDot,
} from "lucide-react";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardHeader,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { NAVY } from "./portal-constants";
import {
  studentApplications,
  studentVisa,
  studentTasks,
  studentInvoices,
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

const JOURNEY_STEPS = [
  "Lead",
  "Counselling",
  "Application",
  "Offer",
  "Visa",
  "Enrolment",
];

function getJourneyStep(status: string): number {
  const map: Record<string, number> = {
    Draft: 2,
    Submitted: 2,
    Pending: 3,
    "Offer Received": 4,
    Rejected: 2,
  };
  return map[status] ?? 2;
}

const taskLinkMap: Record<string, string> = {
  Documents: "/portal/documents/upload-documents",
  Visa: "/portal/visa",
  Applications: "/portal/applications",
  Payments: "/portal/payments",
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
          value={String(studentApplications.length)}
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Submitted"
          value={String(
            studentApplications.filter(
              (a) => a.status === "Submitted" || a.status === "Pending"
            ).length
          )}
          icon={Send}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Under Review"
          value={String(
            studentApplications.filter((a) => a.status === "Pending").length
          )}
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Offer Received"
          value={String(
            studentApplications.filter((a) => a.status === "Offer Received")
              .length
          )}
          icon={BadgeCheck}
          color="bg-emerald-50 text-emerald-600"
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
  const highestStep = Math.max(
    ...studentApplications.map((a) => getJourneyStep(a.status)),
    1
  );

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MiniStat
          label="Total Applications"
          value={String(studentApplications.length)}
          color="text-blue-600"
        />
        <MiniStat
          label="Submitted"
          value={String(
            studentApplications.filter(
              (a) => a.status === "Submitted" || a.status === "Pending"
            ).length
          )}
          color="text-violet-600"
        />
        <MiniStat
          label="Under Review"
          value={String(
            studentApplications.filter((a) => a.status === "Pending").length
          )}
          color="text-amber-600"
        />
        <MiniStat
          label="Offer Received"
          value={String(
            studentApplications.filter((a) => a.status === "Offer Received")
              .length
          )}
          color="text-emerald-600"
        />
      </div>

      {/* Journey Stepper */}
      <Card className="!border-gray-200">
        <CardPadding className="!py-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">
            Your Journey
          </p>
          <div className="flex items-center gap-0">
            {JOURNEY_STEPS.map((step, i) => {
              const isCompleted = i < highestStep;
              const isCurrent = i === highestStep - 1;
              return (
                <div
                  key={step}
                  className="flex items-center flex-1 last:flex-none"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                      style={{
                        backgroundColor: isCompleted ? NAVY : "#e5e7eb",
                        color: isCompleted ? "#fff" : "#9ca3af",
                      }}
                    >
                      {isCompleted ? (
                        <CheckCircle size={16} />
                      ) : (
                        <span>{i + 1}</span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] mt-1 whitespace-nowrap ${
                        isCurrent
                          ? "font-semibold"
                          : isCompleted
                            ? "text-gray-700"
                            : "text-gray-400"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  {i < JOURNEY_STEPS.length - 1 && (
                    <div
                      className="flex-1 h-0.5 mx-1 mb-5"
                      style={{
                        backgroundColor:
                          i < highestStep - 1 ? NAVY : "#e5e7eb",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </CardPadding>
      </Card>

      {/* Application List */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">
          Your Applications
        </p>
        <div className="space-y-2">
          {studentApplications.map((app) => (
            <ApplicationRow key={app.id} app={app} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ApplicationRow({ app }: { app: StudentApplication }) {
  const router = useRouter();
  return (
    <div
      className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
      onClick={() => router.push(`/portal/applications`)}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 min-w-0">
        <span className="font-medium text-gray-900 text-sm truncate">
          {app.university}
        </span>
        <span className="text-sm text-gray-500 truncate">{app.course}</span>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <Tag color={appStatusColor[app.status]}>{app.status}</Tag>
        <ArrowRight size={14} style={{ color: NAVY }} />
      </div>
    </div>
  );
}

function VisaOverview() {
  const completedCount = studentVisa.checklist.filter(
    (c) => c.status === "Completed"
  ).length;
  const totalCount = studentVisa.checklist.length;
  const checklistPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MiniStat
          label="Visa File Status"
          value={studentVisa.stage}
          color="text-violet-600"
        />
        <MiniStat
          label="Visa Checklist"
          value={`${checklistPercent}%`}
          color="text-blue-600"
        />
        <MiniStat
          label="Overall Progress"
          value={`${studentVisa.overallProgress}%`}
          color="text-emerald-600"
        />
      </div>

      {/* Progress Bar */}
      <Card className="!border-gray-200">
        <CardPadding className="!py-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Visa Progress
          </p>
          <Progress
            percent={studentVisa.overallProgress}
            strokeColor={NAVY}
            format={(percent) => <span className="font-semibold">{percent}%</span>}
          />
          <p className="text-xs text-gray-500 mt-1">
            Current stage:{" "}
            <span className="font-medium">{studentVisa.stage}</span>
          </p>
        </CardPadding>
      </Card>

      {/* Checklist & Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medical / Biometric / Result */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-gray-700">Sub-Status</p>
          <div className="rounded-lg border border-gray-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Medical Status</span>
              <Tag
                color={
                  studentVisa.medical.status === "Submitted"
                    ? "blue"
                    : "orange"
                }
              >
                {studentVisa.medical.status}
              </Tag>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Biometric Status</span>
              <Tag
                color={
                  studentVisa.biometric.status === "Booked"
                    ? "green"
                    : "orange"
                }
              >
                {studentVisa.biometric.status}
              </Tag>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Visa Result</span>
              <Tag
                color={
                  studentVisa.result.status === "Approved"
                    ? "green"
                    : studentVisa.result.status === "Refused"
                      ? "red"
                      : "orange"
                }
              >
                {studentVisa.result.status}
              </Tag>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <Card className="!border-gray-200">
          <CardPadding>
            <CardHeader
              title="Visa Checklist"
              description={`${completedCount}/${totalCount} completed`}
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

      {/* Visa Result Card */}
      {studentVisa.result.status !== "In Process" && (
        <Card className="!border-gray-200">
          <CardPadding>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor:
                    studentVisa.result.status === "Approved"
                      ? "#d1fae5"
                      : "#fee2e2",
                }}
              >
                {studentVisa.result.status === "Approved" ? (
                  <BadgeCheck size={20} style={{ color: "#059669" }} />
                ) : (
                  <CircleDot size={20} style={{ color: "#dc2626" }} />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Visa Result: {studentVisa.result.status}
                </p>
                <p className="text-xs text-gray-500">
                  {studentVisa.result.remarks}
                </p>
              </div>
            </div>
          </CardPadding>
        </Card>
      )}
    </div>
  );
}

function PaymentSummary() {
  const totalInvoiced = studentInvoices.reduce((s, i) => s + i.amount, 0);
  const totalPaid = studentInvoices.reduce((s, i) => s + i.paidAmount, 0);
  const totalDue = totalInvoiced - totalPaid;
  const recentInvoices = studentInvoices.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MiniStat
          label="Total Invoiced"
          value={`$${totalInvoiced.toLocaleString()}`}
          color="text-gray-900"
        />
        <MiniStat
          label="Total Paid"
          value={`$${totalPaid.toLocaleString()}`}
          color="text-emerald-600"
        />
        <MiniStat
          label="Total Due"
          value={`$${totalDue.toLocaleString()}`}
          color={totalDue > 0 ? "text-red-600" : "text-emerald-600"}
        />
      </div>

      {/* Recent Invoices */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">
          Recent Invoices
        </p>
        <div className="space-y-2">
          {recentInvoices.map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {inv.title}
                </p>
                <p className="text-xs text-gray-500">
                  {inv.id} &middot; Due {inv.dueDate}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-semibold text-gray-900">
                  ${inv.amount.toLocaleString()}
                </span>
                <Tag color={invoiceStatusColor[inv.status]}>{inv.status}</Tag>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex flex-wrap gap-3">
        <Button
          icon={<Download size={14} />}
          style={{ color: NAVY, borderColor: NAVY }}
          onClick={() => {}}
        >
          Download Receipt
        </Button>
        <Button
          icon={<ExternalLink size={14} />}
          style={{ color: NAVY, borderColor: NAVY }}
          onClick={() => {}}
        >
          View Full Payment History
        </Button>
      </div>
    </div>
  );
}

function PendingTasks() {
  const pending = studentTasks.filter((t) => t.status !== "Completed");
  const router = useRouter();

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {pending.length === 0 ? (
          <p className="text-sm text-gray-500">
            No pending tasks. You&apos;re all caught up!
          </p>
        ) : (
          pending.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => {
                const link = taskLinkMap[task.relatedTo] || "/portal/dashboard";
                router.push(link);
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor:
                      task.status === "Overdue" ? "#fee2e2" : "#fef3c7",
                  }}
                >
                  <ListTodo
                    size={16}
                    style={{
                      color:
                        task.status === "Overdue" ? "#dc2626" : "#d97706",
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {task.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {task.relatedTo} &middot; Due {task.dueDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Tag color={taskStatusColor[task.status]}>{task.status}</Tag>
                <ArrowRight size={14} style={{ color: NAVY }} />
              </div>
            </div>
          ))
        )}
      </div>
      <p className="text-xs text-gray-500">
        {pending.length} task(s) awaiting your action.
      </p>
    </div>
  );
}

function MiniStat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`text-lg font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}
