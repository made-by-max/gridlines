import styles from "./OneColumn.module.css";

interface OneColumnProps {
  children: React.ReactNode;
}

export function OneColumn({ children }: OneColumnProps) {
  return <div className={styles.oneColumn}>{children}</div>;
}
