const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Modern, responsive and user-friendly websites using Next.js, React, Tailwind CSS and backend technologies.",
  },
  {
    title: "AWS Cloud Deployment",
    description:
      "Practical AWS infrastructure setup using EC2, S3, EBS, ALB, Security Groups, Linux and Apache.",
  },
  {
    title: "E-Commerce Websites",
    description:
      "Responsive online stores with modern interfaces, product management and CMS integrations.",
  },
  {
    title: "Responsive Website Development",
    description:
      "Clean and responsive designs optimized for desktop, tablet and mobile devices.",
  },
];

export default function Service() {
  return (
    <div className="container mx-auto px-5 sm:px-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Services
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--portfolio-muted)] sm:text-base">
          I build modern websites and help set up reliable cloud infrastructure.
        </p>
      </header>

      <ul className="grid gap-6 md:grid-cols-2">
        {services.map(({ title, description }) => (
          <li key={title} className="glass-card rounded-2xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-[color:var(--portfolio-accent)] sm:text-xl">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[color:var(--portfolio-muted)] sm:text-base">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}