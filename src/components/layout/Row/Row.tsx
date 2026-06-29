import styles from "./Row.module.css";

interface RowProps {
  gap?: string;
  children: React.ReactNode;
}

export function Row({ gap = "var(--size-4)", children }: RowProps) {
  return (
    <div className={styles.row} style={{ gap }}>
      {children}
    </div>
  );
}
