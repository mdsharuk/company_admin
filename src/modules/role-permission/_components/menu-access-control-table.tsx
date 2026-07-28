"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import { Select, Switch, message } from "antd";
import { sidebarMenuItems } from "@/data/role-permission.data";
import type { MenuItem } from "@/types/role-permission.types";
import {
  LayoutDashboard, Building2, GitBranch, Users, Shield, Phone,
  MessageSquare, GraduationCap, Package, ClipboardList, FileText,
  Globe, FolderOpen, DollarSign, BarChart3, Settings, Menu,
  List, Plus, UserPlus, Activity, UserX, Grid, Info,
  Building, BarChart, Palette, MessageCircle
} from "lucide-react";

type MenuAccessControlTableProps = {
  roles: { id: string; name: string }[];
  menuAccess: Record<string, Record<string, boolean>>;
};

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard, Building2, GitBranch, Users, Shield, Phone,
  MessageSquare, GraduationCap, Package, ClipboardList, FileText,
  Globe, FolderOpen, DollarSign, BarChart3, Settings, Menu,
  List, Plus, UserPlus, Activity, UserX, Grid, Info,
  Building, BarChart, Palette, MessageCircle,
};

export function MenuAccessControlTable({ roles, menuAccess }: MenuAccessControlTableProps) {
  const [selectedRole, setSelectedRole] = useState<string>(roles[0]?.id || "");
  const [access, setAccess] = useState<Record<string, Record<string, boolean>>>(menuAccess);

  const currentAccess = access[selectedRole] || {};

  const handleMenuToggle = (menuId: string, checked: boolean) => {
    setAccess((prev) => ({
      ...prev,
      [selectedRole]: {
        ...prev[selectedRole],
        [menuId]: checked,
      },
    }));
  };

  const handleChildToggle = (parentId: string, childId: string, checked: boolean) => {
    setAccess((prev) => ({
      ...prev,
      [selectedRole]: {
        ...prev[selectedRole],
        [childId]: checked,
      },
    }));
  };

  const handleParentToggle = (parent: MenuItem, checked: boolean) => {
    setAccess((prev) => {
      const newAccess = { ...prev };
      if (!newAccess[selectedRole]) newAccess[selectedRole] = {};
      newAccess[selectedRole][parent.id] = checked;
      if (parent.children) {
        parent.children.forEach((child) => {
          newAccess[selectedRole][child.id] = checked;
        });
      }
      return newAccess;
    });
  };

  const handleSave = () => {
    // TODO: API call to save menu access
    message.success("Menu access control saved successfully");
  };

  const getEnabledCount = () => {
    return sidebarMenuItems.filter((m) => currentAccess[m.id]).length;
  };

  return (
    <div className="space-y-4">
      {/* Role Selector */}
      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Configure Menu Access for:</span>
          <Select
            value={selectedRole}
            onChange={setSelectedRole}
            className="!min-w-[200px]"
            placeholder="Select a role"
            options={roles.map((r) => ({ label: r.name, value: r.id }))}
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="font-medium text-gray-700">{getEnabledCount()}</span>
          <span>of {sidebarMenuItems.length} menus enabled</span>
        </div>
      </div>

      {/* Menu Access Checklist */}
      <Card>
        <CardPadding>
          <CardHeader title="Sidebar Menu Access" description="Toggle which menus are visible to this role" />
          <div className="space-y-2">
            {sidebarMenuItems.map((menu) => {
              const Icon = iconMap[menu.icon] || LayoutDashboard;
              const isEnabled = currentAccess[menu.id] ?? false;
              const hasChildren = menu.children && menu.children.length > 0;

              return (
                <div key={menu.id} className="border border-gray-100 rounded-lg">
                  {/* Parent Menu */}
                  <div className="flex items-center justify-between py-3 px-4 hover:bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-gray-400" />
                      <span className="font-medium text-gray-900">{menu.label}</span>
                    </div>
                    <Switch
                      checked={isEnabled}
                      onChange={(checked) => handleParentToggle(menu, checked)}
                    />
                  </div>

                  {/* Children */}
                  {hasChildren && isEnabled && (
                    <div className="border-t border-gray-100 bg-gray-50/30">
                      {menu.children!.map((child) => {
                        const ChildIcon = iconMap[child.icon] || LayoutDashboard;
                        const childEnabled = currentAccess[child.id] ?? false;
                        return (
                          <div key={child.id} className="flex items-center justify-between py-2.5 px-4 pl-12">
                            <div className="flex items-center gap-3">
                              <ChildIcon size={14} className="text-gray-400" />
                              <span className="text-sm text-gray-700">{child.label}</span>
                            </div>
                            <Switch
                              checked={childEnabled}
                              onChange={(checked) => handleChildToggle(menu.id, child.id, checked)}
                              size="small"
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardPadding>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors"
          style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
