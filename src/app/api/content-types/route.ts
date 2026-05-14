import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { generateSlug } from "@/lib/slug";

export async function GET() {
  const types = await prisma.contentType.findMany({
    orderBy: { id: "asc" },
  });
  return NextResponse.json(types);
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, mode } = await request.json();
  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const slug = generateSlug(name);
  const contentType = await prisma.contentType.create({
    data: { name, slug, mode: mode || "article" },
  });
  return NextResponse.json(contentType, { status: 201 });
}
