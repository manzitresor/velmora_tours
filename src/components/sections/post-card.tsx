import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { formatDate, type Post } from "@/content/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex flex-col gap-2">
      <Photo
        src={post.image}
        alt={post.alt}
        tone={post.tone}
        label="Photo"
        sizes="(min-width:768px) 45vw, 100vw"
        className="zoom mb-2 aspect-4/3"
      />
      <p className="text-slate text-[15px]">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.category}
      </p>
      <h3 className="text-2xl leading-snug font-normal">
        <Link href={`/journal/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="text-slate">{post.excerpt}</p>
    </article>
  );
}
