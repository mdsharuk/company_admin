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
    return NextResponse.json({ valid: true });
  }
  return NextResponse.json({ valid: false }, { status: 401 });
}
