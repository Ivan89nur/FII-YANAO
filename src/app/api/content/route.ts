import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated, authResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "home";

  const sections = await prisma.pageSection.findMany({
    where: { page, active: true },
    orderBy: { order: "asc" },
  });

  return NextResponse.json(sections);
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated(request)) return authResponse();

  const body = await request.json();
  const { id, page, section, title, subtitle, content, jsonData, order, active } = body;

  const result = await prisma.pageSection.upsert({
    where: { page_section: { page, section } },
    update: { title, subtitle, content, jsonData, order, active },
    create: { page, section, title, subtitle: subtitle || "", content: content || "", jsonData: jsonData || "{}", order: order || 0 },
  });

  return NextResponse.json(result);
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) return authResponse();
  const { id } = await request.json();
  await prisma.pageSection.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
