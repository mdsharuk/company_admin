"use client";

import { PlanForm } from "@/modules/saas-admin";

export default function EditPlanPage({ params }: { params: { id: string } }) {
  return <PlanForm planId={params.id} />;
}
