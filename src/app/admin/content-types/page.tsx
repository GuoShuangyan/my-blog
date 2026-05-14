"use client";

import { useEffect, useState } from "react";

interface ContentType {
  id: number;
  name: string;
  slug: string;
}

export default function AdminContentTypesPage() {
  const [types, setTypes] = useState<ContentType[]>([]);
  const [newType, setNewType] = useState("");

  useEffect(() => {
    fetch("/api/content-types").then((r) => r.json()).then(setTypes);
  }, []);

  const handleCreate = async () => {
    if (!newType.trim()) return;
    const res = await fetch("/api/content-types", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newType }),
    });
    if (res.ok) {
      setNewType("");
      fetch("/api/content-types").then((r) => r.json()).then(setTypes);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除该内容类型？")) return;
    await fetch(`/api/content-types/${id}`, { method: "DELETE" });
    setTypes(types.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">内容类型管理</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text" placeholder="新类型名称（如：播客、笔记）" value={newType}
          onChange={(e) => setNewType(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200 w-64"
        />
        <button onClick={handleCreate}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700">
          添加
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-sm">
        {types.map((type) => (
          <div key={type.id} className="flex items-center justify-between px-4 py-3 border-b">
            <div>
              <span className="font-medium">{type.name}</span>
              <span className="text-sm text-gray-400 ml-2">({type.slug})</span>
            </div>
            <button onClick={() => handleDelete(type.id)} className="text-sm text-red-600 hover:underline">
              删除
            </button>
          </div>
        ))}
        {types.length === 0 && <p className="text-center text-gray-500 py-8">暂无内容类型</p>}
      </div>
    </div>
  );
}
