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
  variant?: "primary" | "transparent";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
};

export default function Button({
  href,
  label,
  iconLeft,
  iconRight,
  variant = "primary",
  type = "button",
  disabled = false,
  loading = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const className = [
    styles.button,
    styles[variant],
    label && styles["button--with-label"],
    label && iconLeft && styles["button--with-left-icon"],
    disabled && styles["button--disabled"],
  ]
    .filter(Boolean)
    .join(" ");

  if (isDisabled) {
    return (
      <span className={className}>
        {iconLeft && <Icon className={styles.button__icon} name={iconLeft} />}

        {label && (
          <span className={`${styles.button__label} ft-button`}>{label}</span>
        )}
      </span>
    );
  }

  if (href) {
    return (
      <Link href={href} className={className}>
        {iconLeft && <Icon className={styles.button__icon} name={iconLeft} />}

        {label && (
          <span className={`${styles.button__label} ft-button`}>{label}</span>
        )}
      </Link>
    );
  } else {
  }

  return (
    <button
      className={className}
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
