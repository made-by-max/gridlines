import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import styles from "./PageShell.module.css";

interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className={styles.shell}>
      <Nav />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
