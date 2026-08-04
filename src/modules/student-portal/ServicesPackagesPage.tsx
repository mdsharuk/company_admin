"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  Card,
  CardHeader,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  studentServices,
  studentPackages,
  portalStudent,
} from "@/data/student-portal.data";
import type { StudentService, StudentPackage } from "@/types/student-portal.types";

interface ServicesPackagesPageProps {
  activeSection?: string;
}

const serviceStatusColor: Record<string, string> = {
  Active: "green",
  "In Progress": "blue",
  Completed: "default",
};

const packageStatusColor: Record<string, string> = {
  Active: "green",
  Completed: "default",
};

export default function ServicesPackagesPage({
  activeSection,
}: ServicesPackagesPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "purchased-services",
      label: "Purchased Services",
      children: <PurchasedServices />,
    },
    {
      key: "assigned-packages",
      label: "Assigned Packages",
      children: <AssignedPackages />,
    },
    {
      key: "package-details",
      label: "Package Details",
      children: <PackageDetails />,
    },
    {
      key: "service-status",
      label: "Service Status",
      children: <ServiceStatus />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "purchased-services";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "My Services & Packages" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="My Services & Packages"
            description="Services and packages purchased for your study abroad journey."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/services-packages/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function PurchasedServices() {
  const columns: ColumnsType<StudentService> = [
    { title: "Service", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Purchased On", dataIndex: "purchasedDate", key: "purchasedDate" },
    { title: "Assigned Staff", dataIndex: "assignedStaff", key: "assignedStaff" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={serviceStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentServices}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}

function AssignedPackages() {
  const columns: ColumnsType<StudentPackage> = [
    { title: "Package", dataIndex: "name", key: "name" },
    { title: "Purchased On", dataIndex: "purchasedDate", key: "purchasedDate" },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (v: number) => `$${v.toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v: string) => <Tag color={packageStatusColor[v]}>{v}</Tag>,
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentPackages}
      pagination={false}
      scroll={{ x: 520 }}
    />
  );
}

function PackageDetails() {
  return (
    <div className="space-y-4">
      <Descriptions
        bordered
        size="middle"
        column={{ xs: 1, sm: 1, md: 2, lg: 2 }}
        items={[
          { key: "1", label: "Student", children: portalStudent.name },
          { key: "2", label: "Counsellor", children: portalStudent.counsellorName },
          { key: "3", label: "Branch", children: portalStudent.branchName },
          { key: "4", label: "Preferred Countries", children: portalStudent.preferredCountries },
        ]}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {studentPackages.map((p) => (
          <Card key={p.id}>
            <CardPadding>
              <CardHeader
                title={p.name}
                description={`Purchased ${p.purchasedDate}`}
              />
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-500">Package Price</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${p.price.toLocaleString()}
                  </p>
                </div>
                <Tag color={packageStatusColor[p.status]}>{p.status}</Tag>
              </div>
            </CardPadding>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ServiceStatus() {
  return (
    <Table
      rowKey="id"
      columns={[
        { title: "Service", dataIndex: "name", key: "name" },
        { title: "Category", dataIndex: "category", key: "category" },
        { title: "Assigned Staff", dataIndex: "assignedStaff", key: "assignedStaff" },
        {
          title: "Status",
          dataIndex: "status",
          key: "status",
          render: (v: string) => <Tag color={serviceStatusColor[v]}>{v}</Tag>,
        },
      ]}
      dataSource={studentServices}
      pagination={false}
      scroll={{ x: 560 }}
    />
  );
}