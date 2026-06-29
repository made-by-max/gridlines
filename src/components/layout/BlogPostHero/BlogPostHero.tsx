import { Tag } from "@/components/ui/Tag";
import type { BlogFrontmatter } from "@/types/content";
import styles from "./BlogPostHero.module.css";

interface BlogPostHeroProps {
  frontmatter: Pick<BlogFrontmatter, "title" | "intro" | "tags" | "publishDate" | "image">;
}

export function BlogPostHero({ frontmatter }: BlogPostHeroProps) {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>{frontmatter.title}</h1>
      {frontmatter.intro && <p className={styles.summary}>{frontmatter.intro}</p>}
      <div className={styles.meta}>
        <span className={styles.date}>{frontmatter.publishDate}</span>
        {frontmatter.tags.length > 0 && (
          <div className={styles.tags}>
            {frontmatter.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>
      {frontmatter.image && (
        <div className={styles.imageWrapper}>
          <img src={frontmatter.image} alt={frontmatter.title} className={styles.image} />
        </div>
      )}
    </div>
  );
}
