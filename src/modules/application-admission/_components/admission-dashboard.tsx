"use client";

import React from "react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { Card } from "@/modules/@common";
import { FileText, Clock, Send, CheckCircle, XCircle, TrendingUp } from "lucide-react";
import type { Application } from "@/types/application-admission.types";

type AdmissionDashboardProps = { data: Application[] };

export function AdmissionDashboard({ data }: AdmissionDashboardProps) {
  const total = data.length;
  const pending = data.filter((a) => a.status === "Draft" || a.status === "Under Review").length;
  const submitted = data.filter((a) => a.status === "Submitted").length;
  const offers = data.filter((a) => a.status === "Offer Received" || a.status === "Accepted").length;
  const rejected = data.filter((a) => a.status === "Rejected").length;

  const stats = [
    { label: "Total Applications", value: String(total), icon: FileText, color: "bg-blue-50 text-blue-600", change: "+3 this month", up: true },
    { label: "Pending", value: String(pending), icon: Clock, color: "bg-amber-50 text-amber-600", change: "2 under review", up: true },
    { label: "Submitted", value: String(submitted), icon: Send, color: "bg-indigo-50 text-indigo-600", change: "Awaiting response", up: true },
    { label: "Offers Received", value: String(offers), icon: CheckCircle, color: "bg-emerald-50 text-emerald-600", change: "+1 this week", up: true },
    { label: "Rejected", value: String(rejected), icon: XCircle, color: "bg-red-50 text-red-600", change: "1 this month", up: false },
  ];

  const byUniversity = data.reduce((acc, app) => {
    acc[app.university] = (acc[app.university] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byStatus = data.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusColors: Record<string, string> = {
    Draft: "bg-gray-100 text-gray-600",
    Submitted: "bg-blue-100 text-blue-600",
    "Under Review": "bg-amber-100 text-amber-600",
    "Offer Received": "bg-emerald-100 text-emerald-600",
    Accepted: "bg-emerald-100 text-emerald-600",
    Rejected: "bg-red-100 text-red-600",
  };

  return (
    <div className="space-y-6">
      <StatCardGrid>
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Applications by University</h3>
            <div className="space-y-3">
              {Object.entries(byUniversity).sort((a, b) => b[1] - a[1]).map(([uni, count]) => (
                <div key={uni} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{uni}</span>
                  <span className="text-sm font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Applications by Status</h3>
            <div className="space-y-3">
              {Object.entries(byStatus).sort((a, b) => b[1] - a[1]).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status] || "bg-gray-100 text-gray-600"}`}>{status}</span>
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
