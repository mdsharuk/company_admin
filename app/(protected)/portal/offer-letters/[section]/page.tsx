import OfferLettersPage from "@/modules/student-portal/OfferLettersPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <OfferLettersPage activeSection={section} />;
}
