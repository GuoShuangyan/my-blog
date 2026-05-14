"use client";

import { useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

function getFileMarkdown(file: File, url: string): string {
  if (file.type.startsWith("image/")) {
    return `![${file.name}](${url})`;
  }
  if (file.type.startsWith("video/")) {
    return `<video src="${url}" controls style="width:100%;border-radius:8px;"></video>`;
  }
  if (file.type.startsWith("audio/")) {
    return `<audio src="${url}" controls style="width:100%;"></audio>`;
  }
  if (file.type === "application/pdf") {
    return `<embed src="${url}" type="application/pdf" width="100%" height="600px" />`;
  }
  return `[${file.name}](${url})`;
}

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  const handleFileUpload = useCallback(
    async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const media = await res.json();
        const markdown = getFileMarkdown(file, media.url);
        onChange(value + "\n" + markdown + "\n");
      }
    },
    [value, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files);
      files.forEach((file) => handleFileUpload(file));
    },
    [handleFileUpload]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      const items = Array.from(e.clipboardData.items);
      for (const item of items) {
        if (item.type.startsWith("image/") || item.type.startsWith("video/")) {
          e.preventDefault();
          const file = item.getAsFile();
          if (file) handleFileUpload(file);
          break;
        }
      }
    },
    [handleFileUpload]
  );

  const handleManualUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files) return;
      Array.from(files).forEach((file) => handleFileUpload(file));
      e.target.value = "";
    },
    [handleFileUpload]
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 cursor-pointer">
          上传文件（图片/视频/音频/文档）
          <input type="file" multiple className="hidden" onChange={handleManualUpload} />
        </label>
        <span className="text-xs text-gray-400">支持拖拽或粘贴文件到编辑器</span>
      </div>
      <div className="grid grid-cols-2 gap-4 h-[500px]">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onPaste={handlePaste}
          className="w-full h-full p-4 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gray-200"
          placeholder={"在此输入 Markdown 内容...\n支持拖拽或粘贴任意文件（图片、视频、音频、PDF等）"}
        />
        <div className="h-full overflow-auto p-4 border border-gray-200 rounded-lg bg-gray-50 prose prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{value}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
