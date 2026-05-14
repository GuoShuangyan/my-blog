"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";

interface Tag { id: number; name: string; }
interface Category { id: number; name: string; }
interface ContentType { id: number; name: string; slug: string; mode: string; }

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [type, setType] = useState("article");
  const [status, setStatus] = useState("draft");
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/posts/${id}`).then((r) => r.json()),
      fetch("/api/tags").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
      fetch("/api/content-types").then((r) => r.json()),
    ]).then(([post, tagsData, categoriesData, typesData]) => {
      setTitle(post.title);
      setContent(post.content);
      setExcerpt(post.excerpt);
      setCoverImage(post.coverImage);
      setType(post.type);
      setStatus(post.status);
      setSelectedTags(post.tags?.map((t: Tag) => t.id) || []);
      setSelectedCategories(post.categories?.map((c: Category) => c.id) || []);
      setTags(tagsData);
      setCategories(categoriesData);
      setContentTypes(typesData);
      setLoading(false);
    });
  }, [id]);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/media/upload", { method: "POST", body: formData });
    if (res.ok) {
      const media = await res.json();
      setCoverImage(media.url);
    }
  };

  const handleSubmit = async (publishStatus?: string) => {
    setSaving(true);
    const res = await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title, content, excerpt, coverImage, type,
        status: publishStatus || status,
        tagIds: selectedTags, categoryIds: selectedCategories,
      }),
    });
    if (res.ok) router.push("/admin/posts");
    setSaving(false);
  };

  if (loading) return <p className="text-gray-500">加载中...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">编辑内容</h1>
      <div className="space-y-4">
        <input
          type="text" placeholder="标题" value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <div className="flex gap-4">
          <select value={type} onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg">
            {contentTypes.map((ct) => (
              <option key={ct.id} value={ct.slug}>{ct.name}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg">
            <option value="draft">草稿</option>
            <option value="published">发布</option>
          </select>
        </div>
        <input
          type="text" placeholder="摘要" value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <div>
          <label className="block text-sm text-gray-600 mb-1">封面图</label>
          <input type="file" accept="image/*" onChange={handleCoverUpload} />
          {coverImage && <img src={coverImage} alt="cover" className="mt-2 h-32 object-cover rounded" />}
        </div>
        <div className="flex gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">标签</label>
            <select multiple value={selectedTags.map(String)}
              onChange={(e) => setSelectedTags(Array.from(e.target.selectedOptions, (o) => parseInt(o.value)))}
              className="border border-gray-300 rounded-lg px-2 py-1 min-w-[150px]">
              {tags.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">分类</label>
            <select multiple value={selectedCategories.map(String)}
              onChange={(e) => setSelectedCategories(Array.from(e.target.selectedOptions, (o) => parseInt(o.value)))}
              className="border border-gray-300 rounded-lg px-2 py-1 min-w-[150px]">
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        {(() => {
          const currentMode = contentTypes.find((ct) => ct.slug === type)?.mode || "article";
          if (currentMode === "video") {
            return (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">视频来源</label>
                  <input
                    type="text" placeholder="粘贴视频链接（YouTube、Bilibili）或从媒体库选择已上传的视频"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">或上传本地视频</label>
                  <input type="file" accept="video/*" onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const formData = new FormData();
                    formData.append("file", file);
                    const res = await fetch("/api/media/upload", { method: "POST", body: formData });
                    if (res.ok) {
                      const media = await res.json();
                      setContent(media.url);
                    }
                  }} />
                </div>
                {content && <p className="text-sm text-gray-500">当前视频: {content}</p>}
              </div>
            );
          }
          if (currentMode === "image") {
            return (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">上传图片</label>
                  <input type="file" accept="image/*" onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const formData = new FormData();
                    formData.append("file", file);
                    const res = await fetch("/api/media/upload", { method: "POST", body: formData });
                    if (res.ok) {
                      const media = await res.json();
                      setContent(media.url);
                    }
                  }} />
                </div>
                {content && <img src={content} alt="preview" className="max-h-64 rounded-lg" />}
              </div>
            );
          }
          return <MarkdownEditor value={content} onChange={setContent} />;
        })()}
        <div className="flex gap-3">
          <button onClick={() => handleSubmit("published")} disabled={saving || !title}
            className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50">
            {saving ? "保存中..." : "发布"}
          </button>
          <button onClick={() => handleSubmit("draft")} disabled={saving || !title}
            className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">
            存为草稿
          </button>
        </div>
      </div>
    </div>
  );
}
