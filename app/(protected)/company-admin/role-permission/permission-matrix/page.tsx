"use client";

import React from "react";
import { PermissionMatrixTable } from "@/modules/role-permission/_components";
import { mockRolePermissions } from "@/data/role-permission.data";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function RolePermissionMatrixPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Permission Matrix</h1>
        <p className="text-sm text-gray-500 mt-1">View and edit permissions for each role</p>
      </div>
      <PermissionMatrixTable data={mockRolePermissions} />
    </div>
  );
}
