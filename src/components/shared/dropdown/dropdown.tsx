"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./dropdown.module.css";

type DropdownProps = {
  trigger: ReactNode;
  children: ReactNode;
  triggerLabel?: string;
  disabled?: boolean;
  triggerClassName?: string;
  panelClassName?: string;
};

const viewportPadding = 8;

export default function Dropdown({
  trigger,
  children,
  triggerLabel,
  disabled = false,
  triggerClassName,
  panelClassName,
}: DropdownProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const expanded = open && !disabled;

  useEffect(() => {
    if (!expanded) return;

    const closeIfOutside = (event: Event) => {
      const root = rootRef.current;
      if (root && !event.composedPath().includes(root)) setOpen(false);
    };

    document.addEventListener("pointerdown", closeIfOutside, true);
    document.addEventListener("focusin", closeIfOutside, true);

    return () => {
      document.removeEventListener("pointerdown", closeIfOutside, true);
      document.removeEventListener("focusin", closeIfOutside, true);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!expanded || !root || !panel) return;

    const updatePosition = () => {
      const anchor = root.getBoundingClientRect();
      const viewport = document.documentElement;
      const { direction, rowGap } = getComputedStyle(root);
      const gap = Number.parseFloat(rowGap) || 0;
      const above = anchor.top - gap - viewportPadding;
      const below = viewport.clientHeight - anchor.bottom - gap - viewportPadding;
      const panelHeight = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
      const top = panelHeight > below && above > below;

      panel.dataset.side = top ? "top" : "bottom";
      panel.style.maxHeight = `${Math.max(0, top ? above : below)}px`;

      const panelWidth = panel.getBoundingClientRect().width;
      const rightAlignedLeft = anchor.right - panelWidth;
      const [start, end] = direction === "rtl"
        ? [rightAlignedLeft, anchor.left]
        : [anchor.left, rightAlignedLeft];
      const rightLimit = viewport.clientWidth - panelWidth - viewportPadding;
      const fits = (left: number) => left >= viewportPadding && left <= rightLimit;
      const alignedLeft = fits(start) || !fits(end) ? start : end;
      const left = Math.max(viewportPadding, Math.min(alignedLeft, rightLimit));
      panel.style.left = `${left - anchor.left}px`;

      const arrowInset = Math.min(12, panelWidth / 2);
      const triggerCenter = anchor.left + anchor.width / 2;
      const arrowLeft = Math.max(left + arrowInset, Math.min(triggerCenter, left + panelWidth - arrowInset));
      root.style.setProperty("--dropdown-arrow-left", `${arrowLeft - anchor.left}px`);
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);
    observer.observe(root);
    observer.observe(panel);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [expanded]);

  const closeAndFocus = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={styles.dropdown}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented || !expanded) return;
        event.preventDefault();
        event.stopPropagation();
        closeAndFocus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={[styles.trigger, triggerClassName].filter(Boolean).join(" ")}
        aria-label={triggerLabel}
        aria-controls={panelId}
        aria-expanded={expanded}
        disabled={disabled}
        onClick={(event) => {
          event.currentTarget.focus();
          setOpen((value) => !value);
        }}
      >
        {trigger}
      </button>
      <div
        ref={panelRef}
        id={panelId}
        className={[styles.panel, panelClassName].filter(Boolean).join(" ")}
        hidden={!expanded}
        onClick={(event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const dismiss = target.closest("[data-dropdown-close]");
          if (dismiss?.closest("[data-dropdown-panel]") === event.currentTarget) {
            closeAndFocus();
          }
        }}
        data-dropdown-panel
      >
        {children}
      </div>
      {expanded && <span className={styles.arrow} aria-hidden="true" />}
    </div>
  );
}
