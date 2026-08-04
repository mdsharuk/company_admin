"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { Tabs, Table, Tag, Button, Upload, message } from "antd";
import type { UploadFile, RcFile } from "antd/es/upload";
import type { ColumnsType } from "antd/es/table";
import { InboxOutlined, UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentDocuments } from "@/data/student-portal.data";
import type { StudentDocument } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface DocumentsPageProps {
  activeSection?: string;
}

const docStatusColor: Record<string, string> = {
  Verified: "green",
  Pending: "orange",
  Rejected: "red",
  Required: "blue",
};

const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const ACCEPTED_EXTENSIONS = ".pdf,.jpg,.jpeg,.png";
const MAX_SIZE_MB = 5;

export default function DocumentsPage({ activeSection }: DocumentsPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "upload-documents",
      label: "Upload Documents",
      children: <UploadDocuments />,
    },
    {
      key: "required-documents",
      label: "Required Documents",
      children: <RequiredDocuments />,
    },
    {
      key: "verified-documents",
      label: "Verified Documents",
      children: <VerifiedDocuments />,
    },
    {
      key: "rejected-documents",
      label: "Rejected Documents",
      children: <RejectedDocuments />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "upload-documents";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Documents" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MiniStat label="Verified" value={String(studentDocuments.filter((d) => d.status === "Verified").length)} />
        <MiniStat label="Pending" value={String(studentDocuments.filter((d) => d.status === "Pending").length)} />
        <MiniStat label="Required" value={String(studentDocuments.filter((d) => d.status === "Required").length)} />
        <MiniStat label="Rejected" value={String(studentDocuments.filter((d) => d.status === "Rejected").length)} />
      </div>

      <Card>
        <CardPadding>
          <CardHeader
            title="My Documents"
            description="Upload, track and manage your study abroad documents."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/documents/${key}`)}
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

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function UploadDocuments() {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [documents, setDocuments] = useState<StudentDocument[]>(() =>
    studentDocuments.filter((d) => d.uploadedDate)
  );

  const beforeUpload = useCallback((file: RcFile) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      message.error(`"${file.name}" is not supported. Please upload PDF, JPG, or PNG files.`);
      return false;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      message.error(`"${file.name}" exceeds the 5 MB size limit.`);
      return false;
    }
    return false;
  }, []);

  const handleChange = useCallback(({ fileList: newList }: { fileList: UploadFile[] }) => {
    const added = newList.filter(
      (f) => f.status === "uploading" || (!f.status && !fileList.find((e) => e.uid === f.uid))
    );

    const validNew = added.filter((f) => {
      const raw = f.originFileObj;
      if (!raw) return true;
      if (!ACCEPTED_TYPES.includes(raw.type)) {
        message.error(`"${f.name}" is not supported. Please upload PDF, JPG, or PNG files.`);
        return false;
      }
      if (raw.size > MAX_SIZE_MB * 1024 * 1024) {
        message.error(`"${f.name}" exceeds the 5 MB size limit.`);
        return false;
      }
      return true;
    });

    const mapped: StudentDocument[] = validNew.map((f, i) => ({
      id: `UPLOADED-${Date.now()}-${i}`,
      name: f.name.replace(/\.[^/.]+$/, ""),
      category: "General",
      status: "Pending" as const,
      uploadedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      size: formatFileSize(f.originFileObj?.size ?? 0),
    }));

    if (mapped.length > 0) {
      setDocuments((prev) => [...mapped, ...prev]);
      message.success(`${mapped.length} document${mapped.length > 1 ? "s" : ""} uploaded successfully.`);
    }

    setFileList(newList.filter((f) => f.status !== "error"));
  }, [fileList]);

  const handleRemove = useCallback((id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const allColumns: ColumnsType<StudentDocument> = [
    { title: "Document", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Uploaded On", dataIndex: "uploadedDate", key: "uploadedDate" },
    { title: "Size", dataIndex: "size", key: "size" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={docStatusColor[v]}>{v}</Tag>,
    },
    {
      title: "",
      key: "action",
      width: 40,
      render: (_: unknown, record: StudentDocument) => (
        <Button
          type="text"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleRemove(record.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Upload.Dragger
        multiple
        fileList={fileList}
        beforeUpload={beforeUpload}
        onChange={handleChange}
        accept={ACCEPTED_EXTENSIONS}
        showUploadList={false}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag file to this area to upload</p>
        <p className="ant-upload-hint">
          Upload clear colour copies (PDF, JPG or PNG). Max 5 MB per file.
        </p>
      </Upload.Dragger>
      <Card className="!border-0">
        <CardPadding className="!p-0">
          <CardHeader title="Existing Uploads" />
          <Table
            rowKey="id"
            columns={allColumns}
            dataSource={documents}
            pagination={false}
            scroll={{ x: 600 }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function RequiredDocuments() {
  const docs = studentDocuments.filter((d) => d.status === "Required");
  const columns: ColumnsType<StudentDocument> = [
    { title: "Document", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Button type="primary" size="small" style={navyButtonStyle} icon={<UploadOutlined />}>
          Upload
        </Button>
      ),
    },
  ];

  if (docs.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No documents currently required. All requirements are met.
      </p>
    );
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={docs}
      pagination={false}
    />
  );
}

function VerifiedDocuments() {
  const columns: ColumnsType<StudentDocument> = [
    { title: "Document", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Uploaded On", dataIndex: "uploadedDate", key: "uploadedDate" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={docStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentDocuments.filter((d) => d.status === "Verified")}
      pagination={false}
    />
  );
}

function RejectedDocuments() {
  const rejected = studentDocuments.filter((d) => d.status === "Rejected");
  const columns: ColumnsType<StudentDocument> = [
    { title: "Document", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Remark", dataIndex: "remark", key: "remark" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Button type="primary" size="small" style={navyButtonStyle} icon={<UploadOutlined />}>
          Re-upload
        </Button>
      ),
    },
  ];

  if (rejected.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No rejected documents. All uploaded files are in order.
      </p>
    );
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={rejected}
      pagination={false}
      scroll={{ x: 560 }}
    />
  );
}