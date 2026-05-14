import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <article className="prose prose-lg max-w-none prose-headings:text-brown prose-p:text-brown-light prose-a:text-gold prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-blockquote:border-gold prose-blockquote:text-brown-light">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{content}</ReactMarkdown>
    </article>
  );
}
