import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated, authResponse } from "@/lib/auth";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthenticated(request)) return authResponse();
  const { id } = await params;
  const body = await request.json();
  const news = await prisma.newsItem.update({ where: { id }, data: body });
  return NextResponse.json(news);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthenticated(request)) return authResponse();
  const { id } = await params;
  await prisma.newsItem.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
