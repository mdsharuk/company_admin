"use client";

import React, { useState } from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CompanySettingsComponent from "@/modules/settings/_components/company-settings";
import WorkflowSettingsComponent from "@/modules/settings/_components/workflow-settings";
import StatusSettingsComponent from "@/modules/settings/_components/status-settings";
import NotificationSettingsComponent from "@/modules/settings/_components/notification-settings";
import InvoiceSettingsComponent from "@/modules/settings/_components/invoice-settings";
import ServiceSettingsComponent from "@/modules/settings/_components/service-settings";
import { Building2, GitBranch, Tag, Bell, FileText, Package } from "lucide-react";

const tabs = [
  { key: "company", label: "Company Settings", icon: Building2 },
  { key: "workflow", label: "Workflow Settings", icon: GitBranch },
  { key: "status", label: "Status Settings", icon: Tag },
  { key: "notification", label: "Notification Settings", icon: Bell },
  { key: "invoice", label: "Invoice Settings", icon: FileText },
  { key: "service", label: "Service Settings", icon: Package },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div className="bg-white rounded-xl border border-gray-200 p-1.5">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.key ? "bg-[#0B3A5D] text-white shadow-sm" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "company" && <CompanySettingsComponent />}
      {activeTab === "workflow" && <WorkflowSettingsComponent />}
      {activeTab === "status" && <StatusSettingsComponent />}
      {activeTab === "notification" && <NotificationSettingsComponent />}
      {activeTab === "invoice" && <InvoiceSettingsComponent />}
      {activeTab === "service" && <ServiceSettingsComponent />}
    </div>
  );
}
