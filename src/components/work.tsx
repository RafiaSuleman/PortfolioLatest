"use client";

import Image from "next/image";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";

type Project = {
  category: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  live: string;
  github?: string;
};

const projects: Project[] = [
  {
    category: "AI Chatbot",
    title: "Relay Bot",
    description:
      "An AI chat app with streaming responses, four assistant personas, and syntax-highlighted code blocks with one-click copying.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Groq API",
      "OpenAI JavaScript SDK",
      "React Markdown",
      "Highlight.js",
      "Lucide React",
    ],
    image: "/assets/work/image.png",
    live: "https://relay-bot-rose.vercel.app/",
  },
  {
    category: "Full-Stack AI",
    title: "AI Content Generator",
    description:
      "A responsive dashboard for real-time AI writing, with a FastAPI backend, Groq integration, and PDF export.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Groq Cloud API",
      "Python",
      "FastAPI",
      "Uvicorn",
      "jsPDF",
    ],
    image: "/assets/work/aiwritter.png",
    live: "https://ai-content-writer-liart.vercel.app/",
    github: "https://github.com/RafiaSuleman/AIContentWriter",
  },
  {
    category: "MDX Blog",
    title: "TechHives",
    description: "A responsive blog platform with dynamic MDX posts.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "MDX"],
    image: "/assets/work/blogsection1.jpg",
    live: "https://final-blog-pink.vercel.app/",
  },
  {
    category: "E-Commerce",
    title: "GadgetGlide",
    description: "A responsive online store for browsing and shopping for electronics.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Sanity"],
    image: "/assets/work/gadgetglide.png",
    live: "https://gadget-glide.vercel.app",
    github: "https://github.com/RafiaSuleman/GadgetGlide",
  },
  {
    category: "Full-Stack AI",
    title: "AI Video Generation Studio",
    description:
      "Turns text prompts into three-shot storyboards and exports animated WebM clips from the browser.",
    stack: ["Next.js", "Tailwind CSS", "Groq Cloud API", "HTML5 Canvas", "MediaRecorder"],
    image: "/assets/work/ai-video-gen.PNG",
    live: "https://ai-video-generator-six-coral.vercel.app/",
    github: "https://github.com/RafiaSuleman/ai-video-generator",
  },
  {
    category: "E-Commerce",
    title: "Kitchen Utensils Store",
    description: "A responsive kitchenware storefront with an AI chatbot.",
    stack: ["Next.js", "Tailwind CSS", "Sanity", "GROQ"],
    image: "/assets/work/kitchenutinsils.png",
    live: "https://kitchen-utensils-store.vercel.app/",
  },
  {
    category: "Frontend",
    title: "Serene Beauty Parlour",
    description: "A beauty salon website for browsing services and booking appointments.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/assets/work/beautyporlor.jpg",
    live: "https://beautypolorapp.vercel.app/",
  },
  {
    category: "E-Commerce",
    title: "nextCommerce",
    description: "An online storefront with a responsive layout and a Sanity CMS integration.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Sanity"],
    image: "/assets/work/ecommerce.jpg",
    live: "https://e-commerce-platform-sage.vercel.app/",
  },
  {
    category: "Frontend",
    title: "Qariapp",
    description: "A Quran learning app with an easy-to-navigate interface and guidance.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/assets/work/qariapp.jpg",
    live: "https://quranic-guide-qariapp.vercel.app/",
  },
  {
    category: "Frontend",
    title: "Quranic Guide",
    description: "A website that makes Quranic learning accessible from home.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/assets/work/quranicguide.jpg",
    live: "https://quranic-guide-qariapp-26cewznsq-rafia-khurshids-projects.vercel.app/about",
  },
];

export default function Work() {
  return (
    <div className="container mx-auto px-5 sm:px-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Featured projects
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--portfolio-muted)] sm:text-base">
          Explore my AI apps, e-commerce sites, and frontend projects.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.live}
            className="glass-card group flex h-full flex-col rounded-2xl p-3 transition-colors hover:border-[color:var(--portfolio-accent)] focus-within:border-[color:var(--portfolio-accent)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)]">
              <Image
                src={project.image}
                alt={`${project.title} interface`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-5 sm:pb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--portfolio-accent)]">
                {project.category}
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[color:var(--portfolio-muted)]">
                {project.description}
              </p>

              <ul
                aria-label="Technologies"
                className="mb-5 mt-4 flex flex-wrap gap-2"
              >
                {project.stack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)] px-2.5 py-1 text-xs text-[color:var(--portfolio-muted)]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[color:var(--portfolio-border)] pt-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[color:var(--portfolio-accent)] hover:underline"
                >
                  Live demo
                  <span className="sr-only">
                    {" "}for {project.title} (opens in a new tab)
                  </span>
                  <BsArrowUpRight aria-hidden="true" />
                </a>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-[color:var(--portfolio-muted)] hover:text-[color:var(--portfolio-text)] hover:underline"
                  >
                    <BsGithub aria-hidden="true" />
                    GitHub
                    <span className="sr-only">
                      {" "}repository for {project.title} (opens in a new tab)
                    </span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}