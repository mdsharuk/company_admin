"use client";

import { DuplicateLeadsTable } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import { Card, Alert } from "antd";
import { AlertTriangle } from "lucide-react";

export default function DuplicateLeadsPage() {
  const duplicateLeads = mockLeads.filter((l) => l.isDuplicate || mockLeads.some((d) => d.duplicateOfId === l.id));

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Duplicate Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads flagged as possible duplicates based on phone/email matching</p>
      </div>

      <Alert
        message={`${duplicateLeads.length} possible duplicate(s) found`}
        description="Review the leads below and choose to merge duplicates or mark them as separate leads."
        type="warning"
        showIcon
        icon={<AlertTriangle size={16} />}
        className="!rounded-xl"
      />

      <Card className="!rounded-xl">
        <DuplicateLeadsTable data={duplicateLeads} />
      </Card>
    </div>
  );
}
