"use client";

import { useState } from "react";
import { TrackCard } from "@/components/track-card";
import { TrackModal } from "@/components/track-modal";
import { tracks } from "@/lib/mock-data";
import { Track } from "@/lib/types";

export function FeaturedTracks() {
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  return (
    <>
      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tracks.slice(0, 4).map((track) => (
          <TrackCard key={track.id} track={track} onOpen={setSelectedTrack} />
        ))}
      </div>
      {selectedTrack && <TrackModal track={selectedTrack} onClose={() => setSelectedTrack(null)} />}
    </>
  );
}
