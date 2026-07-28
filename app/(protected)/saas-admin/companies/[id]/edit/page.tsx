"use client";

import { CompanyForm } from "@/modules/saas-admin";

export default function EditCompanyPage({ params }: { params: { id: string } }) {
  return <CompanyForm companyId={params.id} />;
}
