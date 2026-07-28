"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Button, message } from "antd";
import { FileText, Download, CheckCircle, Clock, AlertTriangle, Filter } from "lucide-react";
import type { OfferLetter } from "@/types/application-admission.types";

type OfferLettersTableProps = { data: OfferLetter[] };

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Pending: { color: "text-amber-600 bg-amber-50 border-amber-200", icon: Clock },
  Downloaded: { color: "text-blue-600 bg-blue-50 border-blue-200", icon: Download },
  Accepted: { color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: CheckCircle },
  Expired: { color: "text-red-600 bg-red-50 border-red-200", icon: AlertTriangle },
};

export function OfferLettersTable({ data }: OfferLettersTableProps) {
  const [activeTab, setActiveTab] = useState<"all" | "Conditional" | "Unconditional">("all");

  const filtered = activeTab === "all" ? data : data.filter((o) => o.type === activeTab);
  const conditional = data.filter((o) => o.type === "Conditional");
  const unconditional = data.filter((o) => o.type === "Unconditional");

  const tabs = [
    { key: "all", label: "All Offers", count: data.length },
    { key: "Conditional", label: "Conditional", count: conditional.length },
    { key: "Unconditional", label: "Unconditional", count: unconditional.length },
  ];

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50"><FileText size={20} className="text-indigo-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Offer Letters</h2><p className="text-sm text-gray-500">Manage conditional and unconditional offer letters</p></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 p-1 bg-gray-100 rounded-lg w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              style={activeTab === tab.key ? { backgroundColor: "#0B3A5D", color: "#fff" } : undefined}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${activeTab !== tab.key ? "text-gray-600 hover:text-gray-900 hover:bg-white" : ""}`}
            >
              {tab.label} <span className="ml-1.5 text-xs opacity-70">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Offer Cards */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No offer letters found</p>
          ) : filtered.map((offer) => {
            const cfg = statusConfig[offer.status];
            const StatusIcon = cfg.icon;
            return (
              <div key={offer.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all">
                <div className="p-2 rounded-lg bg-indigo-50"><FileText size={18} className="text-indigo-600" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900 text-sm">{offer.studentName}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${offer.type === "Conditional" ? "bg-amber-50 text-amber-600 border border-amber-200" : "bg-emerald-50 text-emerald-600 border border-emerald-200"}`}>{offer.type}</span>
                  </div>
                  <p className="text-xs text-gray-500">{offer.university} — {offer.course}</p>
                  {offer.conditions && offer.conditions.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {offer.conditions.map((c, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                          <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0"></span>
                          {c}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-gray-500">Issued: {offer.issueDate}</p>
                  <p className="text-xs text-gray-500">Deadline: {offer.deadline}</p>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.color}`}>
                  <StatusIcon size={12} />{offer.status}
                </span>
                <Button size="small" icon={<Download size={14} />} className="shrink-0">Download</Button>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
