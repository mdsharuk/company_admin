import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";
import { getMenuForRole, RoleKey } from "@/data/roleMenus";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token =
    auth.replace("Bearer ", "") || req.cookies.get("accessToken")?.value || "";

  const user = Object.values(demoAuth.users).find(
    (u) => u.accessToken === token,
  );

  if (user) {
    // Use role from user data, default to company_admin
    const role: RoleKey = (user as any).role || "company_admin";

    const menus = getMenuForRole(role);
    return NextResponse.json(menus);
  }

  return NextResponse.json([], { status: 401 });
}
