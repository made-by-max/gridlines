"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavCell } from "@/components/ui/NavCell";
import styles from "./Nav.module.css";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className={styles.navContainer}>
      <div className={styles.nav}>
        <div className={styles.home}>
          <Link href="/" className={styles.brand}>
            Max Taylor
          </Link>
        </div>
        <div className={styles.cells}>
          {NAV_LINKS.map(({ href, label }) => (
            <NavCell key={href} href={href} active={pathname.startsWith(href)}>
              {label}
            </NavCell>
          ))}
        </div>
      </div>
    </header>
  );
}
