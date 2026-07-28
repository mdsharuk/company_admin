"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  DollarSign,
  Building2,
  Clock,
  AlertTriangle,
  Activity,
  XCircle,
} from "lucide-react";
import { PlatformOverview } from "./PlatformOverview";
import { RevenueSummary } from "./RevenueSummary";
import { ActiveCompanies } from "./ActiveCompanies";
import { TrialCompanies } from "./TrialCompanies";
import { ExpiredCompanies } from "./ExpiredCompanies";
import { RecentlyExpired } from "./RecentlyExpired";
import { SystemUsage } from "./SystemUsage";

const tabs = [
  { id: "overview", label: "Platform Overview", icon: LayoutDashboard },
  { id: "revenue", label: "Revenue Summary", icon: DollarSign },
  { id: "active", label: "Active Companies", icon: Building2 },
  { id: "trial", label: "Trial Companies", icon: Clock },
  { id: "recently-expired", label: "Recently Expired", icon: AlertTriangle },
  { id: "expired", label: "Expired Companies", icon: XCircle },
  { id: "usage", label: "System Usage", icon: Activity },
];

export function SaaSDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <PlatformOverview />;
      case "revenue":
        return <RevenueSummary />;
      case "active":
        return <ActiveCompanies />;
      case "trial":
        return <TrialCompanies />;
      case "expired":
        return <ExpiredCompanies />;
      case "recently-expired":
        return <RecentlyExpired />;
      case "usage":
        return <SystemUsage />;
      default:
        return <PlatformOverview />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="px-4 py-3 border-b border-gray-100">
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            SaaS Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your platform.
          </p>
        </div>
        <div className="px-4 py-2 overflow-x-auto">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "btn-action"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {renderContent()}
    </div>
  );
}
