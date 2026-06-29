import { Tag } from "@/components/ui/Tag";
import type { CaseStudyFrontmatter } from "@/types/content";
import styles from "./CaseStudyHero.module.css";

interface CaseStudyHeroProps {
  frontmatter: Pick<CaseStudyFrontmatter, "title" | "intro" | "tags" | "image">;
}

export function CaseStudyHero({ frontmatter }: CaseStudyHeroProps) {
  return (
    <div className={styles.hero}>
      {frontmatter.tags.length > 0 && (
        <div className={styles.tags}>
          {frontmatter.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
      <h1 className={styles.title}>{frontmatter.title}</h1>
      {frontmatter.intro && <p className={styles.summary}>{frontmatter.intro}</p>}
      {frontmatter.image && (
        <div className={styles.imageWrapper}>
          <img src={frontmatter.image} alt={frontmatter.title} className={styles.image} />
        </div>
      )}
    </div>
  );
}
