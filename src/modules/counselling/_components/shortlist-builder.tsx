"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type { ShortlistItem } from "@/types/counselling.types";
import { Globe, School, BookOpen, Plus, X } from "lucide-react";

type ShortlistBuilderProps = {
  data: ShortlistItem[];
};

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  Country: { icon: Globe, color: "text-blue-600", bg: "bg-blue-50" },
  University: { icon: School, color: "text-purple-600", bg: "bg-purple-50" },
  Course: { icon: BookOpen, color: "text-emerald-600", bg: "bg-emerald-50" },
};

export function ShortlistBuilder({ data }: ShortlistBuilderProps) {
  const [items, setItems] = useState<ShortlistItem[]>(data);
  const [selectedStudent, setSelectedStudent] = useState(
    data[0]?.studentName || ""
  );
  const [activeTab, setActiveTab] = useState<"Country" | "University" | "Course">("Country");

  const students = [...new Set(data.map((s) => s.studentName))];
  const filteredItems = items.filter(
    (i) => i.studentName === selectedStudent && i.type === activeTab
  );

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Country / University / Course Shortlist
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Build and manage student preference shortlists
            </p>
          </div>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {students.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 p-1 bg-gray-100 rounded-lg w-fit">
          {(["Country", "University", "Course"] as const).map((tab) => {
            const config = typeConfig[tab];
            const Icon = config.icon;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Icon size={14} />
                {tab}
              </button>
            );
          })}
        </div>

        {/* Items */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all"
              >
                <div className={`p-2 rounded-lg ${config.bg}`}>
                  <Icon size={16} className={config.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">
                    {item.name}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    {item.ranking && (
                      <span className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                        {item.ranking}
                      </span>
                    )}
                    {item.location && (
                      <span className="text-xs text-gray-500">
                        {item.location}
                      </span>
                    )}
                    {item.duration && (
                      <span className="text-xs text-gray-500">
                        {item.duration}
                      </span>
                    )}
                    {item.tuitionFee && (
                      <span className="text-xs text-emerald-600 font-medium">
                        {item.tuitionFee}
                      </span>
                    )}
                  </div>
                  {item.notes && (
                    <p className="text-xs text-gray-400 mt-1">{item.notes}</p>
                  )}
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-all cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
          {filteredItems.length === 0 && (
            <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
              {React.createElement(typeConfig[activeTab].icon, { size: 24, className: "text-gray-300 mx-auto mb-2" })}
              <p className="text-sm text-gray-400">
                No {activeTab.toLowerCase()} shortlisted yet
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
