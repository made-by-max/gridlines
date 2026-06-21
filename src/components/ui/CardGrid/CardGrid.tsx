import styles from "./CardGrid.module.css";

interface CardGridProps {
  minItemWidth: string;
  gap?: string;
  children: React.ReactNode;
}

export function CardGrid({
  minItemWidth,
  gap = "var(--size-4)",
  children,
}: CardGridProps) {
  return (
    <div
      className={styles.cardGrid}
      style={
        {
          "--min-item-width": minItemWidth,
          gap,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
