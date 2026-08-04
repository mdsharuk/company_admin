"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentApplications } from "@/data/student-portal.data";
import type { StudentApplication } from "@/types/student-portal.types";

interface ApplicationsPageProps {
  activeSection?: string;
}

const appStatusColor: Record<string, string> = {
  Draft: "default",
  Submitted: "blue",
  Pending: "orange",
  "Offer Received": "green",
  Rejected: "red",
};

const timeline: Record<string, string[]> = {
  "APP-1001": ["Submitted 10 Mar 2026", "Under review", "Conditional offer 18 May 2026"],
  "APP-1002": ["Submitted 22 Mar 2026", "Documents verified", "Awaiting university decision"],
  "APP-1003": ["Submitted 05 Apr 2026", "Application forwarded to admissions"],
};

export default function ApplicationsPage({ activeSection }: ApplicationsPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "application-list",
      label: "Application List",
      children: <ApplicationList />,
    },
    {
      key: "university-details",
      label: "University Details",
      children: <UniversityDetails />,
    },
    {
      key: "course-details",
      label: "Course Details",
      children: <CourseDetails />,
    },
    {
      key: "application-status",
      label: "Application Status",
      children: <ApplicationStatus />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "application-list";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "My Applications" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="My Applications"
            description="Track your university applications, offers and admission progress."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/applications/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function ApplicationList() {
  const columns: ColumnsType<StudentApplication> = [
    {
      title: "Application ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "University", dataIndex: "university", key: "university" },
    { title: "Course", dataIndex: "course", key: "course" },
    { title: "Level", dataIndex: "level", key: "level" },
    { title: "Intake", dataIndex: "intake", key: "intake" },
    { title: "Applied On", dataIndex: "appliedDate", key: "appliedDate" },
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
      scroll={{ x: 760 }}
    />
  );
}

function UniversityDetails() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {studentApplications.map((a) => (
        <Card key={a.id}>
          <CardPadding>
            <CardHeader title={a.university} description={`${a.country} â€¢ ${a.level}`} />
            <div className="space-y-1 text-sm text-gray-600">
              <p>Course: <span className="text-gray-900 font-medium">{a.course}</span></p>
              <p>Intake: <span className="text-gray-900 font-medium">{a.intake}</span></p>
              <p>Applied: <span className="text-gray-900 font-medium">{a.appliedDate}</span></p>
            </div>
          </CardPadding>
        </Card>
      ))}
    </div>
  );
}

function CourseDetails() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {studentApplications.map((a) => (
        <Card key={a.id}>
          <CardPadding>
            <CardHeader title={a.course} description={a.university} />
            <div className="space-y-1 text-sm text-gray-600">
              <p>Level: <span className="text-gray-900 font-medium">{a.level}</span></p>
              <p>Intake: <span className="text-gray-900 font-medium">{a.intake}</span></p>
              <p>Status: <Tag color={appStatusColor[a.status]}>{a.status}</Tag></p>
            </div>
          </CardPadding>
        </Card>
      ))}
    </div>
  );
}

function ApplicationStatus() {
  const columns: ColumnsType<StudentApplication> = [
    {
      title: "Application",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "University", dataIndex: "university", key: "university" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={appStatusColor[v]}>{v}</Tag>,
    },
    {
      title: "Recent Progress",
      key: "progress",
      render: (_: unknown, record: StudentApplication) => {
        const steps = timeline[record.id] || [];
        return (
          <ul className="relative ml-1.5 space-y-2 text-xs text-gray-600">
            {steps.map((step, i) => (
              <li key={step} className="relative pl-4">
                {i < steps.length - 1 && (
                  <span className="absolute left-[3px] top-[10px] bottom-[-8px] w-px bg-gray-300" />
                )}
                <span className="absolute left-0 top-[5px] h-[7px] w-[7px] rounded-full bg-[#0B3A5D]" />
                {step}
              </li>
            ))}
          </ul>
        );
      },
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentApplications}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}
