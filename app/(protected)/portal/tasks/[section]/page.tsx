import TasksPage from "@/modules/student-portal/TasksPage";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <TasksPage activeSection={section} />;
}
