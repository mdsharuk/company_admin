"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Button, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CheckOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentTasks } from "@/data/student-portal.data";
import type { StudentTask } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface TasksPageProps {
  activeSection?: string;
}

const taskStatusColor: Record<string, string> = {
  Pending: "orange",
  Completed: "green",
  Overdue: "red",
};

export default function TasksPage({ activeSection }: TasksPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "pending-tasks",
      label: "Pending Tasks",
      children: <TaskList tabKey="pending" />,
    },
    {
      key: "completed-tasks",
      label: "Completed Tasks",
      children: <TaskList tabKey="completed" />,
    },
    {
      key: "missing-document-requests",
      label: "Missing Document Requests",
      children: <MissingDocument />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "pending-tasks";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Tasks" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="My Tasks"
            description="Actions you need to take to keep your application moving forward."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/tasks/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function TaskList({ tabKey }: { tabKey: "pending" | "completed" }) {
  const data =
    tabKey === "pending"
      ? studentTasks.filter((t) => t.status !== "Completed")
      : studentTasks.filter((t) => t.status === "Completed");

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
      title: "Action",
      key: "action",
      render: (_, record) =>
        tabKey === "pending" ? (
          <Button
            type="primary"
            size="small"
            style={navyButtonStyle}
            icon={<CheckOutlined />}
            onClick={() => message.success(`Marked "${record.title}" as complete.`)}
          >
            Complete
          </Button>
        ) : null,
    },
  ];

  if (data.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No {tabKey === "pending" ? "pending" : "completed"} tasks.
      </p>
    );
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}

function MissingDocument() {
  const missing = studentTasks.filter((t) => t.relatedTo === "Documents" && t.status !== "Completed");
  const columns: ColumnsType<StudentTask> = [
    { title: "Request", dataIndex: "title", key: "title" },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={taskStatusColor[v]}>{v}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Button type="primary" size="small" style={navyButtonStyle}>
          Upload Document
        </Button>
      ),
    },
  ];

  if (missing.length === 0) {
    return <p className="text-sm text-gray-500">No missing document requests at the moment.</p>;
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={missing}
      pagination={false}
      scroll={{ x: 560 }}
    />
  );
}