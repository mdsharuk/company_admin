import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import demoAuth from "@/data/demo-auth.json";
import { getRoleHomeRoute } from "@/lib/role-routes";

export default async function Home() {
  const token = (await cookies()).get("accessToken")?.value;
  const user = token
    ? Object.values(demoAuth.users).find((u) => u.accessToken === token)
    : undefined;

  redirect(getRoleHomeRoute(user?.role));
}
