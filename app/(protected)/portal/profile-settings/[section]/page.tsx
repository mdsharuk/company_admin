import ProfileSettingsPage from "@/modules/student-portal/ProfileSettingsPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <ProfileSettingsPage activeSection={section} />;
}
