"use client";

import { useEffect, useState } from "react";

interface ContentType {
  id: number;
  name: string;
  slug: string;
  mode: string;
}

const modeLabels: Record<string, string> = {
  article: "文章模式（Markdown 编辑器）",
  video: "视频模式（视频链接/上传）",
  image: "图片模式（图片上传）",
};

export default function AdminContentTypesPage() {
  const [types, setTypes] = useState<ContentType[]>([]);
  const [newType, setNewType] = useState("");
  const [newMode, setNewMode] = useState("article");

  useEffect(() => {
    fetch("/api/content-types").then((r) => r.json()).then(setTypes);
  }, []);

  const handleCreate = async () => {
    if (!newType.trim()) return;
    const res = await fetch("/api/content-types", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newType, mode: newMode }),
    });
    if (res.ok) {
      setNewType("");
      setNewMode("article");
      fetch("/api/content-types").then((r) => r.json()).then(setTypes);
    }
  };

  const handleModeChange = async (id: number, mode: string) => {
    await fetch(`/api/content-types/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode }),
    });
    setTypes(types.map((t) => t.id === id ? { ...t, mode } : t));
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除该内容类型？")) return;
    await fetch(`/api/content-types/${id}`, { method: "DELETE" });
    setTypes(types.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">内容类型管理</h1>
      <div className="flex gap-2 mb-6 items-end">
        <div>
          <label className="block text-sm text-gray-600 mb-1">类型名称</label>
          <input
            type="text" placeholder="如：播客、笔记" value={newType}
            onChange={(e) => setNewType(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200 w-48"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">编辑模式</label>
          <select value={newMode} onChange={(e) => setNewMode(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg">
            <option value="article">文章模式</option>
            <option value="video">视频模式</option>
            <option value="image">图片模式</option>
          </select>
        </div>
        <button onClick={handleCreate}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700">
          添加
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-sm">
        {types.map((type) => (
          <div key={type.id} className="flex items-center justify-between px-4 py-3 border-b">
            <div className="flex items-center gap-4">
              <span className="font-medium">{type.name}</span>
              <span className="text-sm text-gray-400">({type.slug})</span>
            </div>
            <div className="flex items-center gap-3">
              <select value={type.mode} onChange={(e) => handleModeChange(type.id, e.target.value)}
                className="px-2 py-1 text-sm border border-gray-300 rounded-lg">
                <option value="article">文章模式</option>
                <option value="video">视频模式</option>
                <option value="image">图片模式</option>
              </select>
              <button onClick={() => handleDelete(type.id)} className="text-sm text-red-600 hover:underline">
                删除
              </button>
            </div>
          </div>
        ))}
        {types.length === 0 && <p className="text-center text-gray-500 py-8">暂无内容类型</p>}
      </div>
      <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
        <p className="font-medium mb-2">模式说明：</p>
        <ul className="space-y-1">
          <li><strong>文章模式</strong> — Markdown 编辑器，支持上传图片/视频/文件到正文</li>
          <li><strong>视频模式</strong> — 粘贴视频链接（YouTube/Bilibili）或上传本地视频</li>
          <li><strong>图片模式</strong> — 直接上传图片作为主要内容</li>
        </ul>
      </div>
    </div>
  );
}
