import { prisma } from "@/lib/prisma";
import { Header } from "@/components/front/Header";
import { MarkdownContent } from "@/components/front/MarkdownContent";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await prisma.setting.findMany();
  const settingsMap: Record<string, string> = {};
  for (const s of settings) {
    settingsMap[s.key] = JSON.parse(s.value);
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header
        siteName={settingsMap.site_name || "My Blog"}
        siteDescription={settingsMap.site_description || ""}
      />
      <main className="max-w-3xl mx-auto px-6 py-12">
        <MarkdownContent content={settingsMap.about_content || "# About\n\nWelcome."} />
      </main>
    </div>
  );
}
