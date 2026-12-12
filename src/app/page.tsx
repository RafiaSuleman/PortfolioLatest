import About from "@/components/about";
import Contactme from "@/components/contactme";
import Service from "@/components/service";
import Skills from "@/components/skills";
import Social from "@/components/ui/social";
import Stats from "@/components/ui/stats";
import Work from "@/components/work";

export default function Home() {
  return (
    <>
      <section
        id="home"
        aria-labelledby="hero-title"
        className="w-full pb-12 pt-28 md:pt-36 lg:pb-16"
      >
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-color">
                Full-Stack Developer
              </p>

              <h1
                id="hero-title"
                className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
              >
                Rafia Khurshid
              </h1>

              <p className="mt-5 max-w-lg text-2xl font-semibold leading-snug sm:text-3xl">
                I build responsive web apps with Next.js and React.
              </p>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[color:var(--portfolio-muted)] md:text-lg">
                My work includes AI integrations and AWS cloud deployment.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--portfolio-accent)] px-5 text-sm font-semibold text-[color:var(--portfolio-bg)] transition-colors hover:bg-[var(--portfolio-text)]"
                >
                  View projects <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[color:var(--portfolio-muted)] px-5 text-sm font-semibold transition-colors hover:bg-[var(--portfolio-surface)]"
                >
                  View résumé <span className="sr-only">(opens in a new tab)</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center px-2 text-sm font-semibold text-color hover:underline"
                >
                  Contact me
                </a>
              </div>

              <div className="mt-6">
                <Social
                  containerStyles="flex flex-wrap gap-3"
                  iconStyles="flex h-10 w-10 items-center justify-center rounded-full border border-color text-base text-color transition-colors hover:bg-color hover:text-[color:var(--portfolio-bg)]"
                />
              </div>
            </div>

            <figure className="rounded-3xl border border-[color:var(--portfolio-border)] bg-[var(--portfolio-surface)] p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-[color:var(--portfolio-border)] bg-[var(--portfolio-bg)]">
                <figcaption className="border-b border-[color:var(--portfolio-border)] px-5 py-4 sm:px-6">
                  <p className="text-lg font-semibold">Relay Bot</p>
                  <p className="mt-1 text-sm text-[color:var(--portfolio-muted)]">
                    AI assistant · Sample conversation
                  </p>
                </figcaption>

                <div className="space-y-4 px-5 py-6 text-sm leading-relaxed sm:px-6">
                  <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-[var(--portfolio-accent)] px-4 py-3 font-medium text-[color:var(--portfolio-bg)]">
                    Explain how streaming responses work.
                  </p>

                  <p className="mr-auto w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-[var(--portfolio-surface)] px-4 py-3">
                    The interface updates as each part of the response arrives.
                  </p>
                </div>
              </div>
            </figure>
          </div>

          <div className="mt-10 border-t border-[color:var(--portfolio-border)] pt-8 lg:mt-14">
            <Stats />
          </div>
        </div>
      </section>

      <section id="projects" className="w-full py-12 md:py-16">
        <Work />
      </section>

      <section id="about" className="section">
        <About />
      </section>

      <section id="skills" className="section">
        <Skills />
      </section>

      <section id="services" className="section">
        <Service />
      </section>

      <section id="contact" className="section">
        <Contactme />
      </section>
    </>
  );
}