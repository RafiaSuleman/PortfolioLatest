const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Prisma", "MongoDB", "Sanity", "API Integration"],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS EC2", "ALB", "S3", "EBS", "Security Groups", "Linux", "Apache"],
  },
];

export default function Skills() {
  return (
    <div className="container mx-auto px-5 sm:px-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Skills
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--portfolio-muted)] sm:text-base">
          Technologies I use to build web apps, integrate APIs, and deploy on AWS.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="glass-card rounded-2xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-[color:var(--portfolio-accent)]">
              {title}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)] px-3 py-1.5 text-sm text-[color:var(--portfolio-muted)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}