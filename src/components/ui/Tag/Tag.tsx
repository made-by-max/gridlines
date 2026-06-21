import styles from "./Tag.module.css";

interface TagProps {
  showDot?: boolean;
  children: React.ReactNode;
}

export function Tag({ showDot = false, children }: TagProps) {
  return (
    <span className={styles.tag}>
      {showDot && <span className={styles.dot} aria-hidden="true" />}
      <span className={styles.label}>{children}</span>
    </span>
  );
}
