"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "仪表盘", icon: "📊" },
  { href: "/admin/posts", label: "内容管理", icon: "📝" },
  { href: "/admin/content-types", label: "内容类型", icon: "📋" },
  { href: "/admin/media", label: "媒体库", icon: "🖼️" },
  { href: "/admin/categories", label: "分类", icon: "📁" },
  { href: "/admin/tags", label: "标签", icon: "🏷️" },
  { href: "/admin/settings", label: "设置", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch("/api/auth/login", { method: "DELETE" });
    window.location.href = "/admin/login";
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-800">博客管理</h1>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
              pathname === item.href
                ? "bg-gray-100 text-gray-900 font-medium"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-4 px-3 py-2 text-sm text-gray-600 hover:text-red-600 text-left"
      >
        退出登录
      </button>
    </aside>
  );
}
