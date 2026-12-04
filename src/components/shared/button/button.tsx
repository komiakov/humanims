import Link from "next/link";
import type { ComponentProps } from "react";

import styles from "./button.module.css";
import Icon from "../icon/icon";

type IconName = ComponentProps<typeof Icon>["name"];

type ButtonProps = {
  href?: string;
  label?: string;
  iconLeft?: IconName;
  iconRight?: IconName;
  variant?: "primary" | "transparent" | "danger";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  active?: boolean;
  small?: boolean;
  className?: string;
};

export default function Button({
  href,
  label,
  iconLeft,
  iconRight,
  className,
  variant = "primary",
  type = "button",
  disabled = false,
  loading = false,
  active = false,
  small = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = [
    className,
    styles.button,
    styles[variant],
    active && styles.active,
    label && styles["button--with-label"],
    label && iconLeft && styles["button--with-left-icon"],
    disabled && styles["button--disabled"],
    small && styles["button--small"],
  ]
    .filter(Boolean)
    .join(" ");

  if (isDisabled) {
    return (
      <span className={classes}>
        {iconLeft && <Icon className={styles.button__icon} name={iconLeft} />}

        {label && (
          <span className={`${styles.button__label} ft-button`}>{label}</span>
        )}
      </span>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} aria-current={active ? "page" : undefined}>
        {iconLeft && <Icon className={styles.button__icon} name={iconLeft} />}

        {label && (
          <span className={`${styles.button__label} ft-button`}>{label}</span>
        )}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
    >
      {iconLeft && <Icon className={styles.button__icon} name={iconLeft} />}

      {label && (
        <span className={`${styles.button__label} ft-button`}>{label}</span>
      )}
    </button>
  );
}
