"use client";

import React from "react";
import { CustomPermissionBuilder } from "@/modules/role-permission/_components";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function RolePermissionCustomPermissionPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Custom Permission</h1>
        <p className="text-sm text-gray-500 mt-1">Build a custom role with specific permissions</p>
      </div>
      <CustomPermissionBuilder />
    </div>
  );
}
