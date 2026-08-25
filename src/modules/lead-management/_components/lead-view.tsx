"use client";

import { useState } from "react";
import type { Lead } from "@/types/lead.types";
import { SmsModal } from "./sms-modal";
import { AssignToModal } from "./assign-to-modal";
import { AddTaskDrawer } from "./add-task-drawer";
import { EditLeadDrawer } from "./edit-lead-drawer";

const getAvatarColor = () => "#06b6d4";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const statusSteps = [
  { key: "new", label: "New" },
  { key: "call", label: "Call Status" },
  { key: "type", label: "Type" },
  { key: "followup", label: "Follow Up" },
  { key: "qualified", label: "Qualified" },
];

const mockTimeline = [
  {
    date: "December 19, 2024",
    entries: [
      {
        user: "Arun",
        action: "New Lead Entry by Arun at 19th Dec, 2024",
        type: "Lead Entry",
        time: "1 year ago",
        color: "#6366f1",
      },
    ],
  },
  {
    date: "September 17, 2023",
    entries: [
      {
        user: "Maohmmad Mamun Hossain",
        action: "Lead Assign by Maohmmad Mamun Hossain at 17th Sep, 2023",
        type: "Lead Assign",
        time: "2 years ago",
        color: "#14b8a6",
      },
    ],
  },
  {
    date: "September 04, 2023",
    entries: [
      {
        user: "Maohmmad Mamun Hossain",
        action: "Lead Assign by Maohmmad Mamun Hossain at 04th Sep, 2023",
        type: "Lead Assign",
        time: "2 years ago",
        color: "#14b8a6",
      },
      {
        user: "Maohmmad Mamun Hossain",
        action: "New Lead Entry by Maohmmad Mamun Hossain at 04th Sep, 2023",
        type: "Lead Entry",
        time: "2 years ago",
        color: "#6366f1",
      },
    ],
  },
];

type LeadViewProps = {
  lead: Lead | null;
};

export function LeadView({ lead }: LeadViewProps) {
  const [showSms, setShowSms] = useState(false);
  const [showAssign, setShowAssign] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showEditLead, setShowEditLead] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<
    "activity" | "conversation"
  >("activity");
  const [activeContentTab, setActiveContentTab] = useState<
    "timeline" | "notes" | "tasks"
  >("timeline");
  const [taskFilter, setTaskFilter] = useState<
    "all" | "upcoming" | "outcome" | "completed"
  >("all");
  const [notes, setNotes] = useState("");
  const [walkIn, setWalkIn] = useState(false);

  if (!lead) {
    return (
      <div className="bg-white rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg">Lead not found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg min-h-screen">
      {/* Header Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap text-xs">
            <span className="text-gray-700 font-medium">Lead Details:</span>
            <span className="text-gray-700">
              ID: <span className="font-semibold">{lead.id}</span>
            </span>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="text-gray-700">
              Created At:{" "}
              <span className="font-semibold">
                {new Date(lead.createdAt).toLocaleString()}
              </span>
            </span>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="text-gray-700">
              Last Update At:{" "}
              <span className="font-semibold">
                {new Date(lead.updatedAt).toLocaleString()}
              </span>
            </span>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="text-gray-700">
              Created By:{" "}
              <span className="font-semibold">Maohmmad Mamun Hossain</span>
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowSms(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              SMS
            </button>
            <button
              onClick={() => setShowAssign(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Assign to
            </button>
            <button
              onClick={() => setShowAddTask(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Add Task
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
              Add To List
            </button>
            <button
              onClick={() => setShowEditLead(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Sub Header - Assigned To */}
      <div className="px-4 sm:px-5 py-2 border-b border-gray-200">
        <span className="text-xs text-gray-700">
          Assigned To:{" "}
          <span className="font-semibold">{lead.assignedTo || "N/A"}</span>
        </span>
      </div>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row">
        {/* Left Sidebar - Lead Info */}
        <div className="w-full xl:w-72 shrink-0 border-b xl:border-b-0 xl:border-r border-gray-200 p-4 sm:p-5">
          <div className="flex flex-col items-start mb-5">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-2"
              style={{ backgroundColor: getAvatarColor() }}
            >
              {getInitials(lead.name)}
            </div>
            <h2 className="text-lg font-bold text-gray-900">{lead.name}</h2>
            <div className="flex items-center gap-1 text-gray-400 mt-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Email ID
              </p>
              <a
                href={`mailto:${lead.email}`}
                className="text-sm text-[#0B3A5D] hover:underline font-medium"
              >
                {lead.email}
              </a>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Phone Number
              </p>
              <a
                href={`tel:${lead.phone}`}
                className="text-sm text-[#0B3A5D] hover:underline font-medium"
              >
                {lead.phone}
              </a>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Service Type
              </p>
              <p className="text-sm text-[#0B3A5D] font-semibold">Free</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Lead Source
              </p>
              <p className="text-sm text-[#0B3A5D] font-semibold">
                {lead.source || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Is English Tested
              </p>
              <p className="text-sm text-[#0B3A5D] font-semibold">
                {lead.isEnglishTested ? "Yes" : "No"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Referral Source
              </p>
              <p className="text-sm text-[#0B3A5D] font-semibold">
                {lead.referralSource || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-2">
                Walk-in Appointment
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">No</span>
                <button
                  onClick={() => setWalkIn(!walkIn)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${walkIn ? "bg-[#0B3A5D]" : "bg-gray-300"}`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform shadow ${walkIn ? "translate-x-[18px]" : "translate-x-0.5"}`}
                  />
                </button>
                <span className="text-xs text-gray-500">Yes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 min-w-0 p-4 sm:p-5">
          {/* Info Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 mb-6">
            <InfoCard
              icon="cap"
              label="Course Level"
              value={lead.courseLevel || lead.targetCourseLevel}
            />
            <InfoCard
              icon="star"
              label="Specialization"
              value={lead.specialization || lead.specializations?.join(", ")}
            />
            <InfoCard
              icon="pencil"
              label="Examination"
              value={
                lead.englishProficiencies ||
                lead.englishTests?.map((t) => t.test).join(", ")
              }
            />
            <InfoCard
              icon="book"
              label="Prefered Courses"
              value={lead.coursePreference || lead.program}
            />
            <InfoCard
              icon="calendar"
              label="Intake"
              value={lead.intake || lead.intakes?.join(", ")}
            />
            <InfoCard
              icon="graduation"
              label="Higest Education"
              value={lead.levelOfEducation || lead.education}
            />
            <InfoCard
              icon="globe"
              label="Country Preference"
              value={
                lead.countryPreference || lead.preferenceCountries?.join(", ")
              }
            />
            <InfoCard icon="dollar" label="Budget" value={lead.budget} />
          </div>

          {/* Lifecycle Stage & Status Pipeline */}
          <div className="mb-6 bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">
                  Lifecycle Stage
                </p>
                <p className="text-sm text-[#0B3A5D] font-semibold">Lead</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-3">Status</p>
                <div className="overflow-x-auto">
                  <div
                    style={{ height: "36px", width: "100%", minWidth: "400px" }}
                  >
                    <svg
                      viewBox="0 0 1000 36"
                      preserveAspectRatio="none"
                      style={{ width: "100%", height: "90%" }}
                    >
                      {statusSteps.map((step, i) => {
                        const isActive = i === 0;
                        const stepWidth = 1000 / statusSteps.length;
                        const x = i * stepWidth;
                        const chevronW = 30;
                        const r = 18;

                        let d: string;
                        if (i === 0) {
                          d = `M${r},0 L${x + stepWidth - chevronW},0 L${x + stepWidth},18 L${x + stepWidth - chevronW},36 L${r},36 A${r},${r} 0 0,1 0,18 A${r},${r} 0 0,1 ${r},0 Z`;
                        } else if (i === statusSteps.length - 1) {
                          d = `M${x},0 L${x + stepWidth - r},0 A${r},${r} 0 0,1 ${x + stepWidth},18 A${r},${r} 0 0,1 ${x + stepWidth - r},36 L${x},36 L${x + chevronW},18 Z`;
                        } else {
                          d = `M${x},0 L${x + stepWidth - chevronW},0 L${x + stepWidth},18 L${x + stepWidth - chevronW},36 L${x},36 L${x + chevronW},18 Z`;
                        }

                        return (
                          <g key={step.key}>
                            <path
                              d={d}
                              fill={isActive ? "#0B3A5D" : "#e5e7eb"}
                            />
                            <text
                              x={x + stepWidth / 2}
                              y={19}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              fill={isActive ? "#ffffff" : "#9ca3af"}
                              style={{
                                fontSize: "12px",
                                fontFamily: "inherit",
                                fontWeight: 500,
                              }}
                            >
                              {step.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lead Details Section */}
          <div className="border-t border-gray-200 pt-5">
            <div className="flex flex-col md:flex-row">
              {/* Left sidebar */}
              <div className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-gray-200 pr-0 md:pr-4 pb-4 md:pb-0 mb-4 md:mb-0">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Lead Details
                </h3>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveDetailTab("activity")}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded transition-colors cursor-pointer ${
                      activeDetailTab === "activity"
                        ? "bg-blue-50 text-[#0B3A5D] border-l-3 border-[#0B3A5D]"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Activity
                  </button>
                  <button
                    onClick={() => setActiveDetailTab("conversation")}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded transition-colors cursor-pointer ${
                      activeDetailTab === "conversation"
                        ? "bg-blue-50 text-[#0B3A5D] border-l-3 border-[#0B3A5D]"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    Conversation
                  </button>
                </nav>
              </div>

              {/* Right content */}
              <div className="flex-1 min-w-0 md:pl-6">
                {/* Tabs */}
                <div className="flex items-center gap-4 sm:gap-6 border-b border-gray-200 mb-4 overflow-x-auto">
                  <button
                    onClick={() => setActiveContentTab("timeline")}
                    className={`pb-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      activeContentTab === "timeline"
                        ? "text-[#0B3A5D] border-b-2 border-[#0B3A5D]"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Activity Timeline
                  </button>
                  <button
                    onClick={() => setActiveContentTab("notes")}
                    className={`pb-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      activeContentTab === "notes"
                        ? "text-[#0B3A5D] border-b-2 border-[#0B3A5D]"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Notes
                  </button>
                  <button
                    onClick={() => setActiveContentTab("tasks")}
                    className={`pb-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      activeContentTab === "tasks"
                        ? "text-[#0B3A5D] border-b-2 border-[#0B3A5D]"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Tasks
                  </button>
                </div>

                {/* Tab Content */}
                {activeContentTab === "timeline" && (
                  <div>
                    <p className="text-xs text-gray-500 mb-4">Filter by:</p>
                    <div className="space-y-5">
                      {mockTimeline.map((group, gi) => (
                        <div key={gi}>
                          <p className="text-sm font-semibold text-gray-900 mb-3">
                            {group.date}
                          </p>
                          <div className="space-y-3 ml-2">
                            {group.entries.map((entry, ei) => (
                              <div key={ei} className="flex items-start gap-3">
                                <div
                                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5"
                                  style={{ backgroundColor: entry.color }}
                                >
                                  {entry.user.charAt(0)}
                                </div>
                                <div className="flex-1 bg-gray-50 rounded-lg px-3 sm:px-4 py-2.5 border border-gray-100">
                                  <p className="text-xs sm:text-sm">
                                    <span className="text-[#0B3A5D] font-medium">
                                      {entry.action}
                                    </span>
                                    <span className="text-gray-400 mx-1 sm:mx-2">
                                      •
                                    </span>
                                    <span className="text-gray-500 text-xs">
                                      {entry.type}
                                    </span>
                                    <span className="text-gray-400 mx-1 sm:mx-2">
                                      •
                                    </span>
                                    <span className="text-gray-400 text-xs">
                                      {entry.time}
                                    </span>
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeContentTab === "notes" && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Notes
                    </h4>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Type your notes here"
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0B3A5D] focus:border-transparent"
                    />
                    <button
                      type="button"
                      className="mt-3 inline-flex items-center justify-center px-4 py-1.5 text-sm font-medium rounded-md cursor-pointer"
                      style={{
                        backgroundColor: "#0B3A5D",
                        color: "#ffffff",
                        border: "none",
                      }}
                    >
                      Save
                    </button>
                  </div>
                )}

                {activeContentTab === "tasks" && (
                  <div>
                    {/* Task Filters */}
                    <div className="flex items-center gap-2 sm:gap-3 mb-4 flex-wrap">
                      {(
                        ["all", "upcoming", "outcome", "completed"] as const
                      ).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setTaskFilter(filter)}
                          className={`px-5 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                            taskFilter === filter
                              ? "bg-blue-50 border-[#0B3A5D] text-[#0B3A5D]"
                              : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <div>
                            {filter.charAt(0).toUpperCase() + filter.slice(1)}
                          </div>
                          <div className="text-xs text-gray-400 mt-0.5">0</div>
                        </button>
                      ))}
                      <div className="flex-1" />
                      <button
                        onClick={() => setShowAddTask(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                        Add Task
                      </button>
                    </div>

                    {/* Tasks Table */}
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">
                                Task
                              </th>
                              <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">
                                Due Date
                              </th>
                              <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">
                                Owner
                              </th>
                              <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">
                                Outcome
                              </th>
                              <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td
                                colSpan={5}
                                className="px-4 py-10 text-center text-sm text-gray-400"
                              >
                                No tasks found
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals & Drawers */}
      <SmsModal
        open={showSms}
        onClose={() => setShowSms(false)}
        mobile={lead.phone}
      />
      <AssignToModal
        open={showAssign}
        onClose={() => setShowAssign(false)}
        currentAssignee={lead.assignedTo}
      />
      <AddTaskDrawer open={showAddTask} onClose={() => setShowAddTask(false)} />
      <EditLeadDrawer
        open={showEditLead}
        onClose={() => setShowEditLead(false)}
        lead={lead}
      />
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value?: string;
}) {
  const iconMap: Record<string, React.ReactNode> = {
    cap: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
      </svg>
    ),
    star: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    ),
    pencil: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
    book: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    calendar: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    graduation: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
      </svg>
    ),
    globe: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    dollar: (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-2 mb-1.5">
        {iconMap[icon]}
        <span className="text-xs text-gray-500 font-medium">{label}</span>
      </div>
      <p className="text-sm text-gray-900 font-medium">{value || "N/A"}</p>
    </div>
  );
}
