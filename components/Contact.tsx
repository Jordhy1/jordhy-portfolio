import { ArrowUpRight, Mail, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, WhatsappIcon } from "./icons";

const socialLinks = [
  {
    name: "GitHub",
    handle: "hitam12-aw",
    url: "https://github.com/hitam12-aw",
    icon: GithubIcon,
  },
  {
    name: "WhatsApp",
    handle: "+62 851-5000-3725",
    url: "https://wa.me/6285150003725",
    icon: WhatsappIcon,
  },
  {
    name: "Instagram",
    handle: "jordhy_0",
    url: "https://www.instagram.com/jordhy_0",
    icon: InstagramIcon,
  },
];

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text placeholder:text-muted/60 outline-none transition-colors focus:border-accent";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      {/* Section header */}
      <div className="fade-up mb-12">
        <p className="font-mono text-sm text-accent">03. Contact</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Let&apos;s build something great
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Left — info + socials */}
        <div className="fade-up">
          <p className="leading-relaxed text-muted">
            I&apos;m currently open to internship opportunities. If you&apos;re a
            recruiter or part of a team looking for a dedicated web developer,
            feel free to reach out — I&apos;d love to connect.
          </p>

          <a
            href="mailto:jordhyrifkypratama17@gmail.com"
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-accent transition-opacity hover:opacity-80"
          >
            <Mail className="h-4 w-4" />
            jordhyrifkypratama17@gmail.com
          </a>

          <ul className="mt-8 space-y-3">
            {socialLinks.map(({ name, handle, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-accent"
                >
                  <Icon className="h-5 w-5 text-muted transition-colors group-hover:text-accent" />
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-text">
                      {name}
                    </span>
                    <span className="block font-mono text-xs text-muted">
                      {handle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — form */}
        <form
          action="https://formspree.io/f/mqedllbp"
          method="POST"
          className="fade-up space-y-5"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="font-mono text-xs uppercase tracking-wider text-muted"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your name"
              required
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="font-mono text-xs uppercase tracking-wider text-muted"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="font-mono text-xs uppercase tracking-wider text-muted"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me what you want to build..."
              required
              rows={5}
              className={`${inputClass} min-h-32 resize-y`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
          >
            Send Message
            <Send className="h-4 w-4" />
          </button>
          <p className="text-center font-mono text-xs text-muted/70">
            Powered by Formspree — goes straight to my inbox.
          </p>
        </form>
      </div>
    </section>
  );
}