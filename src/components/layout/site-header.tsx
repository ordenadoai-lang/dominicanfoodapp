"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utilities/cn";

const navItems = [
  { href: "/restaurants", label: "Find food" },
  { href: "/for-restaurants", label: "For restaurants" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Add a place" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-card/90 backdrop-blur-sm">
      <div className="page-shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex min-w-0 flex-col">
          <span className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            DominicanFood App
          </span>
          <span className="hidden text-xs text-muted-foreground sm:block">
            Dominican food, wherever you are.
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn(
          "border-t border-border bg-card md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <ul className="page-shell flex flex-col gap-1 py-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
