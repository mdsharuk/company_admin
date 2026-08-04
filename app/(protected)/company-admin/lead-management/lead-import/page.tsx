"use client";

import { LeadImport } from "@/modules/lead-management";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function LeadImportPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Import</h1>
        <p className="text-sm text-gray-500 mt-1">Import leads from Excel or CSV files</p>
      </div>

      <LeadImport />
    </div>
  );
}
