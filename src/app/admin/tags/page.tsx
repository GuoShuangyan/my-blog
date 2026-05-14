"use client";

import { useEffect, useState } from "react";

interface Tag {
  id: number;
  name: string;
  slug: string;
  _count: { posts: number };
}

export default function AdminTagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    fetch("/api/tags").then((r) => r.json()).then(setTags);
  }, []);

  const handleCreate = async () => {
    if (!newTag.trim()) return;
    const res = await fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTag }),
    });
    if (res.ok) {
      setNewTag("");
      fetch("/api/tags").then((r) => r.json()).then(setTags);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/tags/${id}`, { method: "DELETE" });
    setTags(tags.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">标签管理</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text" placeholder="新标签名称" value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <button onClick={handleCreate}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700">
          添加
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-sm">
        {tags.map((tag) => (
          <div key={tag.id} className="flex items-center justify-between px-4 py-3 border-b">
            <div>
              <span className="font-medium">{tag.name}</span>
              <span className="text-sm text-gray-400 ml-2">({tag._count.posts} 篇)</span>
            </div>
            <button onClick={() => handleDelete(tag.id)} className="text-sm text-red-600 hover:underline">
              删除
            </button>
          </div>
        ))}
        {tags.length === 0 && <p className="text-center text-gray-500 py-8">暂无标签</p>}
      </div>
    </div>
  );
}
