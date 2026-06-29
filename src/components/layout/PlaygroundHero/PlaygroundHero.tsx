import type { ReactNode } from "react";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import type { PlaygroundFrontmatter } from "@/types/content";
import styles from "./PlaygroundHero.module.css";

export type HeroAction = {
  label: string;
  href: string;
  iconBefore?: ReactNode;
  iconAfter?: ReactNode;
};

interface PlaygroundHeroProps {
  frontmatter: Pick<PlaygroundFrontmatter, "title" | "intro" | "tags" | "image">;
  techStack: { icon: ReactNode; label: string }[];
  actions: HeroAction[];
}

export function PlaygroundHero({ frontmatter, techStack, actions }: PlaygroundHeroProps) {
  return (
    <div className={styles.hero}>
      {/* Left column: metadata and actions */}
      <div className={styles.left}>
        {frontmatter.tags.length > 0 && (
          <div className={styles.tags}>
            {frontmatter.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
        <h1 className={styles.title}>{frontmatter.title}</h1>
        {frontmatter.intro && (
          <p className={styles.summary}>{frontmatter.intro}</p>
        )}
        {actions.length > 0 && (
          <div className={styles.actions}>
            {actions.map((action) => (
              <Button key={action.href} href={action.href}>
                {action.iconBefore && (
                  <span className={styles.actionIcon} aria-hidden="true">
                    {action.iconBefore}
                  </span>
                )}
                {action.label}
                {action.iconAfter && (
                  <span className={styles.actionIcon} aria-hidden="true">
                    {action.iconAfter}
                  </span>
                )}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Right column: image and tech stack */}
      <div className={styles.right}>
        {frontmatter.image && (
          <div className={styles.imageWrapper}>
            <img
              src={frontmatter.image}
              alt={frontmatter.title}
              className={styles.image}
            />
          </div>
        )}
        {techStack.length > 0 && (
          <div className={styles.techStack}>
            {techStack.map((item) => (
              <div key={item.label} className={styles.techItem}>
                <span className={styles.techIcon} aria-hidden="true">
                  {item.icon}
                </span>
                <span className={styles.techLabel}>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
