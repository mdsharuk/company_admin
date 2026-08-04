import ProfilePage from "@/modules/student-portal/ProfilePage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <ProfilePage activeSection={section} />;
}
