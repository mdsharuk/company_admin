"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Tabs, Form, Input, Button, Modal, Alert, message } from "antd";
import { LogoutOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { authApi } from "@/lib/api/auth.api";
import { clearAuth } from "@/store/auth.slice";
import { clearNav } from "@/store/nav.slice";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { portalStudent } from "@/data/student-portal.data";
import { navyButtonStyle } from "./portal-constants";

interface ProfileSettingsPageProps {
  activeSection?: string;
}

export default function ProfileSettingsPage({
  activeSection,
}: ProfileSettingsPageProps) {
  const router = useRouter();
  const dispatch = useDispatch();

  const tabs = [
    {
      key: "change-password",
      label: "Change Password",
      children: <ChangePassword />,
    },
    {
      key: "logout",
      label: "Logout",
      children: (
        <LogoutCard
          onLogout={() => {
            void authApi.logout();
            dispatch(clearAuth());
            dispatch(clearNav());
            document.title = "Study Abroad";
            message.success("Logged out successfully.");
            router.replace("/login");
          }}
        />
      ),
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "change-password";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Profile Settings" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Profile Settings"
            description={`Logged in as ${portalStudent.name}`}
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) =>
              router.replace(`/portal/profile-settings/${key}`)
            }
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function ChangePassword() {
  const [form] = Form.useForm();

  return (
    <div className="max-w-lg">
      <Form
        form={form}
        layout="vertical"
        onFinish={({ currentPassword }) => {
          if (!currentPassword) return;
          message.success("Password updated successfully.");
          form.resetFields();
        }}
      >
        <Form.Item
          name="currentPassword"
          label="Current Password"
          rules={[
            { required: true, message: "Please enter your current password" },
          ]}
        >
          <Input.Password placeholder="Current password" />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="New Password"
          rules={[{ required: true, min: 6, message: "At least 6 characters" }]}
        >
          <Input.Password placeholder="New password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Confirm New Password"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Please confirm your new password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match"));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Re-enter new password" />
        </Form.Item>
        <Button type="primary" htmlType="submit" style={navyButtonStyle}>
          Update Password
        </Button>
      </Form>
    </div>
  );
}

function LogoutCard({ onLogout }: { onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-xl">
      <Alert
        type="info"
        showIcon
        message="Logout"
        description="Logging out will end your current student portal session. You will be redirected to the login page and will need to sign in again to access your dashboard."
      />
      <div className="mt-4">
        <Button
          type="primary"
          danger
          icon={<LogoutOutlined />}
          onClick={() => setOpen(true)}
        >
          Logout
        </Button>
      </div>
      <Modal
        title="Confirm Logout"
        open={open}
        onOk={() => {
          setOpen(false);
          onLogout();
        }}
        onCancel={() => setOpen(false)}
        okText="Logout"
        cancelText="Stay"
        okButtonProps={{
          style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" },
        }}
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to log out of the Student Portal?
        </p>
      </Modal>
    </div>
  );
}
