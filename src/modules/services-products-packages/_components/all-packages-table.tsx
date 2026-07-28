"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Package } from "@/types/services-products-packages.types";

type AllPackagesTableProps = { data: Package[]; onAdd?: () => void };

const statusColor: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-600 border border-gray-200",
};

export function AllPackagesTable({ data, onAdd }: AllPackagesTableProps) {
  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }] },
  ];
  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as Package).id}</span> },
    { key: "name", title: "Package Name", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as Package).name}</span> },
    { key: "includedServices", title: "Included Services", hideOnMobile: true, render: (_v, r) => {
      const pkg = r as unknown as Package;
      return <span className="text-xs text-gray-600">{pkg.includedServices.length} services, {pkg.includedProducts.length} products</span>;
    }},
    { key: "bundledPrice", title: "Price", render: (_v, r) => {
      const pkg = r as unknown as Package;
      return <div><span className="text-sm font-medium text-gray-900">{pkg.bundledPrice}</span><span className="text-xs text-gray-400 line-through ml-2">{pkg.originalPrice}</span></div>;
    }},
    { key: "discount", title: "Discount", hideOnMobile: true, render: (_v, r) => <span className="text-xs font-medium text-emerald-600">{(r as unknown as Package).discount} off</span> },
    { key: "status", title: "Status", render: (_v, r) => <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[(r as unknown as Package).status]}`}>{(r as unknown as Package).status}</span> },
  ];
  return <CommonTable title="All Packages" description="Manage bundled service packages" data={data as unknown as Record<string, unknown>[]} columns={columns} filters={filters} searchPlaceholder="Search packages..." addButtonLabel="Add Package" addButtonClassName="cursor-pointer inline-flex items-center gap-1.5 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-all" onAdd={onAdd} searchKey={(r, s) => (r as unknown as Package).name.toLowerCase().includes(s)} pageSize={10} />;
}
