"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Progress, Descriptions, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CalendarOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentVisa } from "@/data/student-portal.data";
import { navyButtonStyle } from "./portal-constants";

interface VisaPageProps {
  activeSection?: string;
}

interface ChecklistRow {
  item: string;
  status: string;
}

const checklistStatusColor: Record<string, string> = {
  Completed: "green",
  Pending: "orange",
  Required: "blue",
};

export default function VisaPage({ activeSection }: VisaPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "visa-checklist",
      label: "Visa Checklist",
      children: <VisaChecklist />,
    },
    {
      key: "visa-progress",
      label: "Visa Progress",
      children: <VisaProgress />,
    },
    {
      key: "medical-status",
      label: "Medical Status",
      children: <MedicalStatus />,
    },
    {
      key: "biometric-status",
      label: "Biometric Status",
      children: <BiometricStatus />,
    },
    {
      key: "visa-result",
      label: "Visa Result",
      children: <VisaResult />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "visa-checklist";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Visa Status" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Visa Status"
            description="Monitor your student visa application progress and requirements."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/visa/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function VisaChecklist() {
  const dataSource: ChecklistRow[] = studentVisa.checklist.map((c) => ({
    item: c.item,
    status: c.status,
  }));
  const columns: ColumnsType<ChecklistRow> = [
    { title: "Requirement", dataIndex: "item", key: "item" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={checklistStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="item"
      columns={columns}
      dataSource={dataSource}
      pagination={false}
    />
  );
}

function VisaProgress() {
  const completed = studentVisa.checklist.filter(
    (c) => c.status === "Completed",
  ).length;
  return (
    <div className="space-y-6">
      <Card>
        <CardPadding>
          <p className="text-sm text-gray-600 mb-2">Overall Progress</p>
          <Progress
            percent={studentVisa.overallProgress}
            strokeColor="#0B3A5D"
            status="active"
          />
          <p className="text-xs text-gray-500 mt-1">Current stage: {studentVisa.stage}</p>
        </CardPadding>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MiniStat label="Completed" value={`${completed}/${studentVisa.checklist.length}`} />
        <MiniStat label="Pending" value={String(studentVisa.checklist.filter((c) => c.status === "Pending").length)} />
        <MiniStat label="Required" value={String(studentVisa.checklist.filter((c) => c.status === "Required").length)} />
      </div>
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

function MedicalStatus() {
  return (
    <Card className="!border-0">
      <CardPadding className="!p-0">
        <CardHeader title="Medical Status" />
        <Descriptions
          bordered
          column={{ xs: 1, md: 2 }}
          size="middle"
          items={[
            { key: "1", label: "Status", children: <Tag color="green">{studentVisa.medical.status}</Tag> },
            { key: "2", label: "Submitted On", children: studentVisa.medical.date },
            { key: "3", label: "Notes", children: studentVisa.medical.notes, span: 2 },
          ]}
        />
      </CardPadding>
    </Card>
  );
}

function BiometricStatus() {
  return (
    <Card className="!border-0">
      <CardPadding className="!p-0">
        <CardHeader
          title="Biometric Status"
          description="Your biometric appointment details."
        />
        <Descriptions
          bordered
          column={{ xs: 1, md: 2 }}
          size="middle"
          items={[
            { key: "1", label: "Status", children: <Tag color="blue">{studentVisa.biometric.status}</Tag> },
            { key: "2", label: "Appointment Date", children: studentVisa.biometric.date },
            { key: "3", label: "Location", children: studentVisa.biometric.location, span: 2 },
          ]}
        />
        <div className="mt-4">
          <Button type="primary" style={navyButtonStyle} icon={<CalendarOutlined />}>
            Book / View Appointment
          </Button>
        </div>
      </CardPadding>
    </Card>
  );
}

function VisaResult() {
  return (
    <Card className="!border-0">
      <CardPadding className="!p-0">
        <CardHeader title="Visa Result" />
        <Descriptions
          bordered
          column={{ xs: 1, md: 2 }}
          size="middle"
          items={[
            { key: "1", label: "Status", children: <Tag color="blue">{studentVisa.result.status}</Tag> },
            { key: "2", label: "Decision Date", children: studentVisa.result.date },
            { key: "3", label: "Remarks", children: studentVisa.result.remarks, span: 2 },
          ]}
        />
      </CardPadding>
    </Card>
  );
}