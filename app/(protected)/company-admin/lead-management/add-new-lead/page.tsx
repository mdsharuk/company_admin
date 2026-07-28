"use client";

import { LeadForm } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { useRouter } from "next/navigation";
import { Card } from "antd";

export default function AddNewLeadPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Add New Lead</h1>
        <p className="text-sm text-gray-500 mt-1">Create a new lead record in the system</p>
      </div>

      <Card className="!rounded-xl">
        <LeadForm
          onSubmit={() => router.push("/company-admin/lead-management/all-leads")}
          onCancel={() => router.back()}
        />
      </Card>
    </div>
  );
}
