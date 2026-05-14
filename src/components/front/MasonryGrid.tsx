"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { PostCard } from "./PostCard";

interface Tag {
  id: number;
  name: string;
  slug: string;
}

interface ContentType {
  id: number;
  name: string;
  slug: string;
  mode: string;
}

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  type: string;
  content: string;
  tags: Tag[];
  createdAt: string;
}

interface MasonryGridProps {
  posts: Post[];
  contentTypes: ContentType[];
}

export function MasonryGrid({ posts: initialPosts, contentTypes }: MasonryGridProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialPosts.length === 20);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPosts(initialPosts);
    setPage(1);
    setHasMore(initialPosts.length === 20);
  }, [initialPosts]);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    const nextPage = page + 1;
    const params = new URLSearchParams(window.location.search);
    params.set("page", String(nextPage));
    params.set("limit", "20");

    const res = await fetch(`/api/posts?${params.toString()}`);
    const data = await res.json();

    if (data.posts.length < 20) setHasMore(false);
    setPosts((prev) => [...prev, ...data.posts]);
    setPage(nextPage);
    setLoading(false);
  }, [loading, hasMore, page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  const modeMap: Record<string, string> = {};
  const nameMap: Record<string, string> = {};
  for (const ct of contentTypes) {
    modeMap[ct.slug] = ct.mode;
    nameMap[ct.slug] = ct.name;
  }

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="break-inside-avoid">
            <PostCard post={post} mode={modeMap[post.type] || "article"} typeName={nameMap[post.type] || post.type} />
          </div>
        ))}
      </div>
      {posts.length === 0 && (
        <p className="text-center text-brown-light py-16">暂无内容</p>
      )}
      <div ref={observerRef} className="h-10 mt-4">
        {loading && (
          <p className="text-center text-brown-light text-sm">加载中...</p>
        )}
      </div>
    </>
  );
}
