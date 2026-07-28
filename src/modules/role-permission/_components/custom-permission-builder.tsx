"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import { Input, Checkbox, message } from "antd";
import { modules, actions } from "@/data/role-permission.data";
import { Save, Plus, Trash2 } from "lucide-react";

type CustomPermissionBuilderProps = {
  roleId?: string;
  roleName?: string;
  onSave?: (roleName: string, permissions: Record<string, Record<string, boolean>>) => void;
};

export function CustomPermissionBuilder({ roleId, roleName: initialName, onSave }: CustomPermissionBuilderProps) {
  const [roleName, setRoleName] = useState(initialName || "");
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>(
    Object.fromEntries(
      modules.map((mod) => [mod, Object.fromEntries(actions.map((a) => [a, false]))])
    )
  );

  const handlePermissionChange = (module: string, action: string, checked: boolean) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: checked,
      },
    }));
  };

  const handleModuleToggle = (module: string, checked: boolean) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: Object.fromEntries(actions.map((a) => [a, checked])),
    }));
  };

  const handleSave = () => {
    if (!roleName.trim()) {
      message.warning("Please enter a role name");
      return;
    }
    onSave?.(roleName, permissions);
    message.success("Custom role saved successfully");
  };

  const getModulePermissionCount = (module: string) => {
    return actions.filter((a) => permissions[module]?.[a]).length;
  };

  return (
    <div className="space-y-4">
      {/* Role Name */}
      <Card>
        <CardPadding>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Role Name <span className="text-red-500">*</span>
              </label>
              <Input
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="Enter custom role name"
                className="!max-w-md"
              />
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Permission Matrix */}
      <Card>
        <CardPadding>
          <CardHeader title="Permission Matrix" description="Configure permissions for each module" />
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
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">All</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((module) => {
                  const count = getModulePermissionCount(module);
                  return (
                    <tr key={module} className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">{module}</span>
                          {count > 0 && count < actions.length && (
                            <span className="text-xs text-gray-400">{count}/{actions.length}</span>
                          )}
                        </div>
                      </td>
                      {actions.map((action) => (
                        <td key={action} className="text-center py-3 px-4">
                          <Checkbox
                            checked={permissions[module]?.[action] ?? false}
                            onChange={(e) => handlePermissionChange(module, action, e.target.checked)}
                          />
                        </td>
                      ))}
                      <td className="text-center py-3 px-4">
                        <Checkbox
                          checked={count === actions.length}
                          indeterminate={count > 0 && count < actions.length}
                          onChange={(e) => handleModuleToggle(module, e.target.checked)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardPadding>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => {
            setRoleName("");
            setPermissions(
              Object.fromEntries(
                modules.map((mod) => [mod, Object.fromEntries(actions.map((a) => [a, false]))])
              )
            );
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Trash2 size={14} />
          Reset
        </button>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors"
          style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
        >
          <Save size={14} />
          Save Role
        </button>
      </div>
    </div>
  );
}
