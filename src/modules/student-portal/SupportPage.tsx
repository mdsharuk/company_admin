"use client";

import { useRouter } from "next/navigation";
import { Tabs, Form, Input, Select, Button, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { SendOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentSupportRequests } from "@/data/student-portal.data";
import type { StudentSupportRequest } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface SupportPageProps {
  activeSection?: string;
}

const requestStatusColor: Record<string, string> = {
  Open: "orange",
  "In Progress": "blue",
  Resolved: "green",
};

export default function SupportPage({ activeSection }: SupportPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "create-support-request",
      label: "Create Support Request",
      children: <CreateSupportRequest />,
    },
    {
      key: "request-history",
      label: "Request History",
      children: <RequestHistory />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "create-support-request";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Support" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Support"
            description="Raise a support request or view the history of existing requests."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/support/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function CreateSupportRequest() {
  const [form] = Form.useForm();

  return (
    <div className="max-w-2xl">
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
          void values;
          message.success("Support request submitted successfully.");
          form.resetFields();
        }}
      >
        <Form.Item
          name="category"
          label="Category"
          rules={[{ required: true, message: "Please select a category" }]}
        >
          <Select
            placeholder="Select category"
            options={[
              { label: "Payments", value: "Payments" },
              { label: "Documents", value: "Documents" },
              { label: "Visa", value: "Visa" },
              { label: "Applications", value: "Applications" },
              { label: "Accommodation", value: "Accommodation" },
              { label: "Other", value: "Other" },
            ]}
          />
        </Form.Item>
        <Form.Item
          name="subject"
          label="Subject"
          rules={[{ required: true, message: "Please enter a subject" }]}
        >
          <Input placeholder="Brief description of the request" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please describe your request" }]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Provide as much detail as possible so our team can assist you."
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" style={navyButtonStyle} icon={<SendOutlined />}>
          Submit Request
        </Button>
      </Form>
    </div>
  );
}

function RequestHistory() {
  const columns: ColumnsType<StudentSupportRequest> = [
    {
      title: "Request ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "Subject", dataIndex: "subject", key: "subject" },
    { title: "Category", dataIndex: "category", key: "category", render: (v: string) => <Tag>{v}</Tag> },
    { title: "Submitted On", dataIndex: "date", key: "date" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={requestStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentSupportRequests}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}