import { CheckCircle2, GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="fade-up mb-12">
        <p className="font-mono text-sm text-accent">02. About</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          About me
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-5">
        <div className="fade-up space-y-4 md:col-span-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-accent" />
              Politeknik Indramayu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" />
              Indramayu, West Java
            </span>
          </div>

          <p className="leading-relaxed text-muted">
            I&apos;m a student of{" "}
            <span className="font-medium text-text">
              Smart City Information Systems
            </span>{" "}
            at Politeknik Indramayu, building full-stack web applications
            across the interface, application logic, and data layer.
          </p>
          <p className="leading-relaxed text-muted">
            I believe great code is not just functional — it should be{" "}
            <span className="font-medium text-text">
              readable, maintainable, and scalable
            </span>
            . I also have a keen interest in UI design and web accessibility.
          </p>
          <p className="leading-relaxed text-muted">
            I care about building software that is readable, maintainable,
            and useful to the people who use it.
          </p>
        </div>

        <div className="fade-up md:col-span-2">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
            How I work
          </h3>
          <div className="space-y-3">
            {["Start from the user problem", "Keep code readable and maintainable", "Learn, test, and iterate"].map((principle) => (
              <div key={principle} className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-sm leading-relaxed text-muted">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
