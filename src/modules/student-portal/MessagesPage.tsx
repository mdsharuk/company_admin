"use client";

import { useRouter } from "next/navigation";
import { Tabs, Input, Button, Tag, message } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentMessages } from "@/data/student-portal.data";
import type { StudentMessage } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface MessagesPageProps {
  activeSection?: string;
}

const categoryLabelMap: Record<string, string> = {
  Counsellor: "Counsellor Messages",
  Admission: "Admission Messages",
  Visa: "Visa Messages",
  Support: "Support Messages",
};

export default function MessagesPage({ activeSection }: MessagesPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "counsellor-messages",
      label: "Counsellor Messages",
      children: <MessageThread category="Counsellor" />,
    },
    {
      key: "admission-messages",
      label: "Admission Messages",
      children: <MessageThread category="Admission" />,
    },
    {
      key: "visa-messages",
      label: "Visa Messages",
      children: <MessageThread category="Visa" />,
    },
    {
      key: "support-messages",
      label: "Support Messages",
      children: <MessageThread category="Support" />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "counsellor-messages";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Messages" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Messages"
            description="Communicate with your counsellor, admissions, visa and support teams."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/messages/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function MessageThread({ category }: { category: StudentMessage["category"] }) {
  const threads = studentMessages.filter((m) => m.category === category);

  return (
    <div className="space-y-3">
      {threads.map((m) => (
        <Card key={m.id} className={m.read ? "opacity-90" : ""}>
          <CardPadding className="!py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900">{m.subject}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {m.from} â€¢ {m.date}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {categoryLabelMap[category] && (
                  <Tag color="blue">{categoryLabelMap[category]}</Tag>
                )}
                {!m.read && <span className="h-2 w-2 rounded-full bg-[#0B3A5D]" />}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{m.message}</p>
          </CardPadding>
        </Card>
      ))}

      <Card className="!border-0">
        <CardPadding className="!px-0 !pb-0">
          <div className="flex items-center gap-2">
            <Input.TextArea
              rows={2}
              placeholder={`Write a reply to ${categoryLabelMap[category]?.toLowerCase() || category.toLowerCase()}...`}
            />
          </div>
          <div className="flex justify-end mt-2">
            <Button
              type="primary"
              style={navyButtonStyle}
              icon={<SendOutlined />}
              onClick={() => message.success("Message sent.")}
            >
              Send
            </Button>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}