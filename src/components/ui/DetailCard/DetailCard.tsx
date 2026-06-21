import styles from "./DetailCard.module.css";

interface DetailCardProps {
  eyebrow: string;
  displayText: string;
}

export function DetailCard({ eyebrow, displayText }: DetailCardProps) {
  return (
    <div className={styles.detailCard}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <span className={styles.displayText}>{displayText}</span>
    </div>
  );
}
