"use client";

import { useParams } from "next/navigation";
import { SystemSettings } from "@/modules/saas-admin";

export default function SystemSettingsSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  // Render SystemSettings for all system settings sub-routes
  return <SystemSettings />;
}
