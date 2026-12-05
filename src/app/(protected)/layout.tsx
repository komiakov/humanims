import type { ReactNode } from "react";
import Header from "@/components/protected/header/header";
import styles from "./layout.module.css";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <span className={styles.bodyScope} hidden />
      <div className={styles["all-page"]}>
        <Header />
        <main>
          {children}
        </main>
      </div>
    </>
  );
}
