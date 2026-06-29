import styles from "./Section.module.css";

interface SectionProps {
  label: string;
  hasGutter?: boolean;
  accentColor?: string;
  children: React.ReactNode;
}

export function Section({ label, hasGutter = true, accentColor, children }: SectionProps) {
  return (
    <section className={[styles.section, !hasGutter && styles.noGutter].filter(Boolean).join(" ")}>
      {hasGutter && (
        <div className={styles.gutter}>
          <span
            className={styles.accentMark}
            aria-hidden="true"
            style={accentColor ? ({ "--mark-color": accentColor } as React.CSSProperties) : undefined}
          />
          <div className={styles.gutterInner}>
            <span className={styles.label}>{label}</span>
          </div>
        </div>
      )}
      <div className={styles.content}>{children}</div>
    </section>
  );
}
