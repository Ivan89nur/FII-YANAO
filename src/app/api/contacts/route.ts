import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated, authResponse } from "@/lib/auth";

export async function GET() {
  const contacts = await prisma.siteContact.findMany();
  const obj: Record<string, string> = {};
  contacts.forEach((c) => (obj[c.key] = c.value));
  return NextResponse.json(obj);
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated(request)) return authResponse();
  const body = await request.json();

  for (const [key, value] of Object.entries(body)) {
    await prisma.siteContact.upsert({
      where: { key },
      update: { value: value as string },
      create: { key, value: value as string },
    });
  }

  return NextResponse.json({ success: true });
}
