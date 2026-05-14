"use client";

import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("");
  const [siteDescription, setSiteDescription] = useState("");
  const [aboutContent, setAboutContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setSiteName(data.site_name || "");
        setSiteDescription(data.site_description || "");
        setAboutContent(data.about_content || "");
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_name: siteName,
        site_description: siteDescription,
        about_content: aboutContent,
      }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">站点设置</h1>
      <div className="max-w-2xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">站点名称</label>
          <input
            type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">站点描述</label>
          <input
            type="text" value={siteDescription} onChange={(e) => setSiteDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">关于页内容（支持 Markdown 格式）</label>
          <textarea
            value={aboutContent} onChange={(e) => setAboutContent(e.target.value)} rows={10}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <button onClick={handleSave} disabled={saving}
          className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50">
          {saving ? "保存中..." : saved ? "已保存" : "保存设置"}
        </button>
      </div>
    </div>
  );
}
