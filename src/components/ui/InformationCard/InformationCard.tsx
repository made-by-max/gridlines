import styles from "./InformationCard.module.css";

interface InformationCardProps {
  eyebrow?: string;
  body: string;
}

export function InformationCard({ eyebrow, body }: InformationCardProps) {
  return (
    <div className={styles.card}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <p className={styles.body}>{body}</p>
    </div>
  );
}
