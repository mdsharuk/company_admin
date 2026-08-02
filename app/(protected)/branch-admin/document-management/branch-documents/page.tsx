"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Modal,
  Tabs,
  Upload,
  Form,
  message,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  EyeOutlined,
  DownloadOutlined,
  FileTextOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Document {
  id: string;
  fileName: string;
  fileType: string;
  uploadedBy: string;
  uploadDate: string;
  category: string;
  status: string;
  relatedTo: "Student" | "Application" | "Visa";
  relatedToName: string;
  fileSize: string;
}

const mockDocuments: Document[] = [
  {
    id: "DOC-001",
    fileName: "passport_scan.pdf",
    fileType: "PDF",
    uploadedBy: "Ahmad Hassan",
    uploadDate: "2026-07-28",
    category: "Passport",
    status: "Verified",
    relatedTo: "Student",
    relatedToName: "John Doe",
    fileSize: "2.4 MB",
  },
  {
    id: "DOC-002",
    fileName: "academic_transcript.pdf",
    fileType: "PDF",
    uploadedBy: "Sarah Wilson",
    uploadDate: "2026-07-27",
    category: "Academic",
    status: "Pending",
    relatedTo: "Student",
    relatedToName: "Jane Smith",
    fileSize: "1.8 MB",
  },
  {
    id: "DOC-003",
    fileName: "financial_statement.pdf",
    fileType: "PDF",
    uploadedBy: "Michael Brown",
    uploadDate: "2026-07-26",
    category: "Financial",
    status: "Rejected",
    relatedTo: "Student",
    relatedToName: "Emily Davis",
    fileSize: "3.1 MB",
  },
  {
    id: "DOC-004",
    fileName: "visa_application.docx",
    fileType: "DOCX",
    uploadedBy: "Lisa Anderson",
    uploadDate: "2026-07-25",
    category: "Visa",
    status: "Pending",
    relatedTo: "Visa",
    relatedToName: "VISA-2026-001",
    fileSize: "856 KB",
  },
  {
    id: "DOC-005",
    fileName: "degree_certificate.pdf",
    fileType: "PDF",
    uploadedBy: "David Martinez",
    uploadDate: "2026-07-24",
    category: "Academic",
    status: "Verified",
    relatedTo: "Student",
    relatedToName: "Jennifer Taylor",
    fileSize: "4.2 MB",
  },
  {
    id: "DOC-006",
    fileName: "bank_statement.pdf",
    fileType: "PDF",
    uploadedBy: "Amanda Garcia",
    uploadDate: "2026-07-23",
    category: "Financial",
    status: "Pending",
    relatedTo: "Application",
    relatedToName: "APP-2026-045",
    fileSize: "5.6 MB",
  },
  {
    id: "DOC-007",
    fileName: "student_photo.jpg",
    fileType: "Image",
    uploadedBy: "Kevin White",
    uploadDate: "2026-07-22",
    category: "Other",
    status: "Verified",
    relatedTo: "Student",
    relatedToName: "Maria Rodriguez",
    fileSize: "1.2 MB",
  },
  {
    id: "DOC-008",
    fileName: "i20_document.pdf",
    fileType: "PDF",
    uploadedBy: "Rachel Adams",
    uploadDate: "2026-07-21",
    category: "Visa",
    status: "Rejected",
    relatedTo: "Visa",
    relatedToName: "VISA-2026-003",
    fileSize: "2.0 MB",
  },
  {
    id: "DOC-009",
    fileName: "recommendation_letter.pdf",
    fileType: "PDF",
    uploadedBy: "Thomas Clark",
    uploadDate: "2026-07-20",
    category: "Academic",
    status: "Pending",
    relatedTo: "Application",
    relatedToName: "APP-2026-052",
    fileSize: "945 KB",
  },
  {
    id: "DOC-010",
    fileName: "sponsorship_letter.docx",
    fileType: "DOCX",
    uploadedBy: "Nicole Lewis",
    uploadDate: "2026-07-19",
    category: "Financial",
    status: "Verified",
    relatedTo: "Student",
    relatedToName: "James Robinson",
    fileSize: "1.5 MB",
  },
];

const categoryOptions = [
  { value: "Academic", label: "Academic" },
  { value: "Passport", label: "Passport" },
  { value: "Financial", label: "Financial" },
  { value: "Visa", label: "Visa" },
  { value: "Other", label: "Other" },
];

const relatedToOptions = [
  { value: "Student", label: "Student" },
  { value: "Application", label: "Application" },
  { value: "Visa", label: "Visa" },
];

const categoryColors: Record<string, string> = {
  Academic: "blue",
  Passport: "green",
  Financial: "orange",
  Visa: "purple",
  Other: "default",
};

const statusColors: Record<string, string> = {
  Pending: "warning",
  Verified: "success",
  Rejected: "error",
};

export default function BranchDocumentsPage() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [relatedToFilter, setRelatedToFilter] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [form] = Form.useForm();

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const matchesSearch =
        doc.fileName.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.relatedToName.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = !categoryFilter || doc.category === categoryFilter;
      const matchesRelatedTo = !relatedToFilter || doc.relatedTo === relatedToFilter;
      return matchesSearch && matchesCategory && matchesRelatedTo;
    });
  }, [searchText, categoryFilter, relatedToFilter]);

  const totalCount = filteredDocuments.length;
  const pendingCount = filteredDocuments.filter((d) => d.status === "Pending").length;
  const verifiedCount = filteredDocuments.filter((d) => d.status === "Verified").length;
  const rejectedCount = filteredDocuments.filter((d) => d.status === "Rejected").length;

  const groupedByStudent = useMemo(() => {
    const groups: Record<string, Document[]> = {};
    filteredDocuments.forEach((doc) => {
      if (doc.relatedTo === "Student") {
        if (!groups[doc.relatedToName]) groups[doc.relatedToName] = [];
        groups[doc.relatedToName].push(doc);
      }
    });
    return Object.entries(groups).map(([name, docs]) => ({ name, documents: docs }));
  }, [filteredDocuments]);

  const groupedByApplication = useMemo(() => {
    const groups: Record<string, Document[]> = {};
    filteredDocuments.forEach((doc) => {
      if (doc.relatedTo === "Application") {
        if (!groups[doc.relatedToName]) groups[doc.relatedToName] = [];
        groups[doc.relatedToName].push(doc);
      }
    });
    return Object.entries(groups).map(([name, docs]) => ({ name, documents: docs }));
  }, [filteredDocuments]);

  const groupedByVisa = useMemo(() => {
    const groups: Record<string, Document[]> = {};
    filteredDocuments.forEach((doc) => {
      if (doc.relatedTo === "Visa") {
        if (!groups[doc.relatedToName]) groups[doc.relatedToName] = [];
        groups[doc.relatedToName].push(doc);
      }
    });
    return Object.entries(groups).map(([name, docs]) => ({ name, documents: docs }));
  }, [filteredDocuments]);

  const handleView = (record: Document) => {
    setSelectedDocument(record);
    setViewModalOpen(true);
  };

  const handleReset = () => {
    setSearchText("");
    setCategoryFilter(null);
    setRelatedToFilter(null);
  };

  const handleUpload = () => {
    form.validateFields().then((values) => {
      console.log("Upload values:", values);
      message.success("Document uploaded successfully");
      form.resetFields();
      setUploadModalOpen(false);
    });
  };

  const columns = [
    {
      title: "File Name",
      dataIndex: "fileName",
      key: "fileName",
      render: (text: string) => (
        <Space>
          <FileTextOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: "Related To",
      dataIndex: "relatedToName",
      key: "relatedToName",
      render: (_: unknown, record: Document) => (
        <Space>
          <Tag>{record.relatedTo}</Tag>
          <span>{record.relatedToName}</span>
        </Space>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (category: string) => (
        <Tag color={categoryColors[category]}>{category}</Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      ),
    },
    {
      title: "Uploaded Date",
      dataIndex: "uploadDate",
      key: "uploadDate",
      render: (date: string) => new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_: unknown, record: Document) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            style={{ transition: "none" }}
          />
          <Button
            type="text"
            icon={<DownloadOutlined />}
            style={{ transition: "none" }}
          />
        </Space>
      ),
    },
  ];

  const groupColumns = [
    {
      title: "Group Name",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <span style={{ fontWeight: 600 }}>{text}</span>,
    },
    {
      title: "Documents",
      dataIndex: "documents",
      key: "count",
      render: (docs: Document[]) => <span>{docs.length} documents</span>,
    },
  ];

  interface DocumentGroup {
    name: string;
    documents: Document[];
  }

  const renderGroupedTable = (
    groups: DocumentGroup[],
    groupLabel: string
  ) => {
    if (groups.length === 0) {
      return <p style={{ textAlign: "center", color: "#999", padding: "40px 0" }}>No {groupLabel.toLowerCase()} found</p>;
    }

    return (
      <Table<DocumentGroup>
        columns={groupColumns}
        dataSource={groups}
        rowKey="name"
        expandable={{
          expandedRowRender: (record: DocumentGroup) => (
            <Table
              columns={columns}
              dataSource={record.documents}
              rowKey="id"
              pagination={false}
              size="small"
            />
          ),

        }}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          pageSizeOptions: ["10", "15", "20"],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} groups`,
        }}
      />
    );
  };

  const tabItems = [
    {
      key: "all",
      label: "All Documents",
      children: (
        <Table
          columns={columns}
          dataSource={filteredDocuments}
          rowKey="id"
          scroll={{ x: 1100 }}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ["10", "15", "20"],
            showTotal: (total, range) =>
              `Showing ${range[0]} to ${range[1]} of ${total} entries`,
          }}
        />
      ),
    },
    {
      key: "student",
      label: "Student-wise",
      children: renderGroupedTable(groupedByStudent, "Student"),
    },
    {
      key: "application",
      label: "Application-wise",
      children: renderGroupedTable(groupedByApplication, "Application"),
    },
    {
      key: "visa",
      label: "Visa-wise",
      children: renderGroupedTable(groupedByVisa, "Visa"),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Documents</h1>
          <p className="text-sm text-gray-500 mt-1">
            All documents uploaded by branch staff and students
          </p>
        </div>
        <button
          onClick={() => setUploadModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}
        >
          <PlusOutlined size={14} /> Upload Document
        </button>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Documents"
          value={String(totalCount)}
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Pending Review"
          value={String(pendingCount)}
          icon={Clock}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          label="Verified"
          value={String(verifiedCount)}
          icon={CheckCircle}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Rejected"
          value={String(rejectedCount)}
          icon={XCircle}
          color="bg-red-50 text-red-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by file name"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Category"
              options={categoryOptions}
              value={categoryFilter}
              onChange={setCategoryFilter}
              className="w-36"
              allowClear
            />
            <Select
              placeholder="Related To"
              options={relatedToOptions}
              value={relatedToFilter}
              onChange={setRelatedToFilter}
              className="w-36"
              allowClear
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
            >
              Reset
            </Button>
          </div>

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
          />
        </CardPadding>
      </Card>

      <Modal
        title="Upload Document"
        open={uploadModalOpen}
        onCancel={() => {
          form.resetFields();
          setUploadModalOpen(false);
        }}
        onOk={handleUpload}
        okText="Upload"
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="fileName"
            label="File Name"
            rules={[{ required: true, message: "Please enter file name" }]}
          >
            <Input placeholder="Enter file name" />
          </Form.Item>
          <Form.Item
            name="relatedTo"
            label="Related To"
            rules={[{ required: true, message: "Please select related type" }]}
          >
            <Select placeholder="Select related type" options={relatedToOptions} />
          </Form.Item>
          <Form.Item
            name="relatedToName"
            label="Related To Name"
            rules={[{ required: true, message: "Please enter related name" }]}
          >
            <Input placeholder="Enter student name, application ID, or visa file ID" />
          </Form.Item>
          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: "Please select category" }]}
          >
            <Select placeholder="Select category" options={categoryOptions} />
          </Form.Item>
          <Form.Item
            name="file"
            label="Upload File"
            rules={[{ required: true, message: "Please upload a file" }]}
          >
            <Upload beforeUpload={() => false} maxCount={1}>
              <Button icon={<UploadOutlined />}>Click to Upload</Button>
            </Upload>
          </Form.Item>
          <Form.Item name="notes" label="Notes">
            <Input.TextArea rows={3} placeholder="Enter any additional notes" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Document Details"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button
            key="close"
            onClick={() => setViewModalOpen(false)}
            style={{ transition: "none" }}
          >
            Close
          </Button>,
          <Button
            key="download"
            type="primary"
            icon={<DownloadOutlined />}
            style={{ transition: "none" }}
          >
            Download
          </Button>,
        ]}
      >
        {selectedDocument && (
          <div>
            <p>
              <strong>File Name:</strong> {selectedDocument.fileName}
            </p>
            <p>
              <strong>Related To:</strong>{" "}
              <Tag>{selectedDocument.relatedTo}</Tag> {selectedDocument.relatedToName}
            </p>
            <p>
              <strong>Category:</strong>{" "}
              <Tag color={categoryColors[selectedDocument.category]}>
                {selectedDocument.category}
              </Tag>
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <Tag color={statusColors[selectedDocument.status]}>
                {selectedDocument.status}
              </Tag>
            </p>
            <p>
              <strong>Uploaded Date:</strong>{" "}
              {new Date(selectedDocument.uploadDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p>
              <strong>File Size:</strong> {selectedDocument.fileSize}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
