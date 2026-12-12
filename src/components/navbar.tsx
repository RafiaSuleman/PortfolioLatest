import Link from "next/link";

const links = [
  { name: "Home", path: "#home" },
  { name: "Projects", path: "#projects" },
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Contact", path: "#contact" },
];

export default function Navbar() {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 xl:gap-x-8">
        {links.map(({ name, path }) => (
          <li key={path}>
            <Link
              href={path}
              className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[color:var(--portfolio-muted)] hover:text-[color:var(--portfolio-accent)] focus-visible:text-[color:var(--portfolio-accent)] motion-safe:transition-colors"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}