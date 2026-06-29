import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import type { CaseStudyFrontmatter } from "@/types/content";
import styles from "./CaseStudyCard.module.css";

interface CaseStudyCardProps {
  caseStudy: Pick<CaseStudyFrontmatter, "title" | "description" | "image" | "tags" | "slug">;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const href = `/work/${caseStudy.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.inner}>
        <div className={styles.info}>
          {caseStudy.tags.length > 0 && (
            <div className={styles.tags}>
              {caseStudy.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
          <div className={styles.titleBlock}>
            <h2 className={styles.title}>{caseStudy.title}</h2>
          </div>
          {caseStudy.description && (
            <div className={styles.descBlock}>
              <p className={styles.desc}>{caseStudy.description}</p>
            </div>
          )}
          <Button href={href}>View case study</Button>
        </div>
        <div className={styles.thumb}>
          <div className={styles.figure}>
            <div className={styles.window}>
              {caseStudy.image && (
                <Image
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  fill
                  className={styles.thumbImg}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
