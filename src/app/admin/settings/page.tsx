"use client";

import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("");
  const [siteDescription, setSiteDescription] = useState("");
  const [aboutContent, setAboutContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accountSaving, setAccountSaving] = useState(false);
  const [accountMsg, setAccountMsg] = useState("");
  const [accountError, setAccountError] = useState(false);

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

  const handleAccountSave = async () => {
    setAccountMsg("");
    setAccountError(false);

    if (!currentPassword) {
      setAccountMsg("请输入当前密码");
      setAccountError(true);
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setAccountMsg("两次输入的新密码不一致");
      setAccountError(true);
      return;
    }

    if (!newUsername && !newPassword) {
      setAccountMsg("请输入新用户名或新密码");
      setAccountError(true);
      return;
    }

    setAccountSaving(true);
    const res = await fetch("/api/auth/change-password", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newUsername, newPassword }),
    });

    if (res.ok) {
      setAccountMsg("账号信息已更新");
      setAccountError(false);
      setCurrentPassword("");
      setNewUsername("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      const data = await res.json();
      setAccountMsg(data.error || "修改失败");
      setAccountError(true);
    }
    setAccountSaving(false);
    setTimeout(() => setAccountMsg(""), 3000);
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

      <hr className="my-8 border-gray-200" />

      <h2 className="text-xl font-bold text-gray-800 mb-4">账号设置</h2>
      <div className="max-w-2xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">当前密码（必填）</label>
          <input
            type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="输入当前密码以验证身份"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">新用户名（不修改可留空）</label>
          <input
            type="text" value={newUsername} onChange={(e) => setNewUsername(e.target.value)}
            placeholder="输入新用户名"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">新密码（不修改可留空）</label>
          <input
            type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
            placeholder="输入新密码"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">确认新密码</label>
          <input
            type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="再次输入新密码"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
        {accountMsg && (
          <p className={`text-sm ${accountError ? "text-red-500" : "text-green-600"}`}>{accountMsg}</p>
        )}
        <button onClick={handleAccountSave} disabled={accountSaving}
          className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50">
          {accountSaving ? "保存中..." : "修改账号"}
        </button>
      </div>
    </div>
  );
}
