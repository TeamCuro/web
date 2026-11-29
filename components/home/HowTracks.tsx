"use client";

import { useState, type ReactNode } from "react";

type Track = "sending" | "receiving";

interface HowTracksProps {
  sending: ReactNode;
  receiving: ReactNode;
}

const OPTIONS: ReadonlyArray<{ id: Track; label: string }> = [
  { id: "sending", label: "If you’re sending" },
  { id: "receiving", label: "If you’re receiving" },
];

export default function HowTracks({ sending, receiving }: HowTracksProps) {
  const [track, setTrack] = useState<Track>("sending");
  return (
    <>
      <noscript>
        <style>{`.hm-toggle{display:none!important}@layer base{.hm-track[hidden]{display:block!important}}.hm-track-nolabel{display:block!important}#hm-track-receiving{margin-top:40px}`}</style>
      </noscript>
      <div className="hm-toggle" role="group" aria-label="Show steps for">
        {OPTIONS.map((o) => (
          <button key={o.id} type="button" aria-controls={`hm-track-${o.id}`} aria-pressed={track === o.id} onClick={() => setTrack(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="hm-track" id="hm-track-sending" role="group" aria-label="Steps for sending" hidden={track !== "sending"}>
        <p className="hm-track-nolabel">If you’re sending</p>
        {sending}
      </div>
      <div className="hm-track" id="hm-track-receiving" role="group" aria-label="Steps for receiving" hidden={track !== "receiving"}>
        <p className="hm-track-nolabel">If you’re receiving</p>
        {receiving}
      </div>
    </>
  );
}
