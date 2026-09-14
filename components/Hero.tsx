import { ArrowDown, Mail } from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaFigma,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiPrisma,
  SiSupabase,
  SiVercel,
  SiGit,
} from "react-icons/si";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/hitam12-aw",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jordhy-rifky-pratama-858745380/",
    icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/jordhy_0",
    icon: InstagramIcon,
  },
  {
    label: "Email",
    href: "mailto:jordhyrifkypratama17@gmail.com",
    icon: Mail,
  },
];

// themeAware = icon uses currentColor so it adapts to light/dark
const iconConfigs = [
  { Icon: SiNextdotjs, themeAware: true },
  { Icon: FaReact, color: "#61DAFB" },
  { Icon: SiTypescript, color: "#3178C6" },
  { Icon: SiJavascript, color: "#F7DF1E" },
  { Icon: SiTailwindcss, color: "#06B6D4" },
  { Icon: SiLaravel, color: "#FF2D20" },
  { Icon: SiPhp, color: "#777BB4" },
  { Icon: SiMysql, color: "#4479A1" },
  { Icon: SiPrisma, themeAware: true },
  { Icon: SiSupabase, color: "#3FCF8E" },
  { Icon: SiVercel, themeAware: true },
  { Icon: SiGit, color: "#F05032" },
  { Icon: FaGithub, themeAware: true },
  { Icon: FaFigma, color: "#F24E1E" },
  { Icon: FaNodeJs, color: "#339933" },
];

const ORBIT_COUNT = 3;
const ORBIT_GAP = 8; // rem between orbits
const iconsPerOrbit = Math.ceil(iconConfigs.length / ORBIT_COUNT);

export default function Hero() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-6">
      <div className="relative flex min-h-[32rem] items-stretch overflow-hidden rounded-3xl border border-border bg-surface">
        {/* Left — intro */}
        <div className="relative z-10 flex w-full flex-col justify-center p-8 sm:p-12 lg:w-1/2">
          {/* Status badge */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-bg px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs text-muted">
              Available for internship — 2026
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-5xl">
            Jordhy Rifky
            <br />
            Pratama<span className="text-accent">.</span>
          </h1>

          <p className="mt-4 font-mono text-sm text-accent sm:text-base">
            web developer — frontend &amp; backend
          </p>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            6th-semester Informatics student building responsive interfaces
            with{" "}
            <span className="font-medium text-text">React &amp; Next.js</span>,
            and{" "}
            <span className="font-medium text-text">Laravel &amp; PHP</span> on
            the backend — with clean, maintainable code in mind.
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
              className="inline-flex items-center gap-2 rounded-lg border border-border2 px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
            >
              Get in Touch
            </a>
          </div>

          {/* Socials */}
          <div className="mt-8 flex items-center gap-1">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface2 hover:text-text"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right — orbit animation, cropped at card edge */}
        <div
          aria-hidden="true"
          className="relative hidden w-1/2 lg:block"
        >
          <div className="absolute right-0 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 translate-x-[30%]">
            {/* Center circle */}
            <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg shadow-lg">
              <FaReact className="h-12 w-12 text-accent" />
            </div>

            {/* Orbits */}
            {[...Array(ORBIT_COUNT)].map((_, orbitIdx) => {
              const size = `${12 + ORBIT_GAP * (orbitIdx + 1)}rem`;
              const duration = 18 + orbitIdx * 8;
              const angleStep = (2 * Math.PI) / iconsPerOrbit;

              return (
                <div
                  key={orbitIdx}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dotted border-border2"
                  style={{
                    width: size,
                    height: size,
                    animationName: "orbit-spin",
                    animationDuration: `${duration}s`,
                    animationTimingFunction: "linear",
                    animationIterationCount: "infinite",
                  }}
                >
                  {iconConfigs
                    .slice(
                      orbitIdx * iconsPerOrbit,
                      orbitIdx * iconsPerOrbit + iconsPerOrbit
                    )
                    .map((cfg, iconIdx) => {
                      const angle = iconIdx * angleStep;
                      const x = 50 + 50 * Math.cos(angle);
                      const y = 50 + 50 * Math.sin(angle);

                      return (
                        <div
                          key={iconIdx}
                          className="absolute rounded-full border border-border bg-surface p-2 shadow-md"
                          style={{
                            left: `${x.toFixed(4)}%`,
                            top: `${y.toFixed(4)}%`,
                            translate: "-50% -50%",
                            animationName: "orbit-spin",
                            animationDuration: `${duration}s`,
                            animationTimingFunction: "linear",
                            animationIterationCount: "infinite",
                            animationDirection: "reverse",
                          }}
                        >
                          <cfg.Icon
                            className={`h-6 w-6 ${cfg.themeAware ? "text-text" : ""}`}
                            style={
                              cfg.color ? { color: cfg.color } : undefined
                            }
                          />
                        </div>
                      );
                    })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}