import Link from "next/link";
import styles from "./header.module.css";

import Logo from "@/components/shared/logo/logo";
import Button from "@/components/shared/button/button";
import Avatar from '@/components/shared/avatar/avatar'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.header__top} flex-between-container`}>
        <section>
          <Logo />
        </section>

        <section>
          <Button
            iconLeft="solar:minimalistic-magnifier-linear"
            variant="transparent"
            disabled
          />
          <Button iconLeft="solar:bell-linear" variant="transparent" disabled />

          <Avatar firstName="Andrii" lastName="Komiakov" />
        </section>
      </div>

      <div className="header__bottom"></div>
    </header>
  );
}
