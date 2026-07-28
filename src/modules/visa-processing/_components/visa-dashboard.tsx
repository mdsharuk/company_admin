"use client";

import React from "react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { Card } from "@/modules/@common";
import { Plane, Clock, Send, CheckCircle, XCircle } from "lucide-react";
import type { VisaFile } from "@/types/visa-processing.types";

type VisaDashboardProps = { data: VisaFile[] };

export function VisaDashboard({ data }: VisaDashboardProps) {
  const total = data.length;
  const pending = data.filter((v) => v.status === "Draft" || v.status === "Pending").length;
  const submitted = data.filter((v) => v.status === "Submitted").length;
  const approved = data.filter((v) => v.status === "Approved").length;
  const refused = data.filter((v) => v.status === "Refused").length;

  const stats = [
    { label: "Total Files", value: String(total), icon: Plane, color: "bg-blue-50 text-blue-600", change: "All visa files", up: true },
    { label: "Pending", value: String(pending), icon: Clock, color: "bg-amber-50 text-amber-600", change: "Awaiting submission", up: true },
    { label: "Submitted", value: String(submitted), icon: Send, color: "bg-indigo-50 text-indigo-600", change: "In processing", up: true },
    { label: "Approved", value: String(approved), icon: CheckCircle, color: "bg-emerald-50 text-emerald-600", change: "Visas granted", up: true },
    { label: "Refused", value: String(refused), icon: XCircle, color: "bg-red-50 text-red-600", change: "Need attention", up: false },
  ];

  const byCountry = data.reduce((acc, v) => {
    acc[v.country] = (acc[v.country] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byStatus = data.reduce((acc, v) => {
    acc[v.status] = (acc[v.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusColors: Record<string, string> = {
    Draft: "bg-gray-100 text-gray-600",
    Pending: "bg-amber-100 text-amber-600",
    Submitted: "bg-blue-100 text-blue-600",
    Approved: "bg-emerald-100 text-emerald-600",
    Refused: "bg-red-100 text-red-600",
  };

  return (
    <div className="space-y-6">
      <StatCardGrid>
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Visa Files by Country</h3>
            <div className="space-y-3">
              {Object.entries(byCountry).sort((a, b) => b[1] - a[1]).map(([country, count]) => (
                <div key={country} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{country}</span>
                  <span className="text-sm font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Visa Files by Status</h3>
            <div className="space-y-3">
              {Object.entries(byStatus).sort((a, b) => b[1] - a[1]).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]}`}>{status}</span>
                  <span className="text-sm font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
