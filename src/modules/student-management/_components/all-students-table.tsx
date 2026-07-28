"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { Student } from "@/types/student-management.types";
import Link from "next/link";

type AllStudentsTableProps = {
  data: Student[];
  prefilteredStatus?: "Active" | "Inactive";
  onAdd?: () => void;
};

const statusColorMap: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-600 border border-gray-200",
};

export function AllStudentsTable({ data, prefilteredStatus, onAdd }: AllStudentsTableProps) {
  const counsellors = [...new Set(data.map((s) => s.assignedCounsellor))];
  const countries = [...new Set(data.map((s) => s.countryInterest))];

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    },
    {
      key: "assignedCounsellor",
      label: "Counsellor",
      options: counsellors.map((c) => ({ label: c, value: c })),
    },
    {
      key: "countryInterest",
      label: "Country",
      options: countries.map((c) => ({ label: c, value: c })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "Student ID",
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <Link
            href={`/company-admin/student-management/student-timeline?student=${student.id}`}
            className="font-mono text-xs text-blue-600 hover:text-blue-700"
          >
            {student.id}
          </Link>
        );
      },
    },
    {
      key: "name",
      title: "Name",
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {student.name}
          </span>
        );
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const student = record as unknown as Student;
        return <span className="text-sm text-gray-600">{student.email}</span>;
      },
    },
    {
      key: "countryInterest",
      title: "Country / Course Interest",
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <span className="text-sm text-gray-900">
            {student.countryInterest} ({student.courseInterest})
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[student.status]}`}
          >
            {student.status}
          </span>
        );
      },
    },
    {
      key: "assignedCounsellor",
      title: "Assigned Counsellor",
      hideOnMobile: true,
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <span className="text-sm text-gray-700">
            {student.assignedCounsellor}
          </span>
        );
      },
    },
    {
      key: "phone",
      title: "Phone",
      hideOnMobile: true,
      render: (_value, record) => {
        const student = record as unknown as Student;
        return <span className="text-sm text-gray-600">{student.phone}</span>;
      },
    },
    {
      key: "createdAt",
      title: "Enrolled",
      hideOnTablet: true,
      render: (_value, record) => {
        const student = record as unknown as Student;
        return (
          <span className="text-xs text-gray-500">{student.createdAt}</span>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="All Students"
      description="Complete list of enrolled students"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by name, email, ID..."
      addButtonLabel="Add Student"
      onAdd={onAdd}
      searchKey={(record, searchTerm) => {
        const student = record as unknown as Student;
        return (
          student.name.toLowerCase().includes(searchTerm) ||
          student.email.toLowerCase().includes(searchTerm) ||
          student.id.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
