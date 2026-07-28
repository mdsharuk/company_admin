import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token =
    auth.replace("Bearer ", "") || req.cookies.get("accessToken")?.value || "";

  const user = Object.values(demoAuth.users).find(
    (u) => u.accessToken === token,
  );

  if (user) {
    // Return user profile in the format expected by the frontend
    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: (user as any).role || "company_admin",
      permissions: user.permissions,
    });
  }

  return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}
