import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/front/Header";
import { MarkdownContent } from "@/components/front/MarkdownContent";
import { VideoPlayer } from "@/components/front/VideoPlayer";

export const dynamic = "force-dynamic";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [post, settings, contentTypes] = await Promise.all([
    prisma.post.findUnique({
      where: { slug },
      include: {
        tags: { include: { tag: true } },
        categories: { include: { category: true } },
      },
    }),
    prisma.setting.findMany(),
    prisma.contentType.findMany(),
  ]);

  if (!post || post.status !== "published") notFound();

  const settingsMap: Record<string, string> = {};
  for (const s of settings) {
    settingsMap[s.key] = JSON.parse(s.value);
  }

  const contentMode = contentTypes.find((ct) => ct.slug === post.type)?.mode || "article";

  return (
    <div className="min-h-screen bg-cream">
      <Header
        siteName={settingsMap.site_name || "My Blog"}
        siteDescription={settingsMap.site_description || ""}
      />
      <main className="max-w-3xl mx-auto px-6 py-12">
        <article>
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-64 object-cover rounded-xl mb-8"
            />
          )}
          <h1 className="text-3xl font-bold text-brown mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-brown-light mb-8">
            <time>{new Date(post.createdAt).toLocaleDateString("zh-CN")}</time>
            {post.tags.length > 0 && (
              <div className="flex gap-2">
                {post.tags.map((t) => (
                  <Link
                    key={t.tag.id}
                    href={`/tags/${t.tag.slug}`}
                    className="px-2 py-0.5 bg-gold/10 rounded-full text-xs hover:bg-gold/20"
                  >
                    {t.tag.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {contentMode === "video" && post.content ? (
            <VideoPlayer url={post.content} />
          ) : contentMode === "image" && post.content ? (
            <img src={post.content} alt={post.title} className="w-full rounded-lg" />
          ) : (
            <MarkdownContent content={post.content} />
          )}
        </article>
        <div className="mt-12 pt-8 border-t border-brown/10">
          <Link href="/" className="text-gold hover:underline">
            ← 返回首页
          </Link>
        </div>
      </main>
    </div>
  );
}
