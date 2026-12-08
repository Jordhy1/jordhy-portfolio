"use client";

import { useEffect } from "react";
import { Calendar, GraduationCap, MapPin } from "lucide-react";

type Education = {
  degree: string;
  period: string;
  location: string;
  experiences?: string[];
};

const educationList: Education[] = [
  {
    degree: "Politeknik Indramayu — Smart City Information Systems",
    period: "2022 - Present",
    location: "Indramayu, West Java",
    experiences: [
      "Developed 3 web-based systems: Organization Attendance System, Blood Donor Map, and Flood Early Warning System",
      "Actively building projects to strengthen problem-solving and coding skills",
      "Self-learning React, Next.js, Laravel, and modern web technologies",
    ],
  },
  {
    degree: "SMA Negeri 1 Tukdana",
    period: "2019 - 2022",
    location: "Indramayu, West Java",
    experiences: [
      "Developed a profit calculator website for trading in the game Growtopia",
      "Started learning web development independently through self-study",
    ],
  },
];

export default function ResumePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      {/* Header */}
      <div className="fade-up mb-16">
        <p className="font-mono text-sm text-accent">Resume</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-text sm:text-5xl">
          Education &amp; Experience
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          A summary of my academic background and hands-on experience in web
          development and technology.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative space-y-8 border-l-2 border-border pl-8">
        {educationList.map((edu) => (
          <div key={edu.degree} className="fade-up relative">
            {/* Timeline dot */}
            <span className="absolute -left-[41px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-bg">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>

            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-text">
                    {edu.degree}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-surface2 px-3 py-1.5 font-mono text-xs text-muted">
                  <Calendar className="h-3.5 w-3.5" />
                  {edu.period}
                </span>
              </div>

              {edu.experiences && edu.experiences.length > 0 && (
                <div className="mt-5 border-t border-border pt-5">
                  <h3 className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                    <GraduationCap className="h-4 w-4 text-accent" />
                    Activities &amp; achievements
                  </h3>
                  <ul className="space-y-2">
                    {edu.experiences.map((exp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {exp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
