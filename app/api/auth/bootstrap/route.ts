import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";
import { getMenuForRole, type RoleKey } from "@/data/roleMenus";

export async function GET(req: NextRequest) {
  const authorization = req.headers.get("authorization");
  const bearerToken = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : undefined;
  const token = bearerToken || req.cookies.get("accessToken")?.value;

  const user = Object.values(demoAuth.users).find(
    (candidate) => candidate.accessToken === token,
  );

  if (!user) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const role = user.role as RoleKey;

  // Keep this projection explicit: credentials and token fields from the auth
  // record must never be exposed by the workspace bootstrap response.
  return NextResponse.json(
    {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
        permissions: user.permissions,
      },
      modules: getMenuForRole(role),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
