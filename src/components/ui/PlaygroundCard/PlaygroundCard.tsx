import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { PlaygroundFrontmatter } from "@/types/content";
import styles from "./PlaygroundCard.module.css";

interface PlaygroundCardProps {
  playground: Pick<PlaygroundFrontmatter, "title" | "description" | "image" | "tags" | "slug">;
}

export function PlaygroundCard({ playground }: PlaygroundCardProps) {
  const href = `/playground/${playground.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        {playground.image ? (
          <Image
            src={playground.image}
            alt={playground.title}
            fill
            className={styles.thumbImg}
          />
        ) : (
          <div className={styles.thumbPlaceholder} />
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <Link href={href} className={styles.title}>
            {playground.title}
          </Link>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </div>
        {playground.description && (
          <p className={styles.summary}>{playground.description}</p>
        )}
        {playground.tags.length > 0 && (
          <div className={styles.tags}>
            {playground.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
