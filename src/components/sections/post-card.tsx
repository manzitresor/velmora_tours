import Link from "next/link";
import { ArrowDot } from "@/components/ui/pill-link";
import { Photo } from "@/components/ui/photo";
import { formatDate, type Post } from "@/content/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex flex-col gap-4">
      <Photo
        src={post.image}
        alt={post.alt}
        tone={post.tone}
        label="Photo"
        sizes="(min-width:768px) 45vw, 100vw"
        className="aspect-16/9 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
      />
      <p className="text-saddle text-sm">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.category}
      </p>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl leading-snug md:text-[1.75rem]">
          <Link href={`/journal/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <ArrowDot />
      </div>
      <p className="text-slate">{post.excerpt}</p>
    </article>
  );
}
