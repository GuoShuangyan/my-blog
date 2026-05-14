"use client";

import Link from "next/link";

interface Tag {
  id: number;
  name: string;
  slug: string;
}

interface ContentType {
  id: number;
  name: string;
  slug: string;
}

interface FilterBarProps {
  tags: Tag[];
  contentTypes: ContentType[];
  activeType?: string;
  activeTag?: string;
}

export function FilterBar({ tags, contentTypes, activeType, activeTag }: FilterBarProps) {
  return (
    <div className="mb-8 space-y-3">
      <div className="flex flex-wrap gap-2">
        <Link
          href="/"
          className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
            !activeType
              ? "bg-brown text-cream"
              : "bg-brown/5 text-brown-light hover:bg-brown/10"
          }`}
        >
          全部
        </Link>
        {contentTypes.map((ct) => (
          <Link
            key={ct.id}
            href={`/?type=${ct.slug}`}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              activeType === ct.slug
                ? "bg-brown text-cream"
                : "bg-brown/5 text-brown-light hover:bg-brown/10"
            }`}
          >
            {ct.name}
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
