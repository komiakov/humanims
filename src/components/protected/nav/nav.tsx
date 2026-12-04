"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

import styles from "./nav.module.css";

import Button from "@/components/shared/button/button";

const links = [
  { label: "Overview", href: "/overview", icon: "solar:widget-5-linear" },
  { label: "Databases", href: "/databases", icon: "solar:database-linear" },
  { label: "Reports", href: "/reports", icon: "solar:pie-chart-2-linear" },
] as const;

export default function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const activeLink = nav.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
    indicator.hidden = !activeLink;
    if (!activeLink) return;

    const updateIndicator = () => {
      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    };

    updateIndicator();

    const observer = new ResizeObserver(updateIndicator);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav ref={navRef} className={styles.nav}>
      {links.map(({ label, href, icon }) => (
        <Button
          key={href}
          href={href}
          label={label}
          variant="transparent"
          iconLeft={icon}
          active={pathname === href}
        />
      ))}
      <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" hidden />
    </nav>
  );
}
