import Link from "next/link";
import styles from "./header.module.css";

import Logo from "@/components/shared/logo/logo";
import Button from "@/components/shared/button/button";
import Avatar from "@/components/shared/avatar/avatar";
import Nav from "@/components/protected/nav/nav";
import Dropdown from "@/components/shared/dropdown/dropdown";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.header__top} flex-between-container`}>
        <section>
          <Logo />
        </section>

        <div className={styles.header__topNav}>
          <Nav />
        </div>

        <section>
          <Button
            iconLeft="solar:minimalistic-magnifier-linear"
            variant="transparent"
            disabled
          />
          <Button iconLeft="solar:bell-linear" variant="transparent" disabled />

          <Dropdown
            trigger={<Avatar firstName="Andrii" lastName="Komiakov" />}
            triggerLabel="Account menu"
          >
            <div className={styles["user-menu"]}>
              <div className={styles["user-menu__info"]}>
                <span className={`${styles["user-menu__info__label"]} ft-label`}>SIGNED IN AS</span>
                <span className={`${styles["user-menu__info__name"]} ft-h4`}>Andrii KOMIAKOV</span>
                <span className={`${styles["user-menu__info__email"]} ft-label`}>andrii.komiakov@icloud.com</span>
              </div>
              <hr />
              <Button
                label="Settings"
                variant="transparent"
                iconLeft="solar:settings-linear"
                small
                disabled
              />
              <Button
                label="License"
                variant="transparent"
                iconLeft="solar:ticket-linear"
                small
                disabled
              />
              <hr />
              <Button
                label="Documentation"
                variant="transparent"
                iconLeft="solar:notebook-2-linear"
                small
                disabled
              />
              <Button
                label="Support"
                variant="transparent"
                iconLeft="solar:chat-square-question-mark-linear"
                small
                disabled
              />
              <hr />
              <Button
                label="Log Out"
                variant="danger"
                iconLeft="solar:logout-linear"
                small
                disabled
              />
            </div>
          </Dropdown>
        </section>
      </div>

      <div className={styles.header__bottom}>
        <Nav />
      </div>
    </header>
  );
}
