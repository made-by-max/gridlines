import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { BlogFrontmatter } from "@/types/content";
import styles from "./BlogPostCard.module.css";

interface BlogPostCardProps {
  post: Pick<BlogFrontmatter, "title" | "description" | "tags" | "slug" | "publishDate" | "image">;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  const href = `/blog/${post.slug}`;

  return (
    <article className={styles.card}>
      {/* image slot: not rendered now, but JSX structure is in place for when
          post.image is used — add an <Image> block here when needed */}
      <h2 className={styles.titleRow}>
        <Link href={href} className={styles.title}>
          {post.title}
        </Link>
      </h2>
      {post.description && <p className={styles.summary}>{post.description}</p>}
      {post.tags.length > 0 && (
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
      <time className={styles.date} dateTime={post.publishDate}>
        {post.publishDate}
      </time>
    </article>
  );
}
