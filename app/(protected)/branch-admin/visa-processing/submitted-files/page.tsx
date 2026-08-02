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
  Send,
  FileText,
  Clock,
  Calendar,
} from "lucide-react"
import dayjs from "dayjs"

type VisaType = "Student" | "Visitor" | "Work"

interface SubmittedFile {
  id: string
  studentName: string
  nationality: string
  destinationCountry: string
  visaType: VisaType
  submissionDate: string
  lastUpdate: string
  agent: string
  remarks: string
  passportNumber: string
  applicationNumber: string
  embassy: string
  reviewStage: "Under Review" | "Awaiting Decision" | "Document Verification" | "Interview Scheduled"
  daysSinceSubmission: number
}

const mockSubmittedFiles: SubmittedFile[] = [
  {
    id: "VF-004",
    studentName: "Layla Mansour",
    nationality: "Lebanon",
    destinationCountry: "Australia",
    visaType: "Student",
    submissionDate: "2026-04-05",
    lastUpdate: "2026-04-05",
    agent: "Emily Davis",
    remarks: "Submitted to Sydney consulate",
    passportNumber: "D23456789",
    applicationNumber: "AU-2026-008",
    embassy: "Australian Consulate, Dubai",
    reviewStage: "Under Review",
    daysSinceSubmission: 27,
  },
  {
    id: "VF-009",
    studentName: "Amira Khaled",
    nationality: "Egypt",
    destinationCountry: "United States",
    visaType: "Student",
    submissionDate: "2026-04-10",
    lastUpdate: "2026-04-18",
    agent: "Sarah Johnson",
    remarks: "SEVIS fee confirmed",
    passportNumber: "E56789012",
    applicationNumber: "US-2026-112",
    embassy: "US Embassy, Cairo",
    reviewStage: "Document Verification",
    daysSinceSubmission: 22,
  },
  {
    id: "VF-010",
    studentName: "Bilal Nasser",
    nationality: "Palestine",
    destinationCountry: "Canada",
    visaType: "Work",
    submissionDate: "2026-04-12",
    lastUpdate: "2026-04-12",
    agent: "Michael Chen",
    remarks: "LMIA-approved application",
    passportNumber: "F67890123",
    applicationNumber: "CA-2026-028",
    embassy: "Canadian Embassy, Amman",
    reviewStage: "Awaiting Decision",
    daysSinceSubmission: 20,
  },
  {
    id: "VF-011",
    studentName: "Sara Al-Husseini",
    nationality: "Jordan",
    destinationCountry: "United Kingdom",
    visaType: "Student",
    submissionDate: "2026-04-14",
    lastUpdate: "2026-04-22",
    agent: "Emily Davis",
    remarks: "Biometrics completed",
    passportNumber: "G78901234",
    applicationNumber: "UK-2026-047",
    embassy: "British Embassy, Amman",
    reviewStage: "Interview Scheduled",
    daysSinceSubmission: 18,
  },
  {
    id: "VF-013",
    studentName: "Tamer Fayed",
    nationality: "Egypt",
    destinationCountry: "Germany",
    visaType: "Student",
    submissionDate: "2026-04-16",
    lastUpdate: "2026-04-16",
    agent: "Sarah Johnson",
    remarks: "Submitted via VFS Global",
    passportNumber: "H89012345",
    applicationNumber: "DE-2026-055",
    embassy: "German Embassy, Cairo",
    reviewStage: "Under Review",
    daysSinceSubmission: 16,
  },
  {
    id: "VF-014",
    studentName: "Dina Rashed",
    nationality: "Iraq",
    destinationCountry: "France",
    visaType: "Visitor",
    submissionDate: "2026-04-18",
    lastUpdate: "2026-04-18",
    agent: "Michael Chen",
    remarks: "Conference invitation attached",
    passportNumber: "I90123456",
    applicationNumber: "FR-2026-039",
    embassy: "French Consulate, Dubai",
    reviewStage: "Awaiting Decision",
    daysSinceSubmission: 14,
  },
]

const stageColors: Record<string, string> = {
  "Under Review": "blue",
  "Awaiting Decision": "orange",
  "Document Verification": "purple",
  "Interview Scheduled": "cyan",
}

export default function SubmittedFilesPage() {
  const [searchText, setSearchText] = useState("")
  const [visaTypeFilter, setVisaTypeFilter] = useState<VisaType | "">("")
  const [stageFilter, setStageFilter] = useState<string>("")
  const [detailsVisible, setDetailsVisible] = useState(false)
  const [selectedFile, setSelectedFile] = useState<SubmittedFile | null>(null)

  const filteredData = useMemo(() => {
    return mockSubmittedFiles.filter((file) => {
      const matchesSearch =
        !searchText ||
        file.studentName.toLowerCase().includes(searchText.toLowerCase()) ||
        file.id.toLowerCase().includes(searchText.toLowerCase())

      const matchesType = !visaTypeFilter || file.visaType === visaTypeFilter
      const matchesStage = !stageFilter || file.reviewStage === stageFilter

      return matchesSearch && matchesType && matchesStage
    })
  }, [searchText, visaTypeFilter, stageFilter])

  const totalSubmitted = filteredData.length
  const underReview = filteredData.filter(
    (f) => f.reviewStage === "Under Review"
  ).length
  const awaitingDecision = filteredData.filter(
    (f) => f.reviewStage === "Awaiting Decision"
  ).length
  const recentSubmissions = filteredData.filter(
    (f) => f.daysSinceSubmission <= 7
  ).length

  const handleViewDetails = (record: SubmittedFile) => {
    setSelectedFile(record)
    setDetailsVisible(true)
  }

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 100,
    },
    {
      title: "Student",
      dataIndex: "studentName",
      key: "studentName",
      width: 160,
      ellipsis: true,
    },
    {
      title: "Nationality",
      dataIndex: "nationality",
      key: "nationality",
      width: 120,
      ellipsis: true,
    },
    {
      title: "Destination",
      dataIndex: "destinationCountry",
      key: "destinationCountry",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Visa Type",
      dataIndex: "visaType",
      key: "visaType",
      width: 100,
    },
    {
      title: "Embassy",
      dataIndex: "embassy",
      key: "embassy",
      width: 180,
      ellipsis: true,
    },
    {
      title: "Review Stage",
      dataIndex: "reviewStage",
      key: "reviewStage",
      width: 160,
      render: (stage: string) => (
        <Tag color={stageColors[stage] || "default"}>{stage}</Tag>
      ),
    },
    {
      title: "Submitted",
      dataIndex: "submissionDate",
      key: "submissionDate",
      width: 120,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
    },
    {
      title: "Days Since",
      dataIndex: "daysSinceSubmission",
      key: "daysSinceSubmission",
      width: 110,
      sorter: (a: SubmittedFile, b: SubmittedFile) =>
        a.daysSinceSubmission - b.daysSinceSubmission,
      render: (days: number) => (
        <span style={{ color: days > 20 ? "#faad14" : "#333" }}>
          {days} days
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right" as const,
      render: (_: unknown, record: SubmittedFile) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
          style={{ transition: "none" }}
        >
          View
        </Button>
      ),
    },
  ]

  const resetFilters = () => {
    setSearchText("")
    setVisaTypeFilter("")
    setStageFilter("")
  }

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Submitted Visa Files</h1>
          <p className="text-sm text-gray-500 mt-1">
            Visa files submitted to embassy/consulate
          </p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Submitted"
          value={String(totalSubmitted)}
          icon={Send}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Under Review"
          value={String(underReview)}
          icon={FileText}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Awaiting Decision"
          value={String(awaitingDecision)}
          icon={Clock}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Recent Submissions"
          value={String(recentSubmissions)}
          icon={Calendar}
          color="bg-green-50 text-green-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by name or ID"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Visa Type"
              value={visaTypeFilter || undefined}
              onChange={(val) => setVisaTypeFilter(val || "")}
              className="w-40"
              allowClear
              options={[
                { label: "Student", value: "Student" },
                { label: "Visitor", value: "Visitor" },
                { label: "Work", value: "Work" },
              ]}
            />
            <Select
              placeholder="Review Stage"
              value={stageFilter || undefined}
              onChange={(val) => setStageFilter(val || "")}
              className="w-44"
              allowClear
              options={[
                { label: "Under Review", value: "Under Review" },
                { label: "Awaiting Decision", value: "Awaiting Decision" },
                { label: "Document Verification", value: "Document Verification" },
                { label: "Interview Scheduled", value: "Interview Scheduled" },
              ]}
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
              <p style={{ color: "#999", marginBottom: 4 }}>Embassy</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.embassy}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Review Stage</p>
              <Tag color={stageColors[selectedFile.reviewStage]}>
                {selectedFile.reviewStage}
              </Tag>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Submitted</p>
              <p style={{ fontWeight: 500 }}>
                {dayjs(selectedFile.submissionDate).format("DD MMM YYYY")}
              </p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Days Since Submission</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.daysSinceSubmission} days</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Agent</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.agent}</p>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <p style={{ color: "#999", marginBottom: 4 }}>Remarks</p>
              <p style={{ fontWeight: 500 }}>{selectedFile.remarks}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
