"use client";

import React, { useState } from "react";
import { UserForm } from "@/modules/user-management/_components";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Result, Button } from "antd";
import { useRouter } from "next/navigation";

export default function UserManagementAddNewUserPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (data: Record<string, string>) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setShowSuccess(true);

    setTimeout(() => {
      router.push("/company-admin/user-management/all-users");
    }, 2000);
  };

  const handleCancel = () => {
    router.back();
  };

  if (showSuccess) {
    return (
      <div className="space-y-4">
        <Breadcrumb />
        <Result
          status="success"
          title="User Created Successfully!"
          subTitle="The new user has been added to the system. Redirecting to user list..."
          extra={[
            <Button
              type="primary"
              key="view"
              onClick={() => router.push("/company-admin/user-management/all-users")}
              className="!bg-[#0B3A5D] hover:!bg-[#0a3352]"
            >
              View All Users
            </Button>,
            <Button
              key="add"
              onClick={() => {
                setShowSuccess(false);
              }}
            >
              Add Another User
            </Button>,
          ]}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add New User</h1>
        <p className="text-sm text-gray-500 mt-1">Create a new user account</p>
      </div>
      <UserForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </div>
  );
}
