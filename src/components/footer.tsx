import Link from "next/link";

const footerLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)]">
      <div className="container mx-auto px-5 py-8 sm:px-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <Link
            href="#home"
            aria-label="Rafia Khurshid, home"
            className="inline-flex min-h-11 items-center rounded-sm text-2xl font-bold tracking-tight text-[color:var(--portfolio-text)]"
          >
            Rafia<span className="text-color">.</span>
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:gap-x-7">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[color:var(--portfolio-muted)] hover:text-[color:var(--portfolio-accent)] focus-visible:text-[color:var(--portfolio-accent)] motion-safe:transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-5 border-t border-[color:var(--portfolio-border)] pt-5 text-center text-sm text-[color:var(--portfolio-muted)] md:text-left">
          © {new Date().getFullYear()} Rafia Khurshid. All rights reserved.
        </p>
      </div>
    </footer>
  );
}