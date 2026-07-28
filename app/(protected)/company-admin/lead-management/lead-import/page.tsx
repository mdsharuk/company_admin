"use client";

import { LeadImport } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function LeadImportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lead Import</h1>
        <p className="text-sm text-gray-500 mt-1">Import leads from Excel or CSV files</p>
      </div>

      <LeadImport />
    </div>
  );
}
