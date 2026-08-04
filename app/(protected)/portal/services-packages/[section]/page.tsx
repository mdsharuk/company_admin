import ServicesPackagesPage from "@/modules/student-portal/ServicesPackagesPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <ServicesPackagesPage activeSection={section} />;
}
