import MessagesPage from "@/modules/student-portal/MessagesPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <MessagesPage activeSection={section} />;
}
