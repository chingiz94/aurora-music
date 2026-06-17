"use client";

import { ExternalLink, Heart, Pause, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { Track } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

const fallbackCover = "data:image/jpeg;base64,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";

export function TrackModal({ track, onClose }: { track: Track; onClose: () => void }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlay() {
    if (!audioRef.current || !track.previewUrl) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setPlaying(true);
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4 backdrop-blur-2xl">
      <button onClick={onClose} className="fixed left-5 top-5 rounded-full p-2 text-zinc-200 transition hover:bg-white/10" aria-label="Закрыть">
        <X size={34} />
      </button>
      <section className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center py-10">
        <div className="glass-strong overflow-hidden rounded-[34px] p-5 md:p-7">
          <div className="relative aspect-square overflow-hidden rounded-[26px] bg-zinc-900">
            <img
              src={track.cover}
              alt={track.title}
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = fallbackCover;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[.28em] text-ember-300">{track.genre}</p>
              <h2 className="mt-2 text-3xl font-black md:text-5xl">{track.title}</h2>
              <p className="mt-2 text-xl font-bold text-zinc-300">{track.artist} — {track.album}</p>
              <p className="mt-3 text-zinc-400">{formatNumber(track.streams)} прослушиваний</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-zinc-100 transition hover:bg-white/15" aria-label="В избранное">
                <Heart />
              </button>
              {track.sourceUrl && (
                <a href={track.sourceUrl} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-zinc-100 transition hover:bg-white/15" aria-label="Открыть в Apple Music">
                  <ExternalLink />
                </a>
              )}
            </div>
          </div>
          <div className="mt-7 rounded-[24px] bg-white/[0.08] p-4">
            {track.previewUrl ? (
              <>
                <audio ref={audioRef} src={track.previewUrl} onEnded={() => setPlaying(false)} />
                <div className="flex items-center gap-4">
                  <button onClick={togglePlay} className="flex h-14 w-14 items-center justify-center rounded-full bg-ember-500 text-black transition hover:bg-ember-300" aria-label="Прослушать превью">
                    {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
                  </button>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-white/15">
                      <div className="h-full w-1/3 rounded-full bg-ember-400" />
                    </div>
                    <p className="mt-2 text-sm text-zinc-400">30-секундное превью из iTunes Search API</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-zinc-300">Для этого трека API не отдал аудио-превью, но карточка и ссылка на источник доступны.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
