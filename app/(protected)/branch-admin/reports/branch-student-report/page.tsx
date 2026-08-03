"use client";

import { useState } from "react";
import { Button, DatePicker, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined, FileTextOutlined, ReloadOutlined } from "@ant-design/icons";
import { BarChart, Card, CardPadding, StatCard, StatCardGrid } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AlertCircle, CheckCircle2, FileText, Globe, GraduationCap, Plane, UserCheck, Users, XCircle } from "lucide-react";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

type CountryRow = { key: string; country: string; students: number; applications: number; visaApproved: number };
type StatusRow = { key: string; status: string; count: number };
type DateRange = [dayjs.Dayjs | null | undefined, dayjs.Dayjs | null | undefined] | null;

const COUNTRY_STATS: CountryRow[] = [
  { key: "1", country: "Nigeria", students: 118, applications: 64, visaApproved: 41 },
  { key: "2", country: "India", students: 96, applications: 52, visaApproved: 33 },
  { key: "3", country: "Bangladesh", students: 84, applications: 47, visaApproved: 30 },
  { key: "4", country: "Philippines", students: 72, applications: 39, visaApproved: 25 },
  { key: "5", country: "Pakistan", students: 58, applications: 32, visaApproved: 19 },
  { key: "6", country: "Ghana", students: 34, applications: 18, visaApproved: 11 },
];

const STUDENT_STATUSES: StatusRow[] = [
  { key: "1", status: "Active", count: 214 },
  { key: "2", status: "Application Stage", count: 96 },
  { key: "3", status: "Visa Stage", count: 78 },
  { key: "4", status: "Completed", count: 58 },
  { key: "5", status: "Cancelled", count: 16 },
];

const STATUS_COLORS: Record<string, string> = {
  "Active": "success",
  "Application Stage": "blue",
  "Visa Stage": "geekblue",
  "Completed": "green",
  "Cancelled": "error",
};

const totalStudents = STUDENT_STATUSES.reduce((sum, s) => sum + s.count, 0);

const statusColumns: ColumnsType<StatusRow> = [
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (val: string) => <Tag color={STATUS_COLORS[val]}>{val}</Tag>,
  },
  { title: "Count", dataIndex: "count", key: "count", sorter: (a, b) => a.count - b.count },
  {
    title: "Percentage",
    dataIndex: "count",
    key: "percentage",
    render: (count: number) => `${((count / totalStudents) * 100).toFixed(1)}%`,
  },
];

const countryColumns: ColumnsType<CountryRow> = [
  { title: "Country", dataIndex: "country", key: "country", render: (val: string) => <span className="font-medium text-gray-900">{val}</span> },
  { title: "Student Count", dataIndex: "students", key: "students", sorter: (a, b) => a.students - b.students },
  { title: "Application Count", dataIndex: "applications", key: "applications", render: (val: number) => <Tag color="blue">{val}</Tag> },
  { title: "Visa Approved", dataIndex: "visaApproved", key: "visaApproved", render: (val: number) => <Tag color="success">{val}</Tag> },
  {
    title: "Visa Success Rate",
    dataIndex: "visaApproved",
    key: "visaRate",
    render: (value: number, record: CountryRow) => {
      const rate = record.applications > 0 ? ((value / record.applications) * 100).toFixed(1) : "0.0";
      return <Tag color="geekblue">{rate}%</Tag>;
    },
  },
];

export default function BranchStudentReportPage() {
  const [dateRange, setDateRange] = useState<DateRange>(null);

  const studentsWithApplications = 96 + 78;
  const studentsWithVisaFile = 78;
  const studentsWithDuePayment = 43;

  const handleReset = () => setDateRange(null);

  const chartData = COUNTRY_STATS.map((item) => ({
    label: item.country.length > 8 ? item.country.substring(0, 7) + "…" : item.country,
    values: [item.students, item.visaApproved],
  }));

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Student Report</h1>
          <p className="text-sm text-gray-500 mt-1">Student enrollment, application and visa analytics</p>
        </div>
        <div className="flex gap-2">
          <Button type="primary" icon={<FileTextOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>PDF</Button>
          <Button type="primary" icon={<DownloadOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}>Excel</Button>
        </div>
      </div>

      <StatCardGrid>
        <StatCard label="Total Students" value={String(totalStudents)} icon={Users} change="15.3%" up />
        <StatCard label="Active" value="214" icon={UserCheck} change="9.8%" up />
        <StatCard label="Completed" value="58" icon={CheckCircle2} change="6.2%" up />
        <StatCard label="Cancelled" value="16" icon={XCircle} change="3.4%" up={false} />
        <StatCard label="Students with Applications" value={String(studentsWithApplications)} icon={FileText} change="11.5%" up />
        <StatCard label="Students with Visa File" value={String(studentsWithVisaFile)} icon={Plane} change="8.7%" up />
        <StatCard label="Students with Due Payment" value={String(studentsWithDuePayment)} icon={AlertCircle} change="2.1%" up={false} />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Students by Country</span>
              <span className="text-xs text-gray-400">Students vs visa approved</span>
            </div>
            <div className="flex items-center gap-2">
              <RangePicker
                value={dateRange}
                onChange={(dates) => setDateRange(dates)}
                className="w-64"
                size="small"
              />
              <Button size="small" icon={<ReloadOutlined />} onClick={handleReset} style={{ transition: "none" }}>Reset</Button>
            </div>
          </div>
          <BarChart
            data={chartData}
            colors={["bg-blue-500", "bg-emerald-500"]}
            labels={["Students", "Visa Approved"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Student Status</h3>
              <p className="text-xs text-gray-400 mt-0.5">Breakdown of all students by current stage</p>
            </div>
            <GraduationCap size={18} className="text-gray-300" />
          </div>
          <Table columns={statusColumns} dataSource={STUDENT_STATUSES} rowKey="key" pagination={false} scroll={{ x: 500 }} />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Country-Wise Report</h3>
              <p className="text-xs text-gray-400 mt-0.5">Students, applications and visa approvals by country</p>
            </div>
            <Globe size={18} className="text-gray-300" />
          </div>
          <Table
            columns={countryColumns}
            dataSource={COUNTRY_STATS}
            rowKey="key"
            pagination={false}
            scroll={{ x: 700 }}
            summary={() => {
              const totalStudents = COUNTRY_STATS.reduce((sum, c) => sum + c.students, 0);
              const totalApps = COUNTRY_STATS.reduce((sum, c) => sum + c.applications, 0);
              const totalVisa = COUNTRY_STATS.reduce((sum, c) => sum + c.visaApproved, 0);
              return (
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0}><span className="font-semibold">Total</span></Table.Summary.Cell>
                  <Table.Summary.Cell index={1}><span className="font-semibold">{totalStudents}</span></Table.Summary.Cell>
                  <Table.Summary.Cell index={2}><Tag color="blue">{totalApps}</Tag></Table.Summary.Cell>
                  <Table.Summary.Cell index={3}><Tag color="success">{totalVisa}</Tag></Table.Summary.Cell>
                  <Table.Summary.Cell index={4}><Tag color="geekblue">{(totalApps > 0 ? (totalVisa / totalApps) * 100 : 0).toFixed(1)}%</Tag></Table.Summary.Cell>
                </Table.Summary.Row>
              );
            }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
