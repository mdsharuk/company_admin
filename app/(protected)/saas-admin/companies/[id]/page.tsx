"use client";

import { CompanyDetails } from "@/modules/saas-admin";

export default function CompanyDetailsPage({ params }: { params: { id: string } }) {
  return <CompanyDetails companyId={params.id} />;
}
