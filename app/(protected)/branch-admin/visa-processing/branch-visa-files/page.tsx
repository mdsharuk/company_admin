"use client"

import { useState, useMemo } from "react"
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Modal,
  Form,
  message,
} from "antd"
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons"
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common"
import Breadcrumb from "@/modules/@common/breadcrumb"
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
} from "lucide-react"
import dayjs from "dayjs"

type VisaStatus = "Pending" | "Submitted" | "Approved" | "Rejected" | "Processing"
type VisaType = "Student" | "Visitor" | "Work"

interface VisaFile {
  id: string
  studentName: string
  nationality: string
  destinationCountry: string
  visaType: VisaType
  status: VisaStatus
  submissionDate: string
  lastUpdate: string
  agent: string
  remarks: string
  passportNumber: string
  applicationNumber: string
}

const mockVisaFiles: VisaFile[] = [
  {
    id: "VF-001",
    studentName: "Ahmed Al-Rashid",
    nationality: "Saudi Arabia",
    destinationCountry: "United Kingdom",
    visaType: "Student",
    status: "Approved",
    submissionDate: "2026-03-10",
    lastUpdate: "2026-04-15",
    agent: "Sarah Johnson",
    remarks: "Approved for 3-year student visa",
    passportNumber: "A12345678",
    applicationNumber: "UK-2026-001",
  },
  {
    id: "VF-002",
    studentName: "Fatima Hassan",
    nationality: "Egypt",
    destinationCountry: "Canada",
    visaType: "Student",
    status: "Processing",
    submissionDate: "2026-04-02",
    lastUpdate: "2026-04-20",
    agent: "Michael Chen",
    remarks: "Additional documents requested",
    passportNumber: "B98765432",
    applicationNumber: "CA-2026-015",
  },
  {
    id: "VF-003",
    studentName: "Omar Khalil",
    nationality: "Jordan",
    destinationCountry: "Germany",
    visaType: "Work",
    status: "Pending",
    submissionDate: "",
    lastUpdate: "2026-04-18",
    agent: "Sarah Johnson",
    remarks: "Waiting for employer sponsorship letter",
    passportNumber: "C45678901",
    applicationNumber: "DE-2026-042",
  },
  {
    id: "VF-004",
    studentName: "Layla Mansour",
    nationality: "Lebanon",
    destinationCountry: "Australia",
    visaType: "Student",
    status: "Submitted",
    submissionDate: "2026-04-05",
    lastUpdate: "2026-04-05",
    agent: "Emily Davis",
    remarks: "Submitted to Sydney consulate",
    passportNumber: "D23456789",
    applicationNumber: "AU-2026-008",
  },
  {
    id: "VF-005",
    studentName: "Yusuf Abed",
    nationality: "Palestine",
    destinationCountry: "United States",
    visaType: "Visitor",
    status: "Rejected",
    submissionDate: "2026-02-20",
    lastUpdate: "2026-03-25",
    agent: "Michael Chen",
    remarks: "Insufficient financial proof",
    passportNumber: "E34567890",
    applicationNumber: "US-2026-103",
  },
  {
    id: "VF-006",
    studentName: "Nadia Suleiman",
    nationality: "Sudan",
    destinationCountry: "France",
    visaType: "Student",
    status: "Approved",
    submissionDate: "2026-03-15",
    lastUpdate: "2026-04-10",
    agent: "Emily Davis",
    remarks: "Visa issued for 2 years",
    passportNumber: "F45678901",
    applicationNumber: "FR-2026-027",
  },
  {
    id: "VF-007",
    studentName: "Khaled Farouk",
    nationality: "Egypt",
    destinationCountry: "Turkey",
    visaType: "Work",
    status: "Processing",
    submissionDate: "2026-04-08",
    lastUpdate: "2026-04-22",
    agent: "Sarah Johnson",
    remarks: "Background check in progress",
    passportNumber: "G56789012",
    applicationNumber: "TR-2026-019",
  },
  {
    id: "VF-008",
    studentName: "Hana Yousef",
    nationality: "Iraq",
    destinationCountry: "Japan",
    visaType: "Student",
    status: "Pending",
    submissionDate: "",
    lastUpdate: "2026-04-19",
    agent: "Emily Davis",
    remarks: "Awaiting language proficiency certificate",
    passportNumber: "H67890123",
    applicationNumber: "JP-2026-005",
  },
]

const statusColors: Record<VisaStatus, string> = {
  Pending: "orange",
  Submitted: "blue",
  Approved: "green",
  Rejected: "red",
  Processing: "purple",
}

const agents = [
  { label: "Sarah Johnson", value: "Sarah Johnson" },
  { label: "Michael Chen", value: "Michael Chen" },
  { label: "Emily Davis", value: "Emily Davis" },
]

export default function BranchVisaFilesPage() {
  const [searchText, setSearchText] = useState("")
  const [statusFilter, setStatusFilter] = useState<VisaStatus | "">("")
  const [agentFilter, setAgentFilter] = useState("")
  const [detailsVisible, setDetailsVisible] = useState(false)
  const [addModalVisible, setAddModalVisible] = useState(false)
  const [selectedFile, setSelectedFile] = useState<VisaFile | null>(null)
  const [form] = Form.useForm()

  const filteredData = useMemo(() => {
    return mockVisaFiles.filter((file) => {
      const matchesSearch =
        !searchText ||
        file.studentName.toLowerCase().includes(searchText.toLowerCase())

      const matchesStatus = !statusFilter || file.status === statusFilter
      const matchesAgent = !agentFilter || file.agent === agentFilter

      return matchesSearch && matchesStatus && matchesAgent
    })
  }, [searchText, statusFilter, agentFilter])

  const totalFiles = filteredData.length
  const pendingCount = filteredData.filter((f) => f.status === "Pending").length
  const approvedCount = filteredData.filter(
    (f) => f.status === "Approved"
  ).length
  const rejectedCount = filteredData.filter(
    (f) => f.status === "Rejected"
  ).length

  const handleViewDetails = (record: VisaFile) => {
    setSelectedFile(record)
    setDetailsVisible(true)
  }

  const handleAddSubmit = () => {
    form.validateFields().then((values) => {
      console.log("New visa application:", values)
      message.success("Visa application added successfully")
      form.resetFields()
      setAddModalVisible(false)
    })
  }

  const columns = [
    {
      title: "Student",
      dataIndex: "studentName",
      key: "studentName",
      width: 160,
      ellipsis: true,
    },
    {
      title: "Country",
      dataIndex: "destinationCountry",
      key: "destinationCountry",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 110,
      render: (status: VisaStatus) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      ),
    },
    {
      title: "Submission Date",
      dataIndex: "submissionDate",
      key: "submissionDate",
      width: 120,
      render: (date: string) => (date ? dayjs(date).format("DD MMM YYYY") : "-"),
    },
    {
      title: "Visa Type",
      dataIndex: "visaType",
      key: "visaType",
      width: 100,
    },
    {
      title: "Officer",
      dataIndex: "agent",
      key: "agent",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Last Update",
      dataIndex: "lastUpdate",
      key: "lastUpdate",
      width: 120,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      fixed: "right" as const,
      render: (_: unknown, record: VisaFile) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
          style={{ transition: "none" }}
        />
      ),
    },
  ]

  const resetFilters = () => {
    setSearchText("")
    setStatusFilter("")
    setAgentFilter("")
  }

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Visa Files</h1>
          <p className="text-sm text-gray-500 mt-1">
            View all visa application files for this branch
          </p>
        </div>
        <button
          onClick={() => setAddModalVisible(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}
        >
          <PlusOutlined size={14} /> Add Visa Application
        </button>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Files"
          value={String(totalFiles)}
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Pending"
          value={String(pendingCount)}
          icon={Clock}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Approved"
          value={String(approvedCount)}
          icon={CheckCircle}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Rejected"
          value={String(rejectedCount)}
          icon={AlertCircle}
          color="bg-red-50 text-red-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by student name"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Status"
              value={statusFilter || undefined}
              onChange={(val) => setStatusFilter(val || "")}
              className="w-40"
              allowClear
              options={[
                { label: "Pending", value: "Pending" },
                { label: "Submitted", value: "Submitted" },
                { label: "Approved", value: "Approved" },
                { label: "Rejected", value: "Rejected" },
                { label: "Processing", value: "Processing" },
              ]}
            />
            <Select
              placeholder="Officer"
              value={agentFilter || undefined}
              onChange={(val) => setAgentFilter(val || "")}
              className="w-40"
              allowClear
              options={agents}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={resetFilters}
            >
              Reset
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            onRow={(record) => ({
              onClick: () => handleViewDetails(record),
              style: { cursor: "pointer" },
            })}
            scroll={{ x: 1100 }}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />
        </CardPadding>
      </Card>

      <Modal
        title={`Visa File - ${selectedFile?.id}`}
        open={detailsVisible}
        onCancel={() => setDetailsVisible(false)}
        footer={[
          <Button
            key="close"
            onClick={() => setDetailsVisible(false)}
            style={{ transition: "none" }}
          >
            Close
          </Button>,
        ]}
        width={640}
      >
        {selectedFile && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>File ID</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.id}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Application No.</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.applicationNumber}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Student Name</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.studentName}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Passport No.</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.passportNumber}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Nationality</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.nationality}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Destination</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.destinationCountry}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Visa Type</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.visaType}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Status</p>
              <Tag color={statusColors[selectedFile.status]}>
                {selectedFile.status}
              </Tag>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Officer</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.agent}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Submitted</p>
              <p style={{ fontWeight: 500 }}>
                {selectedFile.submissionDate
                  ? dayjs(selectedFile.submissionDate).format("DD MMM YYYY")
                  : "Not submitted"}
              </p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Last Update</p>
              <p style={{ fontWeight: 500 }}>
                {dayjs(selectedFile.lastUpdate).format("DD MMM YYYY")}
              </p>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <p style={{ color: "#999", marginBottom: 4 }}>Remarks</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.remarks}</p>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title="Add Visa Application"
        open={addModalVisible}
        onCancel={() => {
          form.resetFields()
          setAddModalVisible(false)
        }}
        onOk={handleAddSubmit}
        okText="Add Application"
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: 16 }}
        >
          <Form.Item
            name="studentName"
            label="Student Name"
            rules={[{ required: true, message: "Please enter student name" }]}
          >
            <Input placeholder="Enter student name" />
          </Form.Item>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Form.Item
              name="nationality"
              label="Nationality"
              rules={[{ required: true, message: "Please enter nationality" }]}
            >
              <Input placeholder="Enter nationality" />
            </Form.Item>
            <Form.Item
              name="destinationCountry"
              label="Destination Country"
              rules={[{ required: true, message: "Please enter destination" }]}
            >
              <Input placeholder="Enter destination country" />
            </Form.Item>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Form.Item
              name="visaType"
              label="Visa Type"
              rules={[{ required: true, message: "Please select visa type" }]}
            >
              <Select
                placeholder="Select visa type"
                options={[
                  { label: "Student", value: "Student" },
                  { label: "Visitor", value: "Visitor" },
                  { label: "Work", value: "Work" },
                ]}
              />
            </Form.Item>
            <Form.Item
              name="passportNumber"
              label="Passport Number"
              rules={[{ required: true, message: "Please enter passport number" }]}
            >
              <Input placeholder="Enter passport number" />
            </Form.Item>
          </div>
          <Form.Item
            name="agent"
            label="Officer"
            rules={[{ required: true, message: "Please select an officer" }]}
          >
            <Select
              placeholder="Select officer"
              options={agents}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
