"use client";

import { LeadForm } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { useRouter } from "next/navigation";
import { Card } from "antd";

export default function AddNewLeadPage() {
  const router = useRouter();

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add New Lead</h1>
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
