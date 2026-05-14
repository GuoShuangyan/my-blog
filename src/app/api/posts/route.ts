import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { generateSlug } from "@/lib/slug";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const type = searchParams.get("type");
  const tag = searchParams.get("tag");
  const category = searchParams.get("category");
  const status = searchParams.get("status");

  const where: Record<string, unknown> = {};

  if (status === "all") {
    // no status filter
  } else if (status) {
    where.status = status;
  } else {
    where.status = "published";
  }

  if (type) where.type = type;
  if (tag) {
    where.tags = { some: { tag: { slug: tag } } };
  }
  if (category) {
    where.categories = { some: { category: { slug: category } } };
  }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: {
        tags: { include: { tag: true } },
        categories: { include: { category: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.post.count({ where }),
  ]);

  return NextResponse.json({
    posts: posts.map((p) => ({
      ...p,
      tags: p.tags.map((t) => t.tag),
      categories: p.categories.map((c) => c.category),
    })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, content, excerpt, coverImage, type, status, tagIds, categoryIds } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const slug = generateSlug(title);

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      content: content || "",
      excerpt: excerpt || "",
      coverImage: coverImage || "",
      type: type || "article",
      status: status || "draft",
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
  }, { status: 201 });
}
