"use client";

import { useState } from "react";
import { Form, Input, Button, Switch, Space, Upload, message } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  LockOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { User, Shield, Mail, Key } from "lucide-react";
import dayjs from "dayjs";

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  designation: string;
  role: string;
  branch: string;
  branchId: string;
  joinedDate: string;
}

const initialProfile: ProfileData = {
  name: "Rajesh Kumar Singh",
  email: "rajesh.singh@company.com",
  phone: "+91 98765 43210",
  designation: "Branch Administrator",
  role: "Branch Admin",
  branch: "Delhi North Branch",
  branchId: "BR-001",
  joinedDate: "2024-03-15",
};

export default function MyProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = () => {
    form.validateFields().then((values) => {
      setProfile((prev) => ({
        ...prev,
        name: values.name,
        email: values.email,
        phone: values.phone,
        designation: values.designation,
      }));
      setEditing(false);
      message.success("Profile updated successfully");
    });
  };

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">My Profile</h1>
          <p className="text-sm text-gray-500 mt-1">View and edit your profile information</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Role"
          value={profile.role}
          icon={Shield}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Branch"
          value="Delhi North"
          icon={User}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Email Verified"
          value="Yes"
          icon={Mail}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Member Since"
          value={dayjs(profile.joinedDate).format("MMM YYYY")}
          icon={Key}
          color="bg-yellow-50 text-yellow-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <h3 className="text-sm font-medium text-gray-900 mb-4">Profile Overview</h3>
          <div
            style={{
              display: "flex",
              gap: 32,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                minWidth: 180,
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #1677ff 0%, #4096ff 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  fontWeight: 600,
                  color: "#fff",
                }}
              >
                {initials}
              </div>
              <Upload beforeUpload={() => false} showUploadList={false}>
                <Button size="small">
                  Change Avatar
                </Button>
              </Upload>
              <h3 style={{ margin: 0, fontSize: 18 }}>{profile.name}</h3>
              <p style={{ margin: 0, color: "#8c8c8c" }}>
                {profile.designation}
              </p>
            </div>

            <div style={{ flex: 1, minWidth: 300 }}>
              <div style={{ display: "grid", gap: 16 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>Name:</span>
                  <span>{profile.name}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>Email:</span>
                  <span>{profile.email}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>Phone:</span>
                  <span>{profile.phone}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>Role:</span>
                  <span>{profile.role}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>
                    Branch:
                  </span>
                  <span>{profile.branch}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontWeight: 500, minWidth: 120 }}>Joined:</span>
                  <span>
                    {dayjs(profile.joinedDate).format("MMMM D, YYYY")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-900">Edit Profile</h3>
            {!editing ? (
              <Button
                type="primary"
                style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}
                onClick={() => {
                  setEditing(true);
                  form.setFieldsValue(profile);
                }}
              >
                Edit Profile
              </Button>
            ) : (
              <Space>
                <Button
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="primary"
                  style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}
                  onClick={handleSave}
                >
                  Save Changes
                </Button>
              </Space>
            )}
          </div>
          <Form
            form={form}
            layout="vertical"
            initialValues={profile}
            disabled={!editing}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0 24px",
              }}
            >
              <Form.Item
                label="Full Name"
                name="name"
                rules={[{ required: true, message: "Please enter your name" }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Full name" />
              </Form.Item>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Please enter a valid email" },
                ]}
              >
                <Input prefix={<MailOutlined />} placeholder="Email address" />
              </Form.Item>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[
                  { required: true, message: "Please enter your phone" },
                ]}
              >
                <Input prefix={<PhoneOutlined />} placeholder="Phone number" />
              </Form.Item>
              <Form.Item label="Designation" name="designation">
                <Input prefix={<LockOutlined />} placeholder="Designation" />
              </Form.Item>
            </div>
          </Form>
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <h3 className="text-sm font-medium text-gray-900 mb-4">Notification Preferences</h3>
          <div style={{ display: "grid", gap: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <div>
                <div style={{ fontWeight: 500 }}>Email Notifications</div>
                <div style={{ color: "#8c8c8c", fontSize: 13 }}>
                  Receive notifications via email
                </div>
              </div>
              <Switch
                checked={emailNotifications}
                onChange={setEmailNotifications}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <div>
                <div style={{ fontWeight: 500 }}>SMS Notifications</div>
                <div style={{ color: "#8c8c8c", fontSize: 13 }}>
                  Receive notifications via SMS
                </div>
              </div>
              <Switch
                checked={smsNotifications}
                onChange={setSmsNotifications}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
              }}
            >
              <div>
                <div style={{ fontWeight: 500 }}>Push Notifications</div>
                <div style={{ color: "#8c8c8c", fontSize: 13 }}>
                  Receive push notifications in browser
                </div>
              </div>
              <Switch
                checked={pushNotifications}
                onChange={setPushNotifications}
              />
            </div>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
