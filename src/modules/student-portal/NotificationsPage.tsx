"use client";

import { useRouter } from "next/navigation";
import { Tabs, Button, message } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import { Clock, AlertCircle, FileCheck, Wallet } from "lucide-react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentNotifications } from "@/data/student-portal.data";
import { navyButtonStyle } from "./portal-constants";

interface NotificationsPageProps {
  activeSection?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  "Task overdue soon": <Clock size={16} className="text-amber-600" />,
  "New invoice issued": <Wallet size={16} className="text-red-600" />,
  "Offer received": <FileCheck size={16} className="text-emerald-600" />,
  "Payment confirmed": <CheckOutlined className="!text-blue-600" />,
};

export default function NotificationsPage({
  activeSection,
}: NotificationsPageProps) {
  const router = useRouter();

  const unread = studentNotifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Notifications" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Notifications"
            description={`${unread} unread notification(s)`}
            action={
              <Button
                type="primary"
                style={navyButtonStyle}
                onClick={() => message.success("All notifications marked as read.")}
              >
                Mark All as Read
              </Button>
            }
          />

          {activeSection && activeSection !== "all-notifications" ? null : (
            <Tabs
              activeKey="all-notifications"
              onChange={(key) => router.replace(`/portal/notifications/${key}`)}
              items={[
                {
                  key: "all-notifications",
                  label: "All Notifications",
                  children: <AllNotifications />,
                },
              ]}
            />
          )}
        </CardPadding>
      </Card>
    </div>
  );
}

function AllNotifications() {
  return (
    <div className="space-y-3">
      {studentNotifications.map((n) => (
        <div
          key={n.id}
          className="flex items-start gap-3 rounded-lg border border-gray-200 p-3"
        >
          <div className="mt-0.5">{iconMap[n.title] || <AlertCircle size={16} className="text-gray-500" />}</div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-gray-900">{n.title}</p>
              {!n.read && <span className="h-2 w-2 rounded-full bg-[#0B3A5D]" />}
            </div>
            <p className="text-sm text-gray-600 mt-0.5">{n.message}</p>
            <p className="text-xs text-gray-400 mt-1">{n.date}</p>
          </div>
        </div>
      ))}
    </div>
  );
}