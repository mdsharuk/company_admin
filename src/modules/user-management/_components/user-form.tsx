"use client";

import React from "react";
import { Input, Select, Card, Upload, Button } from "antd";
import { roleOptions, branchOptions } from "@/data/user-management.data";
import {
  User,
  Mail,
  Phone,
  Lock,
  Building2,
  Upload as UploadIcon,
} from "lucide-react";

type UserFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  roleId: string;
  branchId: string;
};

type UserFormProps = {
  initialData?: Partial<UserFormData>;
  onSubmit: (data: UserFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
};

export function UserForm({ initialData, onSubmit, onCancel, isLoading = false }: UserFormProps) {
  const [formData, setFormData] = React.useState<UserFormData>({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    password: initialData?.password || "",
    roleId: initialData?.roleId || "",
    branchId: initialData?.branchId || "",
  });

  const handleChange = (field: keyof UserFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const inputStyle = "w-full";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="space-y-6">
      {/* Profile Photo */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <UploadIcon size={18} className="text-blue-600" />
            <span>Profile Photo</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
            <User size={32} className="text-gray-400" />
          </div>
          <div>
            <Upload showUploadList={false}>
              <Button icon={<UploadIcon size={14} />}>Upload Photo</Button>
            </Upload>
            <p className="text-xs text-gray-500 mt-2">JPG, PNG or GIF. Max size 2MB.</p>
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <User size={18} className="text-blue-600" />
            <span>Personal Information</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelClass}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter full name"
              prefix={<User size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelClass}>
              Email Address <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter email address"
              prefix={<Mail size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelClass}>
              Phone Number <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="e.g. +971-50-123-4567"
              prefix={<Phone size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-blue-600" />
            <span>Security</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelClass}>
              Password <span className="text-red-500">*</span>
            </label>
            <Input.Password
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="Enter password or send invite"
              prefix={<Lock size={14} className="text-gray-400" />}
              className={inputStyle}
            />
            <p className="text-xs text-gray-500 mt-1.5">Min 8 characters with uppercase, lowercase, and number</p>
          </div>
        </div>
      </Card>

      {/* Role & Branch Assignment */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-blue-600" />
            <span>Role & Branch Assignment</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>
              Role <span className="text-red-500">*</span>
            </label>
            <Select
              value={formData.roleId || undefined}
              onChange={(value) => handleChange("roleId", value)}
              placeholder="Select a role"
              className={inputStyle}
              showSearch
              optionFilterProp="label"
              options={roleOptions}
            />
          </div>

          <div>
            <label className={labelClass}>
              Branch <span className="text-red-500">*</span>
            </label>
            <Select
              value={formData.branchId || undefined}
              onChange={(value) => handleChange("branchId", value)}
              placeholder="Select a branch"
              className={inputStyle}
              showSearch
              optionFilterProp="label"
              options={branchOptions}
            />
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        {onCancel && (
          <Button onClick={onCancel} size="large">
            Cancel
          </Button>
        )}
        <Button
          type="primary"
          onClick={handleSubmit}
          loading={isLoading}
          size="large"
          className="!bg-[#0B3A5D] hover:!bg-[#0a3352]"
        >
          Create User
        </Button>
      </div>
    </div>
  );
}
