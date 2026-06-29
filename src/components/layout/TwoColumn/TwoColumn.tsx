import React from "react";
import styles from "./TwoColumn.module.css";

interface TwoColumnProps {
  sticky?: "left" | "right" | "none";
  children: React.ReactNode;
}

export function TwoColumn({ sticky = "none", children }: TwoColumnProps) {
  const childArray = React.Children.toArray(children);

  return (
    <div className={styles.twoColumn}>
      {childArray.map((child, index) => {
        const isSticky =
          (sticky === "left" && index === 0) ||
          (sticky === "right" && index === childArray.length - 1);
        return (
          <div key={index} className={isSticky ? styles.stickyCol : styles.col}>
            {child}
          </div>
        );
      })}
    </div>
  );
}
