import type { ReactNode } from "react";
import styles from "./page-header.module.css";

type PageHeaderProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.copy}>
        <h1 className="ft-h2">{title}</h1>
        <p className={`${styles.description} ft-label`}>{description}</p>
      </div>
      {action}
    </div>
  );
}
