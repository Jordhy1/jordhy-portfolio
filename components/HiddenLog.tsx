"use client";

import { useState } from "react";

export default function HiddenLog() {
  const [clicks, setClicks] = useState(0);
  const revealed = clicks >= 3;

  return (
    <>
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        aria-label="Koordinat lokasi magang"
        className="cursor-default font-mono text-[0.65rem] tracking-wide text-muted"
      >
        6.23°LS — 106.67°BT
      </button>
      {revealed && (
        <div className="order-first w-full rounded-lg border border-border border-l-2 border-l-accent2 bg-surface p-4 sm:order-none sm:basis-full">
          <p className="font-mono text-xs uppercase tracking-wider text-accent2">
            Log tersembunyi — entri terakhir
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            [ISI — catatan personal Jordhy: hal paling jujur yang dipelajari
            selama ekspedisi magang, ditulis sendiri, tidak untuk konsumsi
            recruiter]
          </p>
        </div>
      )}
    </>
  );
}
