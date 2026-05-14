"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    async function fetchStats() {
      const [publishedRes, draftRes, tagsRes, categoriesRes, mediaRes] = await Promise.all([
        fetch("/api/posts?status=published&limit=1"),
        fetch("/api/posts?status=draft&limit=1"),
        fetch("/api/tags"),
        fetch("/api/categories"),
        fetch("/api/media?limit=1"),
      ]);

      const published = await publishedRes.json();
      const draft = await draftRes.json();
      const tags = await tagsRes.json();
      const categories = await categoriesRes.json();
      const media = await mediaRes.json();

      setStats({
        publishedPosts: published.pagination.total,
        draftPosts: draft.pagination.total,
        totalTags: tags.length,
        totalCategories: categories.length,
        totalMedia: media.pagination?.total || 0,
      });
    }
    fetchStats();
  }, []);

  if (!stats) {
    return <p className="text-gray-500">加载中...</p>;
  }

  const cards = [
    { label: "已发布", value: stats.publishedPosts, color: "bg-green-50 text-green-700" },
    { label: "草稿", value: stats.draftPosts, color: "bg-yellow-50 text-yellow-700" },
    { label: "媒体文件", value: stats.totalMedia, color: "bg-purple-50 text-purple-700" },
    { label: "标签", value: stats.totalTags, color: "bg-pink-50 text-pink-700" },
    { label: "分类", value: stats.totalCategories, color: "bg-indigo-50 text-indigo-700" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">仪表盘</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className={`p-6 rounded-lg ${card.color}`}>
            <p className="text-sm opacity-75">{card.label}</p>
            <p className="text-3xl font-bold mt-1">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
