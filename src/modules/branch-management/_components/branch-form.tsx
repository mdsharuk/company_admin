"use client";

import React from "react";
import { Input, Select, DatePicker, Button, Card } from "antd";
import { managerOptions } from "@/data/branch.data";
import {
  Building2,
  MapPin,
  Phone,
  User,
  Calendar,
} from "lucide-react";

type BranchFormData = {
  name: string;
  address: string;
  city: string;
  country: string;
  contactNumber: string;
  managerId: string;
  openingDate: string;
};

type BranchFormProps = {
  initialData?: Partial<BranchFormData>;
  onSubmit: (data: BranchFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
};

export function BranchForm({ initialData, onSubmit, onCancel, isLoading = false }: BranchFormProps) {
  const [formData, setFormData] = React.useState<BranchFormData>({
    name: initialData?.name || "",
    address: initialData?.address || "",
    city: initialData?.city || "",
    country: initialData?.country || "",
    contactNumber: initialData?.contactNumber || "",
    managerId: initialData?.managerId || "",
    openingDate: initialData?.openingDate || "",
  });

  const handleChange = (field: keyof BranchFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const inputStyle = "w-full";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="space-y-6">
      {/* Branch Details */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-blue-600" />
            <span>Branch Details</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelClass}>
              Branch Name <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter branch name"
              prefix={<Building2 size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>
              Address <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Enter full address"
              prefix={<MapPin size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelClass}>
              City <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="Enter city"
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelClass}>
              Country <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.country}
              onChange={(e) => handleChange("country", e.target.value)}
              placeholder="Enter country"
              className={inputStyle}
            />
          </div>
        </div>
      </Card>

      {/* Contact & Management */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-blue-600" />
            <span>Contact & Management</span>
          </div>
        }
        className="!border-gray-200 !rounded-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>
              Contact Number <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.contactNumber}
              onChange={(e) => handleChange("contactNumber", e.target.value)}
              placeholder="e.g. +971-4-123-4567"
              prefix={<Phone size={14} className="text-gray-400" />}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelClass}>
              Branch Manager <span className="text-red-500">*</span>
            </label>
            <Select
              value={formData.managerId || undefined}
              onChange={(value) => handleChange("managerId", value)}
              placeholder="Select a manager"
              className={inputStyle}
              showSearch
              optionFilterProp="label"
              prefix={<User size={14} className="text-gray-400" />}
              options={managerOptions}
            />
          </div>

          <div>
            <label className={labelClass}>
              Opening Date <span className="text-red-500">*</span>
            </label>
            <DatePicker
              className={inputStyle}
              placeholder="Select opening date"
              format="YYYY-MM-DD"
              onChange={(_date, dateString) => handleChange("openingDate", dateString as string)}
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
          Add Branch
        </Button>
      </div>
    </div>
  );
}
