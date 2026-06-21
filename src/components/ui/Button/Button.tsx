import Link from "next/link";
import styles from "./Button.module.css";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export function Button({ href, onClick, children }: ButtonProps) {
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.arrow} aria-hidden="true">→</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={styles.button}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {content}
    </button>
  );
}
