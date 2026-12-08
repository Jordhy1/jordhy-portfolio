import { ArrowUpRight, Folder } from "lucide-react";
import { GithubIcon } from "./icons";

type Project = {
  type: string;
  title: string;
  desc: string;
  focus: string;
  tags: string[];
  demo?: string;
  github?: string;
};

const projects: Project[] = [
  {
    type: "Web App",
    title: "Sistem Pengaduan Masyarakat Desa Lajer",
    desc: "Web application untuk memudahkan warga Desa Lajer menyampaikan keluhan, aspirasi, dan masukan kepada perangkat desa secara online.",
    focus: "End-to-end complaint workflow for citizens and village administrators.",
    tags: ["Laravel", "Tailwind CSS", "Laravel Breeze", "MySQL"],
    github: "https://github.com/Jordhy1/pengaduan-desa-lajer",
  },
  {
    type: "Web App",
    title: "Sistem Absensi Organisasi",
    desc: "Aplikasi absensi berbasis QR Code untuk organisasi mahasiswa. Mendukung multi-organisasi dengan role Admin dan Anggota.",
    focus: "QR attendance flow with multi-organization and role-based access.",
    tags: ["Next.js", "TypeScript", "Prisma", "MySQL", "NextAuth"],
    github: "https://github.com/Jordhy1/absensi-organisasi",
  },
  {
    type: "Dashboard",
    title: "Sistem Peringatan Dini Banjir",
    desc: "Aplikasi berbasis web untuk monitoring dan penyampaian informasi kondisi banjir secara cepat dan efisien.",
    focus: "Monitoring dashboard and information delivery for flood conditions.",
    tags: ["Next.js", "React", "Supabase", "Tailwind CSS", "Vercel"],
    demo: "https://sistem-peringtan-dini-banjir.vercel.app/",
    github: "https://github.com/Jordhy1/Sistem-peringtan-dini-banjir",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      {/* Section header */}
      <div className="fade-up mb-12">
        <p className="font-mono text-sm text-accent">01. Projects</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Selected full-stack projects
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}

        {/* GitHub CTA card */}
        <a
          href="https://github.com/Jordhy1"
          target="_blank"
          rel="noopener noreferrer"
          className="fade-up group flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border2 p-8 text-center transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30"
        >
          <GithubIcon className="h-8 w-8 text-muted transition-colors group-hover:text-accent" />
          <p className="font-semibold text-text">Explore more on GitHub</p>
          <p className="text-sm text-muted">
            More repositories, experiments, and ongoing projects.
          </p>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-accent">
            github.com/Jordhy1
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="fade-up group flex flex-col rounded-xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30">
      {/* Top row */}
      <div className="mb-4 flex items-center justify-between">
        <Folder className="h-6 w-6 text-accent" />
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="text-muted transition-colors hover:text-text"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="text-muted transition-colors hover:text-text"
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        {project.type}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-text transition-colors group-hover:text-accent">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.desc}
      </p>
      <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-text">
        {project.focus}
      </p>

      {/* Tags */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-surface2 px-2.5 py-1 font-mono text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
