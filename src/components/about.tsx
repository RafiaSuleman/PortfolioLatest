const highlights = [
  {
    title: "Frontend",
    description: "Next.js, React, JavaScript & Tailwind CSS",
  },
  {
    title: "Backend",
    description: "Node.js, Prisma, MongoDB & Sanity",
  },
  {
    title: "AWS",
    description: "EC2, S3, EBS, ALB & Security Groups",
  },
  {
    title: "Focus",
    description: "Modern, responsive & user-friendly websites",
  },
];

export default function About() {
  return (
    <div className="container mx-auto px-5 sm:px-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About me
        </h2>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card space-y-4 rounded-2xl p-6 text-base leading-relaxed text-[color:var(--portfolio-muted)] sm:p-8">
          <p>
            I&apos;m a Full-Stack Web Developer focused on creating modern,
            responsive and user-friendly websites using Next.js and modern web
            technologies.
          </p>

          <p>
            I also have hands-on experience with AWS cloud infrastructure through
            practical projects and training, including EC2, S3, EBS, ALB and
            Linux-based deployment.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map(({ title, description }) => (
            <div key={title} className="glass-card rounded-2xl p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[color:var(--portfolio-accent)]">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[color:var(--portfolio-muted)]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}