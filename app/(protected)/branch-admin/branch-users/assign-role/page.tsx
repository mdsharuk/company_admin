"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockUsers } from "@/data/user-management.data";
import type { User } from "@/types/user-management.types";
import { Shield, Save, Check } from "lucide-react";

// Roles that Branch Admin is permitted to assign
const assignableRoles = [
  "Counsellor",
  "Senior Counsellor",
  "Junior Counsellor",
  "Call Center Agent",
  "Marketing Executive",
  "Document Verification Officer",
  "Support Staff",
  "Viewer",
];

const roleColorMap: Record<string, string> = {
  "Branch Manager": "bg-purple-50 text-purple-600",
  "Branch Admin": "bg-blue-50 text-blue-600",
  "Senior Counsellor": "bg-blue-50 text-blue-600",
  "Counsellor": "bg-green-50 text-green-600",
  "Junior Counsellor": "bg-gray-100 text-gray-600",
  "Marketing Executive": "bg-orange-50 text-orange-600",
  "Call Center Agent": "bg-cyan-50 text-cyan-600",
  "Viewer": "bg-slate-50 text-slate-600",
};

// Filter to branch-scoped users (BR-001 for Dubai branch), exclude Branch Manager and Admin roles
const branchUsers = mockUsers.filter((u) => u.branchId === "BR-001" && !["Branch Manager", "Branch Admin", "Admin"].includes(u.role));

export default function AssignRolePage() {
  const [users, setUsers] = useState(branchUsers);
  const [saved, setSaved] = useState(false);

  const handleRoleChange = (userId: string, newRole: string) => {
    setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, role: newRole } : u));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const roleChanged = (user: User) => {
    const original = branchUsers.find((u) => u.id === user.id);
    return original && original.role !== user.role;
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Assign Role</h1>
          <p className="text-sm text-gray-500 mt-1">Change roles for branch users</p>
        </div>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors cursor-pointer"
          style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
        >
          {saved ? <Check size={14} /> : <Save size={14} />}
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      {/* Role Permission Notice */}
      <Card>
        <CardPadding>
          <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
            <Shield size={16} className="text-amber-600 shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">Limited Role Assignment</p>
              <p className="text-xs text-amber-600">You can only assign roles permitted for Branch Admin: Counsellor, Senior Counsellor, Junior Counsellor, Call Center Agent, Marketing Executive, Document Verification Officer, Support Staff, and Viewer. Company Admin or SaaS-level roles cannot be assigned.</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Role Assignment Table */}
      <Card>
        <CardPadding>
          <CardHeader title="Branch Users" description="Select a role from the dropdown to change user role" />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User Name</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Email</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Current Role</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Assign New Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((user) => (
                  <tr key={user.id} className="group hover:bg-gray-50/60 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-gray-900">{user.name}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-500">{user.email}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColorMap[user.role] || "bg-gray-100 text-gray-600"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        className={`w-full max-w-xs px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-colors ${
                          roleChanged(user) ? "border-blue-300 bg-blue-50" : "border-gray-200"
                        }`}
                      >
                        {assignableRoles.map((role) => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                      {roleChanged(user) && (
                        <p className="text-xs text-blue-600 mt-1">Modified</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
