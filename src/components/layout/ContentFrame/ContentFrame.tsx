import styles from "./ContentFrame.module.css";

interface ContentFrameProps {
  gutterWidth?: string;
  children: React.ReactNode;
}

export function ContentFrame({
  gutterWidth = "var(--size-10)",
  children,
}: ContentFrameProps) {
  return (
    <div
      className={styles.contentFrame}
      style={{ "--gutter-width": gutterWidth } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
