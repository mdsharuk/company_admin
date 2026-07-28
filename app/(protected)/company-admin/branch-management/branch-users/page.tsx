"use client";

import React, { useState, useMemo } from "react";
import { BranchUsersTable } from "@/modules/branch-management/_components";
import { mockBranchUsers, mockBranches } from "@/data/branch.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Select, Modal, message } from "antd";
import { UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import type { BranchUser } from "@/types/branch.types";

export default function BranchManagementBranchUsersPage() {
  const searchParams = useSearchParams();
  const branchIdParam = searchParams.get("branch");

  const [users] = useState<BranchUser[]>(mockBranchUsers);
  const [selectedBranch, setSelectedBranch] = useState<string>(branchIdParam || "all");
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignForm, setAssignForm] = useState({
    userId: "",
    branchId: branchIdParam || "",
    role: "",
  });

  const selectedBranchInfo = mockBranches.find((b) => b.id === selectedBranch);

  const filteredUsers = useMemo(() => {
    if (selectedBranch === "all") return users;
    return users.filter((u) => u.branchId === selectedBranch);
  }, [users, selectedBranch]);

  const handleAssignUser = () => {
    setShowAssignModal(true);
  };

  const handleAssignSubmit = () => {
    message.success("User assigned successfully!");
    setShowAssignModal(false);
    setAssignForm({ userId: "", branchId: "", role: "" });
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Users</h1>
        <p className="text-sm text-gray-500 mt-1">
          {selectedBranchInfo
            ? `Managing users for ${selectedBranchInfo.name}`
            : "Managing users across all branches"}
        </p>
      </div>

      {/* Branch Selector */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
        <span className="text-sm font-medium text-gray-700">Filter by Branch:</span>
        <Select
          value={selectedBranch}
          onChange={setSelectedBranch}
          className="!min-w-[250px]"
          placeholder="Select a branch"
          options={[
            { label: "All Branches", value: "all" },
            ...mockBranches.map((b) => ({ label: b.name, value: b.id })),
          ]}
        />
      </div>

      {/* Users Table */}
      <BranchUsersTable data={filteredUsers} onAssignUser={handleAssignUser} />

      {/* Assign User Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <UserPlus size={18} className="text-blue-600" />
            <span>Assign User to Branch</span>
          </div>
        }
        open={showAssignModal}
        onOk={handleAssignSubmit}
        onCancel={() => setShowAssignModal(false)}
        okText="Assign User"
        okButtonProps={{
          disabled: !assignForm.userId || !assignForm.branchId || !assignForm.role,
          className: "!bg-[#0B3A5D] hover:!bg-[#0a3352]",
        }}
        width={500}
      >
        <div className="space-y-4 py-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Select User <span className="text-red-500">*</span>
            </label>
            <Select
              value={assignForm.userId || undefined}
              onChange={(value) => setAssignForm((prev) => ({ ...prev, userId: value }))}
              placeholder="Choose a user"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={[
                { label: "Ahmed Al-Rashid", value: "USR-001" },
                { label: "Fatima Hassan", value: "USR-002" },
                { label: "Omar Khan", value: "USR-003" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Select Branch <span className="text-red-500">*</span>
            </label>
            <Select
              value={assignForm.branchId || undefined}
              onChange={(value) => setAssignForm((prev) => ({ ...prev, branchId: value }))}
              placeholder="Choose a branch"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={mockBranches.map((b) => ({
                label: b.name,
                value: b.id,
              }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Assign Role <span className="text-red-500">*</span>
            </label>
            <Select
              value={assignForm.role || undefined}
              onChange={(value) => setAssignForm((prev) => ({ ...prev, role: value }))}
              placeholder="Choose a role"
              className="w-full"
              options={[
                { label: "Senior Counsellor", value: "Senior Counsellor" },
                { label: "Counsellor", value: "Counsellor" },
                { label: "Junior Counsellor", value: "Junior Counsellor" },
                { label: "Marketing Executive", value: "Marketing Executive" },
              ]}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
