import Link from "next/link";
import Navbar from "./navbar";
import MobileNav from "./ui/mobilenav";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)]">
      <div className="container mx-auto flex h-20 items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="#home"
          aria-label="Rafia Khurshid, home"
          className="inline-flex min-h-11 items-center rounded-sm text-2xl font-bold tracking-tight text-[color:var(--portfolio-text)] sm:text-3xl"
        >
          Rafia<span className="text-color">.</span>
        </Link>

        <div className="hidden items-center gap-8 xl:flex">
          <Navbar />

          <Link
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-xl border border-[color:var(--portfolio-accent)] px-5 text-sm font-semibold text-[color:var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)] hover:text-[color:var(--portfolio-bg)] motion-safe:transition-colors"
          >
            Hire Me
          </Link>
        </div>

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}