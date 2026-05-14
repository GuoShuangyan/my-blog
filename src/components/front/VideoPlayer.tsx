"use client";

interface VideoPlayerProps {
  url: string;
}

function getEmbedUrl(url: string): string | null {
  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;

  // Bilibili
  const biliMatch = url.match(/bilibili\.com\/video\/(BV[a-zA-Z0-9]+)/);
  if (biliMatch) return `https://player.bilibili.com/player.html?bvid=${biliMatch[1]}`;

  const biliMatch2 = url.match(/bilibili\.com\/video\/av(\d+)/);
  if (biliMatch2) return `https://player.bilibili.com/player.html?aid=${biliMatch2[1]}`;

  return null;
}

function isLocalVideo(url: string): boolean {
  return url.startsWith("/api/uploads/") || url.startsWith("/uploads/");
}

export function VideoPlayer({ url }: VideoPlayerProps) {
  const embedUrl = getEmbedUrl(url);

  if (embedUrl) {
    return (
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={embedUrl}
          className="absolute inset-0 w-full h-full rounded-lg"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>
    );
  }

  if (isLocalVideo(url)) {
    return (
      <video
        src={url}
        controls
        className="w-full rounded-lg"
        preload="metadata"
      >
        您的浏览器不支持视频播放
      </video>
    );
  }

  // Fallback: try as direct video URL
  if (url.match(/\.(mp4|webm|ogg|mov)$/i)) {
    return (
      <video
        src={url}
        controls
        className="w-full rounded-lg"
        preload="metadata"
      >
        您的浏览器不支持视频播放
      </video>
    );
  }

  // Unknown URL format - show as link
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
      观看视频 →
    </a>
  );
}
