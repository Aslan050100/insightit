"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Desktop menu item with sub-items: opens on hover, click and keyboard. */
export function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string; active: boolean }[];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const active = items.some((item) => item.active);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      // Touch also emulates hover; there the button alone opens the list.
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={(e) => {
          // With a mouse the list is already open from hover: a click must not close it.
          const byMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen(byMouse ? true : !open);
        }}
        className={cn(
          "flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium leading-tight outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/60",
          active || open ? "text-text" : "text-text-muted hover:text-text",
        )}
      >
        {label}
        <ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {/* Always in the HTML, so search engines see the links. */}
      <div id={listId} className={cn("absolute left-0 top-full z-10 pt-2", !open && "hidden")}>
        <ul className="min-w-44 rounded-2xl border border-line-strong bg-surface-1 p-2 shadow-xl">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-xl px-4 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/60",
                  item.active
                    ? "bg-surface-2 text-text"
                    : "text-text-muted hover:bg-surface-2/60 hover:text-text",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
