import { NextRequest } from "next/server";

export function isAuthenticated(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return false;
  const token = authHeader.replace("Bearer ", "");
  return token === process.env.ADMIN_SECRET;
}

export function authResponse() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
