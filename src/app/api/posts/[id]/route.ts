import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id: parseInt(id) },
    include: {
      tags: { include: { tag: true } },
      categories: { include: { category: true } },
    },
  });

  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...post,
    tags: post.tags.map((t) => t.tag),
    categories: post.categories.map((c) => c.category),
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const postId = parseInt(id);
  const body = await request.json();
  const { title, content, excerpt, coverImage, type, status, tagIds, categoryIds } = body;

  await prisma.postTag.deleteMany({ where: { postId } });
  await prisma.postCategory.deleteMany({ where: { postId } });

  const post = await prisma.post.update({
    where: { id: postId },
    data: {
      ...(title !== undefined && { title }),
      ...(content !== undefined && { content }),
      ...(excerpt !== undefined && { excerpt }),
      ...(coverImage !== undefined && { coverImage }),
      ...(type !== undefined && { type }),
      ...(status !== undefined && { status }),
      tags: tagIds?.length
        ? { create: tagIds.map((id: number) => ({ tagId: id })) }
        : undefined,
      categories: categoryIds?.length
        ? { create: categoryIds.map((id: number) => ({ categoryId: id })) }
        : undefined,
    },
    include: {
      tags: { include: { tag: true } },
      categories: { include: { category: true } },
    },
  });

  return NextResponse.json({
    ...post,
    tags: post.tags.map((t) => t.tag),
    categories: post.categories.map((c) => c.category),
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.post.delete({ where: { id: parseInt(id) } });
  return NextResponse.json({ success: true });
}
