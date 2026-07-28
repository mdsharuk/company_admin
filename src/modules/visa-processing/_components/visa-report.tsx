"use client";

import React from "react";
import { Card } from "@/modules/@common";
import { BarChart } from "@/modules/@common/bar-chart";
import { CheckCircle, XCircle, Clock, Send } from "lucide-react";
import type { VisaFile } from "@/types/visa-processing.types";

type VisaReportProps = { data: VisaFile[] };

export function VisaReport({ data }: VisaReportProps) {
  const total = data.length;
  const draft = data.filter((v) => v.status === "Draft").length;
  const pending = data.filter((v) => v.status === "Pending").length;
  const submitted = data.filter((v) => v.status === "Submitted").length;
  const approved = data.filter((v) => v.status === "Approved").length;
  const refused = data.filter((v) => v.status === "Refused").length;

  const barData = [
    { label: "Draft", values: [draft] },
    { label: "Pending", values: [pending] },
    { label: "Submitted", values: [submitted] },
    { label: "Approved", values: [approved] },
    { label: "Refused", values: [refused] },
  ];

  const byCountry = data.reduce((acc, v) => {
    if (!acc[v.country]) acc[v.country] = { approved: 0, refused: 0, pending: 0 };
    if (v.status === "Approved") acc[v.country].approved++;
    else if (v.status === "Refused") acc[v.country].refused++;
    else acc[v.country].pending++;
    return acc;
  }, {} as Record<string, { approved: number; refused: number; pending: number }>);

  const approvalRate = total > 0 ? ((approved / total) * 100).toFixed(1) : "0";
  const refusalRate = total > 0 ? ((refused / total) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{total}</p>
            <p className="text-xs text-gray-500 mt-1">Total Applications</p>
          </div>
        </Card>
        <Card>
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{approvalRate}%</p>
            <p className="text-xs text-gray-500 mt-1">Approval Rate</p>
          </div>
        </Card>
        <Card>
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{refusalRate}%</p>
            <p className="text-xs text-gray-500 mt-1">Refusal Rate</p>
          </div>
        </Card>
        <Card>
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{submitted + pending}</p>
            <p className="text-xs text-gray-500 mt-1">In Progress</p>
          </div>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Visa Status Breakdown</h3>
          <BarChart data={barData} />
        </div>
      </Card>

      {/* Country Breakdown */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Country-wise Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 text-xs font-medium text-gray-500">Country</th>
                  <th className="text-center py-2 text-xs font-medium text-emerald-600">Approved</th>
                  <th className="text-center py-2 text-xs font-medium text-red-600">Refused</th>
                  <th className="text-center py-2 text-xs font-medium text-blue-600">Pending</th>
                  <th className="text-center py-2 text-xs font-medium text-gray-500">Total</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(byCountry).map(([country, counts]) => (
                  <tr key={country} className="border-b border-gray-100">
                    <td className="py-2.5 font-medium text-gray-900">{country}</td>
                    <td className="py-2.5 text-center"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-600">{counts.approved}</span></td>
                    <td className="py-2.5 text-center"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600">{counts.refused}</span></td>
                    <td className="py-2.5 text-center"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600">{counts.pending}</span></td>
                    <td className="py-2.5 text-center font-medium text-gray-900">{counts.approved + counts.refused + counts.pending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}
