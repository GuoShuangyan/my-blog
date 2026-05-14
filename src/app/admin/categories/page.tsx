"use client";

import { useEffect, useState } from "react";

interface Category {
  id: number;
  name: string;
  slug: string;
  _count: { posts: number };
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCategories);
  }, []);

  const handleCreate = async () => {
    if (!newCategory.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCategory }),
    });
    if (res.ok) {
      setNewCategory("");
      fetch("/api/categories").then((r) => r.json()).then(setCategories);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">分类管理</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text" placeholder="新分类名称" value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <button onClick={handleCreate}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700">
          添加
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-sm">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between px-4 py-3 border-b">
            <div>
              <span className="font-medium">{cat.name}</span>
              <span className="text-sm text-gray-400 ml-2">({cat._count.posts} 篇)</span>
            </div>
            <button onClick={() => handleDelete(cat.id)} className="text-sm text-red-600 hover:underline">
              删除
            </button>
          </div>
        ))}
        {categories.length === 0 && <p className="text-center text-gray-500 py-8">暂无分类</p>}
      </div>
    </div>
  );
}
