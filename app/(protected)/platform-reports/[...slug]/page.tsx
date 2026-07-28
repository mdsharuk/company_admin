"use client";

import { useParams } from "next/navigation";
import { PlatformReports } from "@/modules/saas-admin";

export default function PlatformReportsSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  // Render PlatformReports for all platform reports sub-routes
  return <PlatformReports />;
}
