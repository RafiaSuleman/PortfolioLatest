"use client";

import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { name: "Home", path: "#home" },
  { name: "Projects", path: "#projects" },
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Contact", path: "#contact" },
];

export default function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[color:var(--portfolio-border)] text-[color:var(--portfolio-accent)] hover:bg-[var(--portfolio-surface)] motion-safe:transition-colors"
      >
        <CiMenuFries aria-hidden="true" className="h-6 w-6" />
      </SheetTrigger>

      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="flex w-[85vw] flex-col overflow-y-auto border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)] px-6 pb-8 pt-16 text-[color:var(--portfolio-text)] sm:max-w-sm"
      >
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>

        <SheetClose asChild>
          <Link
            href="#home"
            aria-label="Rafia Khurshid, home"
            className="self-start rounded-sm text-3xl font-bold tracking-tight"
          >
            Rafia<span className="text-color">.</span>
          </Link>
        </SheetClose>

        <nav
          aria-label="Mobile navigation"
          className="mt-6 border-t border-[color:var(--portfolio-border)] pt-4"
        >
          <ul className="flex flex-col gap-1">
            {links.map(({ name, path }) => (
              <li key={path}>
                <SheetClose asChild>
                  <Link
                    href={path}
                    className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-[color:var(--portfolio-muted)] hover:bg-[var(--portfolio-surface)] hover:text-[color:var(--portfolio-accent)] focus-visible:text-[color:var(--portfolio-accent)] motion-safe:transition-colors"
                  >
                    {name}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}