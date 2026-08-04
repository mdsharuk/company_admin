"use client";

import { useRouter } from "next/navigation";
import { Tabs, Descriptions, Button } from "antd";
import type { DescriptionsProps } from "antd";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { portalStudent } from "@/data/student-portal.data";
import { navyButtonStyle } from "./portal-constants";

interface ProfilePageProps {
  activeSection?: string;
}

export default function ProfilePage({ activeSection }: ProfilePageProps) {
  const router = useRouter();

  const tabs = [
    {
      key: "personal-information",
      label: "Personal Information",
      children: (
        <DescriptionsComponent
          title="Personal Information"
          items={[
            { key: "1", label: "Full Name", children: portalStudent.name },
            { key: "2", label: "Date of Birth", children: portalStudent.dateOfBirth },
            { key: "3", label: "Gender", children: portalStudent.gender },
            { key: "4", label: "Nationality", children: portalStudent.nationality },
            { key: "5", label: "Guardian Name", children: portalStudent.guardianName },
            { key: "6", label: "Guardian Phone", children: portalStudent.guardianPhone },
          ]}
        />
      ),
    },
    {
      key: "contact-information",
      label: "Contact Information",
      children: (
        <DescriptionsComponent
          title="Contact Information"
          items={[
            { key: "1", label: "Email", children: portalStudent.email },
            { key: "2", label: "Phone", children: portalStudent.phone },
            { key: "3", label: "Address", children: portalStudent.address },
            { key: "4", label: "Emergency Contact", children: portalStudent.emergencyContact },
          ]}
        />
      ),
    },
    {
      key: "academic-information",
      label: "Academic Information",
      children: (
        <DescriptionsComponent
          title="Academic Information"
          items={[
            { key: "1", label: "High School", children: portalStudent.highSchool },
            { key: "2", label: "GPA", children: portalStudent.gpa },
            { key: "3", label: "English Test", children: portalStudent.englishTest },
            { key: "4", label: "English Score", children: portalStudent.englishScore },
            { key: "5", label: "Preferred Countries", children: portalStudent.preferredCountries },
          ]}
        />
      ),
    },
    {
      key: "passport-information",
      label: "Passport Information",
      children: (
        <DescriptionsComponent
          title="Passport Information"
          items={[
            { key: "1", label: "Passport Number", children: portalStudent.passportNumber },
            { key: "2", label: "Issue Date", children: portalStudent.passportIssueDate },
            { key: "3", label: "Expiry Date", children: portalStudent.passportExpiryDate },
            { key: "4", label: "Country of Issue", children: portalStudent.passportCountry },
          ]}
        />
      ),
    },
  ];

  const activeTab =
    tabs.some((t) => t.key === activeSection) && activeSection
      ? activeSection
      : "personal-information";

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Student Portal" },
          { label: "My Profile" },
        ]}
      />

      <Card>
        <CardPadding>
          <CardHeader
            title="My Profile"
            description="View and manage your personal, contact, academic and passport details."
            action={
              <Button style={navyButtonStyle} type="primary">
                Edit Profile
              </Button>
            }
          />
          <Tabs
            activeKey={activeTab}
            onChange={(key) => router.replace(`/portal/my-profile/${key}`)}
            items={tabs}
          />
        </CardPadding>
      </Card>
    </div>
  );
}

function DescriptionsComponent({
  title,
  items,
}: {
  title: string;
  items: DescriptionsProps["items"];
}) {
  return (
    <Card className="!border-0">
      <CardPadding className="!p-0">
        <CardHeader title={title} />
        <Descriptions
          column={{ xs: 1, sm: 1, md: 2, lg: 2 }}
          bordered
          size="middle"
          items={items}
        />
      </CardPadding>
    </Card>
  );
}
