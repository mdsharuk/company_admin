"use client";

import React from "react";
import { MenuAccessControlTable } from "@/modules/role-permission/_components";
import { mockRoles, mockMenuAccess } from "@/data/role-permission.data";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function RolePermissionMenuAccessControlPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Menu Access Control</h1>
        <p className="text-sm text-gray-500 mt-1">Control which sidebar menus are visible to each role</p>
      </div>
      <MenuAccessControlTable
        roles={mockRoles.map((r) => ({ id: r.id, name: r.name }))}
        menuAccess={Object.fromEntries(
          mockMenuAccess.map((ma) => [ma.roleId, ma.menuAccess])
        )}
      />
    </div>
  );
}
