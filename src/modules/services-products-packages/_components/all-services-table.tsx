"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Service } from "@/types/services-products-packages.types";

type AllServicesTableProps = { data: Service[]; onAdd?: () => void };

const statusColor: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-600 border border-gray-200",
};

export function AllServicesTable({ data, onAdd }: AllServicesTableProps) {
  const categories = [...new Set(data.map((s) => s.category))];
  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }] },
    { key: "category", label: "Category", options: categories.map((c) => ({ label: c, value: c })) },
  ];
  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as Service).id}</span> },
    { key: "name", title: "Service Name", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as Service).name}</span> },
    { key: "category", title: "Category", render: (_v, r) => <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600">{(r as unknown as Service).category}</span> },
    { key: "price", title: "Price", hideOnMobile: true, render: (_v, r) => <span className="text-sm font-medium text-gray-900">{(r as unknown as Service).price}</span> },
    { key: "taxApplicable", title: "Tax", hideOnMobile: true, render: (_v, r) => (r as unknown as Service).taxApplicable ? <span className="text-xs text-emerald-600">Yes</span> : <span className="text-xs text-gray-400">No</span> },
    { key: "status", title: "Status", render: (_v, r) => <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[(r as unknown as Service).status]}`}>{(r as unknown as Service).status}</span> },
  ];
  return <CommonTable title="All Services" description="Manage your service offerings" data={data as unknown as Record<string, unknown>[]} columns={columns} filters={filters} searchPlaceholder="Search services..." addButtonLabel="Add Service" addButtonClassName="cursor-pointer inline-flex items-center gap-1.5 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-all" onAdd={onAdd} searchKey={(r, s) => { const sr = r as unknown as Service; return sr.name.toLowerCase().includes(s) || sr.category.toLowerCase().includes(s); }} pageSize={10} />;
}
