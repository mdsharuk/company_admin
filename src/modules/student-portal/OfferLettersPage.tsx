"use client";

import { useRouter } from "next/navigation";
import { Tabs, Table, Tag, Button, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { studentOffers } from "@/data/student-portal.data";
import type { StudentOffer } from "@/types/student-portal.types";
import { navyButtonStyle } from "./portal-constants";

interface OfferLettersPageProps {
  activeSection?: string;
}

const offerStatusColor: Record<string, string> = {
  Pending: "orange",
  Accepted: "green",
  Declined: "red",
};

export default function OfferLettersPage({ activeSection }: OfferLettersPageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "conditional-offer",
      label: "Conditional Offer",
      children: <ConditionalOffer />,
    },
    {
      key: "unconditional-offer",
      label: "Unconditional Offer",
      children: <UnconditionalOffer />,
    },
    {
      key: "offer-letter-download",
      label: "Offer Letter Download",
      children: <OfferLetterDownload />,
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "conditional-offer";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "Offer Letters" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="Offer Letters"
            description="Review and download your university offer letters."
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/offer-letters/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function ConditionalOffer() {
  const offers = studentOffers.filter((o) => o.type === "Conditional");
  if (offers.length === 0) {
    return <p className="text-sm text-gray-500">No conditional offers available.</p>;
  }
  return (
    <div className="space-y-4">
      {offers.map((o) => (
        <Card key={o.id}>
          <CardPadding>
            <CardHeader
              title={`${o.university} â€” ${o.course}`}
              description={`Issued ${o.issuedDate} â€¢ Offer ${o.id}`}
              action={<Tag color={offerStatusColor[o.status]}>{o.status}</Tag>}
            />
            <Descriptions
              bordered
              size="small"
              column={{ xs: 1, md: 2 }}
              items={[
                { key: "1", label: "Offer Type", children: o.type },
                { key: "2", label: "Acceptance Deadline", children: o.deadline },
                {
                  key: "3",
                  label: "Condition",
                  children: o.condition,
                  span: 2,
                },
              ]}
            />
          </CardPadding>
        </Card>
      ))}
    </div>
  );
}

function UnconditionalOffer() {
  const offers = studentOffers.filter((o) => o.type === "Unconditional");
  if (offers.length === 0) {
    return <p className="text-sm text-gray-500">No unconditional offers available.</p>;
  }
  return (
    <div className="space-y-4">
      {offers.map((o) => (
        <Card key={o.id}>
          <CardPadding>
            <CardHeader
              title={`${o.university} â€” ${o.course}`}
              description={`Issued ${o.issuedDate} â€¢ Offer ${o.id}`}
              action={<Tag color={offerStatusColor[o.status]}>{o.status}</Tag>}
            />
            <Descriptions
              bordered
              size="small"
              column={{ xs: 1, md: 2 }}
              items={[
                { key: "1", label: "Offer Type", children: o.type },
                { key: "2", label: "Acceptance Deadline", children: o.deadline },
                { key: "3", label: "Condition", children: o.condition, span: 2 },
              ]}
            />
          </CardPadding>
        </Card>
      ))}
    </div>
  );
}

function OfferLetterDownload() {
  const columns: ColumnsType<StudentOffer> = [
    {
      title: "Offer ID",
      dataIndex: "id",
      key: "id",
      render: (v: string) => <span className="font-medium">{v}</span>,
    },
    { title: "University", dataIndex: "university", key: "university" },
    { title: "Course", dataIndex: "course", key: "course" },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (v: string) => <Tag color={v === "Conditional" ? "orange" : "green"}>{v}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          type="primary"
          size="small"
          style={navyButtonStyle}
          icon={<DownloadOutlined />}
          disabled={!record.downloadable}
        >
          Download PDF
        </Button>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={studentOffers}
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}
