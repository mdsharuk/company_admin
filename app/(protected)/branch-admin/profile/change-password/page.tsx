"use client";

import { useState } from "react";
import { Form, Input, Button, Space, message } from "antd";
import { LockOutlined, EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import { Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function ChangePasswordPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strengthColors = ["#ff4d4f", "#ff7a45", "#ffa940", "#73d13d", "#52c41a"];
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];

  const strength = getPasswordStrength(newPassword);

  const requirements = [
    { label: "At least 8 characters", met: newPassword.length >= 8 },
    { label: "One uppercase letter", met: /[A-Z]/.test(newPassword) },
    { label: "One lowercase letter", met: /[a-z]/.test(newPassword) },
    { label: "One number", met: /[0-9]/.test(newPassword) },
    {
      label: "One special character",
      met: /[^A-Za-z0-9]/.test(newPassword),
    },
  ];

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        message.success("Password changed successfully");
        form.resetFields();
        setNewPassword("");
        setConfirmPassword("");
      }, 1500);
    });
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Change Password</h1>
          <p className="text-sm text-gray-500 mt-1">Update your account password</p>
        </div>
      </div>

      <Card className="max-w-[600px]">
        <CardPadding>
          <h3 className="text-sm font-medium text-gray-900 mb-4">Change Password</h3>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
          >
            <Form.Item
              label="Current Password"
              name="currentPassword"
              rules={[
                { required: true, message: "Please enter your current password" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter current password"
                iconRender={(visible) =>
                  visible ? <EyeOutlined /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>

            <Form.Item
              label="New Password"
              name="newPassword"
              rules={[
                { required: true, message: "Please enter a new password" },
                { min: 8, message: "Password must be at least 8 characters" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter new password"
                iconRender={(visible) =>
                  visible ? <EyeOutlined /> : <EyeInvisibleOutlined />
                }
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </Form.Item>

            {newPassword && (
              <div style={{ marginTop: -12, marginBottom: 24 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 2,
                        background: i < strength ? strengthColors[strength - 1] : "#f0f0f0",
                        transition: "background 0.3s",
                      }}
                    />
                  ))}
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: strengthColors[strength - 1] || "#8c8c8c",
                    fontWeight: 500,
                  }}
                >
                  {strength > 0 ? strengthLabels[strength - 1] : "Enter a password"}
                </span>
              </div>
            )}

            <Form.Item
              label="Confirm New Password"
              name="confirmPassword"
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
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Confirm new password"
                iconRender={(visible) =>
                  visible ? <EyeOutlined /> : <EyeInvisibleOutlined />
                }
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </Form.Item>

            <div
              style={{
                padding: 16,
                background: "#fafafa",
                borderRadius: 8,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  fontWeight: 500,
                  marginBottom: 12,
                  fontSize: 14,
                }}
              >
                Password Requirements:
              </div>
              <Space direction="vertical" size={8}>
                {requirements.map((req, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 13,
                      color: req.met ? "#52c41a" : "#8c8c8c",
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        background: req.met ? "#f6ffed" : "#f5f5f5",
                        border: `1px solid ${req.met ? "#b7eb8f" : "#d9d9d9"}`,
                        color: req.met ? "#52c41a" : "#d9d9d9",
                      }}
                    >
                      {req.met ? "✓" : ""}
                    </span>
                    <span>{req.label}</span>
                  </div>
                ))}
              </Space>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}
              >
                Change Password
              </Button>
            </Form.Item>
          </Form>
        </CardPadding>
      </Card>
    </div>
  );
}
