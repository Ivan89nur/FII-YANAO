import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated, authResponse } from "@/lib/auth";

export async function GET() {
  const projects = await prisma.project.findMany({
    where: { active: true },
    orderBy: { id: "desc" },
  });
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) return authResponse();
  const body = await request.json();
  const project = await prisma.project.create({ data: body });
  return NextResponse.json(project, { status: 201 });
}
