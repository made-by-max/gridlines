import styles from "./Text.module.css";

interface TextProps {
  children: React.ReactNode;
}

export function Text({ children }: TextProps) {
  return <div className={styles.text}>{children}</div>;
}
