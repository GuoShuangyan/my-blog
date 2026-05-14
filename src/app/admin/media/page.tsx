"use client";

import { useEffect, useState, useCallback } from "react";

interface MediaItem {
  id: number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchMedia = useCallback(() => {
    fetch("/api/media")
      .then((r) => r.json())
      .then((data) => setMedia(data.media))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      await fetch("/api/media/upload", { method: "POST", body: formData });
    }
    setUploading(false);
    fetchMedia();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/media/${id}`, { method: "DELETE" });
    setMedia(media.filter((m) => m.id !== id));
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(window.location.origin + url);
  };

  if (loading) return <p className="text-gray-500">加载中...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">媒体库</h1>
        <label className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 cursor-pointer">
          {uploading ? "上传中..." : "上传文件"}
          <input type="file" multiple className="hidden" onChange={handleUpload} />
        </label>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {media.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="aspect-square bg-gray-100 flex items-center justify-center">
              {item.mimeType.startsWith("image/") ? (
                <img src={item.url} alt={item.originalName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl">📄</span>
              )}
            </div>
            <div className="p-2">
              <p className="text-xs text-gray-600 truncate">{item.originalName}</p>
              <p className="text-xs text-gray-400">{(item.size / 1024).toFixed(1)} KB</p>
              <div className="flex gap-1 mt-1">
                <button onClick={() => copyUrl(item.url)} className="text-xs text-blue-600 hover:underline">
                  复制URL
                </button>
                <button onClick={() => handleDelete(item.id)} className="text-xs text-red-600 hover:underline">
                  删除
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {media.length === 0 && <p className="text-center text-gray-500 py-8">暂无媒体文件</p>}
    </div>
  );
}
