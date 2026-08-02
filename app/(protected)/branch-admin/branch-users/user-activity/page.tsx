"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { LogIn, Activity, TrendingUp } from "lucide-react";

const tabs = [
  { id: "login", label: "Login Activity", icon: LogIn },
  { id: "activity", label: "Activity Log", icon: Activity },
  { id: "productivity", label: "Staff Productivity", icon: TrendingUp },
];

const loginActivity = [
  { id: 1, userName: "Hassan Ibrahim", role: "Counsellor", lastLogin: "2024-06-02 09:15 AM", loginCount: 142, ipAddress: "192.168.1.45", deviceInfo: "Chrome / Windows" },
  { id: 2, userName: "Aisha Malik", role: "Counsellor", lastLogin: "2024-06-02 08:30 AM", loginCount: 128, ipAddress: "192.168.1.46", deviceInfo: "Chrome / macOS" },
  { id: 3, userName: "Mariam Saeed", role: "Senior Counsellor", lastLogin: "2024-06-02 08:00 AM", loginCount: 156, ipAddress: "192.168.1.47", deviceInfo: "Safari / macOS" },
  { id: 4, userName: "Youssef Al-Mansoori", role: "Junior Counsellor", lastLogin: "2024-06-01 05:45 PM", loginCount: 89, ipAddress: "192.168.1.48", deviceInfo: "Chrome / Windows" },
  { id: 5, userName: "Layla Ahmed", role: "Marketing Executive", lastLogin: "2024-06-01 04:30 PM", loginCount: 95, ipAddress: "192.168.1.49", deviceInfo: "Firefox / Windows" },
  { id: 6, userName: "Bilal Ahmed", role: "Branch Admin", lastLogin: "2024-06-02 07:45 AM", loginCount: 178, ipAddress: "192.168.1.44", deviceInfo: "Chrome / macOS" },
];

const activityLog = [
  { id: 1, user: "Hassan Ibrahim", module: "Lead Management", action: "Create", recordID: "LD-201", dateTime: "2024-06-02 10:30 AM", ipAddress: "192.168.1.45" },
  { id: 2, user: "Aisha Malik", module: "Student Management", action: "Update", recordID: "STU-102", dateTime: "2024-06-02 09:45 AM", ipAddress: "192.168.1.46" },
  { id: 3, user: "Mariam Saeed", module: "Application", action: "Status Change", recordID: "APP-089", dateTime: "2024-06-02 09:15 AM", ipAddress: "192.168.1.47" },
  { id: 4, user: "Hassan Ibrahim", module: "Visa Processing", action: "Update", recordID: "VSA-042", dateTime: "2024-06-02 08:30 AM", ipAddress: "192.168.1.45" },
  { id: 5, user: "Aisha Malik", module: "Payment", action: "Create", recordID: "TXN-501", dateTime: "2024-06-02 08:00 AM", ipAddress: "192.168.1.46" },
  { id: 6, user: "Youssef Al-Mansoori", module: "Lead Management", action: "Update", recordID: "LD-198", dateTime: "2024-06-01 04:30 PM", ipAddress: "192.168.1.48" },
  { id: 7, user: "Mariam Saeed", module: "Student Management", action: "Create", recordID: "STU-108", dateTime: "2024-06-01 03:15 PM", ipAddress: "192.168.1.47" },
  { id: 8, user: "Layla Ahmed", module: "Lead Management", action: "Delete", recordID: "LD-185", dateTime: "2024-06-01 02:00 PM", ipAddress: "192.168.1.49" },
];

const staffProductivity = [
  { id: 1, user: "Hassan Ibrahim", leadsUpdated: 42, callsLogged: 38, tasksCompleted: 15, notesAdded: 28, documentsVerified: 12 },
  { id: 2, user: "Aisha Malik", leadsUpdated: 36, callsLogged: 32, tasksCompleted: 12, notesAdded: 24, documentsVerified: 8 },
  { id: 3, user: "Mariam Saeed", leadsUpdated: 38, callsLogged: 35, tasksCompleted: 18, notesAdded: 30, documentsVerified: 15 },
  { id: 4, user: "Youssef Al-Mansoori", leadsUpdated: 24, callsLogged: 20, tasksCompleted: 8, notesAdded: 16, documentsVerified: 5 },
  { id: 5, user: "Layla Ahmed", leadsUpdated: 18, callsLogged: 15, tasksCompleted: 10, notesAdded: 12, documentsVerified: 3 },
];

const moduleColorMap: Record<string, string> = {
  "Lead Management": "bg-blue-100 text-blue-700",
  "Student Management": "bg-green-100 text-green-700",
  "Application": "bg-purple-100 text-purple-700",
  "Visa Processing": "bg-cyan-100 text-cyan-700",
  "Payment": "bg-amber-100 text-amber-700",
};

const actionColorMap: Record<string, string> = {
  "Create": "bg-green-100 text-green-700",
  "Update": "bg-blue-100 text-blue-700",
  "Delete": "bg-red-100 text-red-700",
  "Status Change": "bg-purple-100 text-purple-700",
};

export default function UserActivityPage() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">User Activity</h1>
        <p className="text-sm text-gray-500 mt-1">Track user activity, login history, and staff productivity for this branch.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Login Activity Tab */}
      {activeTab === "login" && (
        <Card>
          <CardPadding>
            <CardHeader title="Login Activity" description="User login history for this branch" />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User Name</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Role</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Last Login</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Login Count</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">IP Address</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Device Info</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loginActivity.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.userName}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">{item.role}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{item.lastLogin}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{item.loginCount}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 font-mono hidden lg:table-cell">{item.ipAddress}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden lg:table-cell">{item.deviceInfo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardPadding>
        </Card>
      )}

      {/* Activity Log Tab */}
      {activeTab === "activity" && (
        <Card>
          <CardPadding>
            <CardHeader title="Activity Log" description="Detailed activity tracking across modules" />
            <div className="flex flex-wrap gap-3 mb-4">
              <select className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Users</option>
                <option value="Hassan Ibrahim">Hassan Ibrahim</option>
                <option value="Aisha Malik">Aisha Malik</option>
                <option value="Mariam Saeed">Mariam Saeed</option>
              </select>
              <select className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Modules</option>
                <option value="Lead Management">Lead Management</option>
                <option value="Student Management">Student Management</option>
                <option value="Application">Application</option>
                <option value="Visa Processing">Visa Processing</option>
                <option value="Payment">Payment</option>
              </select>
              <input type="date" className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Module</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Action</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Record ID</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Date & Time</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {activityLog.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.user}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${moduleColorMap[item.module] || "bg-gray-100 text-gray-600"}`}>
                          {item.module}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${actionColorMap[item.action] || "bg-gray-100 text-gray-600"}`}>
                          {item.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 font-mono hidden md:table-cell">{item.recordID}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{item.dateTime}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 font-mono hidden lg:table-cell">{item.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardPadding>
        </Card>
      )}

      {/* Staff Productivity Tab */}
      {activeTab === "productivity" && (
        <Card>
          <CardPadding>
            <CardHeader title="Staff Productivity" description="Compare staff output across the branch team" />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User</th>
                    <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Leads Updated</th>
                    <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Calls Logged</th>
                    <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Tasks Completed</th>
                    <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Notes Added</th>
                    <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Documents Verified</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {staffProductivity.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.user}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 text-center font-semibold">{item.leadsUpdated}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 text-center hidden md:table-cell">{item.callsLogged}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 text-center hidden md:table-cell">{item.tasksCompleted}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 text-center hidden lg:table-cell">{item.notesAdded}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 text-center hidden lg:table-cell">{item.documentsVerified}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardPadding>
        </Card>
      )}
    </div>
  );
}
