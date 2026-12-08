import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Archive() {
  return (
    <Reveal className="mx-auto mt-20 max-w-7xl px-6 sm:mt-24">
      <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted">
        Proyek sebelum magang — sistem pengaduan desa, absensi organisasi, dan
        peringatan dini banjir — ada di{" "}
        <a
          href="https://github.com/Jordhy1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-accent-readable underline-offset-4 hover:underline"
        >
          github.com/Jordhy1
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </p>
    </Reveal>
  );
}
