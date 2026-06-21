import Link from "next/link";
import styles from "./NavCell.module.css";

interface NavCellProps {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}

export function NavCell({ href, active = false, children }: NavCellProps) {
  return (
    <Link
      href={href}
      className={[styles.cell, active ? styles.active : ""].filter(Boolean).join(" ")}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
