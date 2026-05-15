import { prisma } from "@/lib/prisma";
import { Header } from "@/components/front/Header";
import { MasonryGrid } from "@/components/front/MasonryGrid";
import { FilterBar } from "@/components/front/FilterBar";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const where: Record<string, unknown> = { status: "published" };
  if (params.type) where.type = params.type;
  if (params.tag) {
    where.tags = { some: { tag: { slug: params.tag } } };
  }

  const [posts, settings, tags, contentTypes] = await Promise.all([
    prisma.post.findMany({
      where,
      include: {
        tags: { include: { tag: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.setting.findMany(),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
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
        <FilterBar
          tags={tags}
          contentTypes={contentTypes}
          activeType={params.type}
          activeTag={params.tag}
        />
        <MasonryGrid posts={formattedPosts} contentTypes={contentTypes} />
      </main>
    </div>
  );
}
