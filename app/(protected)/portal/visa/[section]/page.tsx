import VisaPage from "@/modules/student-portal/VisaPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <VisaPage activeSection={section} />;
}
