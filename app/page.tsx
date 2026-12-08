import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Archive from "@/components/Archive";
import About from "@/components/About";
import Contact from "@/components/Contact";
import HiddenLog from "@/components/HiddenLog";

export default function Home() {
  return (
    <>
      <Hero />
      <CaseStudy />
      <Journey />
      <Skills />
      <About />
      <Archive />
      <Contact />

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row sm:flex-wrap">
          <p className="font-mono text-sm text-muted">
            jordhy<span className="text-accent">.dev</span>
          </p>
          <HiddenLog />
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Jordhy Rifky Pratama · Full-Stack Developer
          </p>
        </div>
      </footer>
    </>
  );
}
