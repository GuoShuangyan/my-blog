import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/front/Header";
import { MasonryGrid } from "@/components/front/MasonryGrid";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) notFound();

  const [posts, settings, contentTypes] = await Promise.all([
    prisma.post.findMany({
      where: {
        status: "published",
        categories: { some: { categoryId: category.id } },
      },
      include: { tags: { include: { tag: true } } },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.setting.findMany(),
    prisma.contentType.findMany({ orderBy: { id: "asc" } }),
  ]);

  const settingsMap: Record<string, string> = {};
  for (const s of settings) {
    settingsMap[s.key] = JSON.parse(s.value);
  }

  const formattedPosts = posts.map((p) => ({
    ...p,
    tags: p.tags.map((t) => t.tag),
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <div className="min-h-screen bg-cream">
      <Header
        siteName={settingsMap.site_name || "My Blog"}
        siteDescription={settingsMap.site_description || ""}
      />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold text-brown mb-6">分类: {category.name}</h2>
        <MasonryGrid posts={formattedPosts} contentTypes={contentTypes} />
      </main>
    </div>
  );
}
