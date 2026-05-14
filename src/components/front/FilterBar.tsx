"use client";

import Link from "next/link";

interface Tag {
  id: number;
  name: string;
  slug: string;
}

interface FilterBarProps {
  tags: Tag[];
  activeType?: string;
  activeTag?: string;
}

const typeFilters = [
  { value: "", label: "全部" },
  { value: "article", label: "文章" },
  { value: "link", label: "链接" },
  { value: "image", label: "图片" },
  { value: "video", label: "视频" },
];

export function FilterBar({ tags, activeType, activeTag }: FilterBarProps) {
  return (
    <div className="mb-8 space-y-3">
      <div className="flex flex-wrap gap-2">
        {typeFilters.map((filter) => (
          <Link
            key={filter.value}
            href={filter.value ? `/?type=${filter.value}` : "/"}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              (activeType || "") === filter.value
                ? "bg-brown text-cream"
                : "bg-brown/5 text-brown-light hover:bg-brown/10"
            }`}
          >
            {filter.label}
          </Link>
        ))}
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/?tag=${tag.slug}`}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                activeTag === tag.slug
                  ? "bg-gold text-white"
                  : "bg-gold/10 text-brown-light hover:bg-gold/20"
              }`}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
