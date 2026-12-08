import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Jordhy1",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jordhy-rifky-pratama-858745380/",
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:jordhyrifkypratama17@gmail.com",
    icon: Mail,
  },
];

const buildCapabilities = [
  {
    label: "Web applications",
    description: "Authentication, roles, database-backed workflows, and deployment.",
  },
  {
    label: "Admin dashboards",
    description: "Clear interfaces for managing data, users, and daily operations.",
  },
  {
    label: "Responsive interfaces",
    description: "Maintainable experiences that work across screen sizes.",
  },
];

export default function Hero() {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-6">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* Left — intro */}
        <div className="relative z-10 flex w-full flex-col justify-center py-8 sm:py-12">
          {/* Status badge */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-bg px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs text-muted">
              Available for freelance &amp; internship
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-5xl">
            Jordhy Rifky
            <br />
            Pratama<span className="text-accent">.</span>
          </h1>

          <p className="mt-4 font-mono text-sm text-accent-readable sm:text-base">
            full-stack web developer
          </p>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            I build web applications end to end: responsive interfaces,
            authentication and roles, database-backed features, and deployment.
            I use React, Next.js, and Laravel to turn product requirements into
            maintainable products.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:opacity-90 dark:text-black"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border2 px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent-readable hover:text-accent-readable"
            >
              Get in Touch
            </a>
            <a
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-accent-readable"
            >
              View Resume
            </a>
          </div>

          {/* Socials */}
          <div className="-ml-[0.6875rem] mt-8 flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-all hover:-translate-y-0.5 hover:bg-surface2 hover:text-text focus-visible:outline-2 focus-visible:outline-accent-readable focus-visible:outline-offset-2"
              >
                <Icon className="h-[1.375rem] w-[1.375rem]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right — capability summary */}
        <div className="relative flex items-center p-0 lg:p-8">
          <article className="w-full rounded-2xl border border-border bg-bg p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
              What I build
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-text">
              From idea to usable product
            </h2>
            <div className="mt-5 space-y-5">
              {buildCapabilities.map((capability, index) => (
                <div key={capability.label} className="flex gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
                  <span className="font-mono text-xs text-accent-readable">0{index + 1}</span>
                  <div>
                    <h3 className="font-semibold text-text">{capability.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{capability.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
