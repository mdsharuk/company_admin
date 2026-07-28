"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import { Checkbox, Select, message } from "antd";
import { modules, actions } from "@/data/role-permission.data";
import type { RolePermission, PermissionAction } from "@/types/role-permission.types";

type PermissionMatrixTableProps = {
  data: RolePermission[];
};

export function PermissionMatrixTable({ data }: PermissionMatrixTableProps) {
  const [selectedRole, setSelectedRole] = useState<string>(data[0]?.roleId || "");

  const rolePermissions = data.find((rp) => rp.roleId === selectedRole);

  const handlePermissionChange = (module: string, action: PermissionAction, checked: boolean) => {
    // TODO: API call to update permission
    message.success(`Permission updated for ${module} - ${action}`);
  };

  return (
    <div className="space-y-4">
      {/* Role Selector */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
        <span className="text-sm font-medium text-gray-700">View Permissions for:</span>
        <Select
          value={selectedRole}
          onChange={setSelectedRole}
          className="!min-w-[200px]"
          placeholder="Select a role"
          options={data.map((rp) => ({ label: rp.roleName, value: rp.roleId }))}
        />
      </div>

      {/* Permission Matrix */}
      <Card>
        <CardPadding>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Module</th>
                  {actions.map((action) => (
                    <th key={action} className="text-center py-3 px-4 font-semibold text-gray-700">
                      {action}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modules.map((module) => {
                  const permission = rolePermissions?.permissions.find((p) => p.module === module);
                  return (
                    <tr key={module} className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="py-3 px-4 font-medium text-gray-900">{module}</td>
                      {actions.map((action) => {
                        const actionKey = action.toLowerCase() as PermissionAction;
                        const checked = permission?.[actionKey] ?? false;
                        return (
                          <td key={action} className="text-center py-3 px-4">
                            <Checkbox
                              checked={checked}
                              onChange={(e) => handlePermissionChange(module, actionKey, e.target.checked)}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardPadding>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={() => message.success("Permissions saved successfully")}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors"
          style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
