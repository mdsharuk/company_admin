import { redirect } from "next/navigation";

export default function Home() {
  redirect("/company-admin/dashboard/company-overview");
}
