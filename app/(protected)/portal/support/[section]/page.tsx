import SupportPage from "@/modules/student-portal/SupportPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <SupportPage activeSection={section} />;
}
