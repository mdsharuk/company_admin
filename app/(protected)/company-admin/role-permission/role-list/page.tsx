"use client";

import React, { useState } from "react";
import { RoleListTable } from "@/modules/role-permission/_components";
import { mockRoles } from "@/data/role-permission.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { message } from "antd";
import type { Role } from "@/types/role-permission.types";

export default function RolePermissionRoleListPage() {
  const [roles] = useState<Role[]>(mockRoles);

  const handleAdd = () => {
    message.info("Add Custom Role modal would open here");
  };

  const handleEdit = (roleId: string) => {
    message.info(`Edit role ${roleId}`);
  };

  const handleDelete = (roleId: string) => {
    message.warning(`Delete role ${roleId}`);
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Role List</h1>
        <p className="text-sm text-gray-500 mt-1">Manage system roles and their permissions</p>
      </div>
      <RoleListTable data={roles} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
