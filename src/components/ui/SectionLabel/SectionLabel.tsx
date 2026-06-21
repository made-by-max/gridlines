import styles from "./SectionLabel.module.css";

interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className={styles.sectionLabel}>
      <span className={styles.text}>{children}</span>
      <span className={styles.accent} aria-hidden="true" />
    </div>
  );
}
