import NotificationsPage from "@/modules/student-portal/NotificationsPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <NotificationsPage activeSection={section} />;
}
