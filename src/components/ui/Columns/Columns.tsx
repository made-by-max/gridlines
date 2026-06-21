import React from "react";
import styles from "./Columns.module.css";

interface ColumnsProps {
  widths: string[];
  sticky?: "left" | "right" | "none";
  gap?: string;
  children: React.ReactNode;
}

export function Columns({
  widths,
  sticky = "none",
  gap = "var(--size-6)",
  children,
}: ColumnsProps) {
  const childArray = React.Children.toArray(children);

  return (
    <div
      className={styles.columns}
      style={
        {
          "--column-widths": widths.join(" "),
          gap,
        } as React.CSSProperties
      }
    >
      {childArray.map((child, index) => {
        const isSticky =
          (sticky === "left" && index === 0) ||
          (sticky === "right" && index === childArray.length - 1);
        return (
          <div
            key={index}
            className={isSticky ? styles.stickyCol : styles.col}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}
