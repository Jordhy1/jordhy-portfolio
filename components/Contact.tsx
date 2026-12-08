import { ArrowUpRight, Mail, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "./icons";

const socialLinks = [
  {
    name: "GitHub",
    handle: "Jordhy1",
    url: "https://github.com/Jordhy1",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    handle: "Jordhy Rifky Pratama",
    url: "https://www.linkedin.com/in/jordhy-rifky-pratama-858745380/",
    icon: LinkedinIcon,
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
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      {/* Section header */}
      <div className=" mb-12">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">Bab 05 — Kontak</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Mari berdiskusi.
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Left — info + socials */}
        <div className="">
          <p className="leading-relaxed text-muted">
            Terbuka untuk kesempatan sebagai full-stack developer — junior role, freelance, maupun kolaborasi. Kalau kamu recruiter atau bagian dari tim yang membangun produk berguna, silakan hubungi — jalur tercepat WhatsApp atau email.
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
          className=" space-y-5"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="font-mono text-xs uppercase tracking-wider text-muted"
            >Nama</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Nama kamu"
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
              placeholder="nama@email.com"
              required
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="font-mono text-xs uppercase tracking-wider text-muted"
            >Pesan</label>
            <textarea
              id="message"
              name="message"
              placeholder="Ceritakan kebutuhan atau kesempatannya..."
              required
              rows={5}
              className={`${inputClass} min-h-32 resize-y`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:text-black"
          >Kirim Pesan<Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
