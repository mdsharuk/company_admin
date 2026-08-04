import DocumentsPage from "@/modules/student-portal/DocumentsPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <DocumentsPage activeSection={section} />;
}
