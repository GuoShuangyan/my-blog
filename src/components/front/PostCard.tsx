"use client";

import Link from "next/link";

interface Tag {
  id: number;
  name: string;
  slug: string;
}

interface PostCardProps {
  post: {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string;
    type: string;
    content: string;
    tags: Tag[];
    createdAt: string;
  };
  mode: string;
  typeName: string;
}

function getYouTubeThumbnail(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  if (match) return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`;
  return null;
}

function isLocalVideo(url: string): boolean {
  return url.startsWith("/api/uploads/") || url.startsWith("/uploads/") || url.match(/\.(mp4|webm|ogg|mov)$/i) !== null;
}

export function PostCard({ post, mode, typeName }: PostCardProps) {
  const isVideoMode = mode === "video";
  const isImageMode = mode === "image";

  const videoThumbnail = isVideoMode && !post.coverImage && post.content
    ? getYouTubeThumbnail(post.content)
    : null;

  const showLocalVideo = isVideoMode && !post.coverImage && !videoThumbnail && post.content && isLocalVideo(post.content);

  const showImageContent = isImageMode && !post.coverImage && post.content;

  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-brown/5">
        {post.coverImage && (
          <div className="overflow-hidden relative">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {isVideoMode && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg ml-1">▶</span>
                </div>
              </div>
            )}
          </div>
        )}
        {videoThumbnail && (
          <div className="overflow-hidden relative">
            <img
              src={videoThumbnail}
              alt={post.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                <span className="text-white text-lg ml-1">▶</span>
              </div>
            </div>
          </div>
        )}
        {showLocalVideo && (
          <div className="overflow-hidden relative">
            <video
              src={post.content}
              className="w-full h-48 object-cover"
              preload="metadata"
              muted
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                <span className="text-white text-lg ml-1">▶</span>
              </div>
            </div>
          </div>
        )}
        {showImageContent && (
          <div className="overflow-hidden">
            <img
              src={post.content}
              alt={post.title}
              className="w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-brown/5 text-brown-light">
              {typeName}
            </span>
            <time className="text-xs text-brown-light">
              {new Date(post.createdAt).toLocaleDateString("zh-CN")}
            </time>
          </div>
          <h2 className="font-bold text-brown group-hover:text-gold transition-colors mb-2">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="text-sm text-brown-light line-clamp-3">{post.excerpt}</p>
          )}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {post.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="text-xs px-2 py-0.5 bg-gold/10 text-brown-light rounded-full"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
