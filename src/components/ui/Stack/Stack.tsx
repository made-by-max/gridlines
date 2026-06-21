import styles from "./Stack.module.css";

interface StackProps {
  gap?: string;
  children: React.ReactNode;
}

export function Stack({ gap = "var(--size-4)", children }: StackProps) {
  return (
    <div className={styles.stack} style={{ gap }}>
      {children}
    </div>
  );
}
