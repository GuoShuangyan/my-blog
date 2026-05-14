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
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-brown/5">
        {post.coverImage && (
          <div className="overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              post.type === "article" ? "bg-blue-50 text-blue-600" :
              post.type === "link" ? "bg-green-50 text-green-600" :
              post.type === "image" ? "bg-purple-50 text-purple-600" :
              "bg-red-50 text-red-600"
            }`}>
              {post.type === "article" ? "文章" :
               post.type === "link" ? "链接" :
               post.type === "image" ? "图片" : "视频"}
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
