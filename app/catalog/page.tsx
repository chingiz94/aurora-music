"use client";

import { RefreshCw, Search, WifiOff } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { TrackCard } from "@/components/track-card";
import { TrackModal } from "@/components/track-modal";
import { searchMusic } from "@/lib/music-api";
import { tracks } from "@/lib/mock-data";
import { Track } from "@/lib/types";

export default function CatalogPage() {
  const [query, setQuery] = useState("The Weeknd");
  const [genre, setGenre] = useState("Все");
  const [apiTracks, setApiTracks] = useState<Track[]>(tracks);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const genres = ["Все", ...Array.from(new Set(apiTracks.map((track) => track.genre)))];

  const loadMusic = useCallback(async (term = query) => {
    setLoading(true);
    setError("");
    try {
      const result = await searchMusic(term);
      setApiTracks(result.length ? result : tracks);
      setGenre("Все");
    } catch (event) {
      setApiTracks(tracks);
      setError(event instanceof Error ? event.message : "API недоступен. Показаны локальные данные.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadMusic(query);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [loadMusic, query]);

  const filtered = useMemo(() => {
    return apiTracks.filter((track) => {
      const matchesQuery = `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genre === "Все" || track.genre === genre;
      return matchesQuery && matchesGenre;
    });
  }, [apiTracks, genre, query]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[.28em] text-ember-300">Каталог</p>
            <h1 className="mt-3 font-[var(--font-space)] text-4xl font-black md:text-6xl">Новые релизы</h1>
          </div>
          <div className="glass flex flex-col gap-3 rounded-[26px] p-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3">
              <Search size={18} className="text-ember-300" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск в iTunes API" className="w-full bg-transparent outline-none" />
            </label>
            <select value={genre} onChange={(event) => setGenre(event.target.value)} className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none">
              {genres.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <button onClick={() => loadMusic(query)} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ember-500 px-4 py-3 font-bold text-black transition hover:bg-ember-300">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
              API
            </button>
          </div>
        </div>
        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-3xl border border-amber-300/30 bg-amber-400/10 p-4 text-amber-100">
            <WifiOff size={20} />
            {error}
          </div>
        )}
        {loading && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="glass h-[520px] animate-pulse rounded-[26px]" />
            ))}
          </div>
        )}
        {!loading && filtered.length ? (
          <div className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((track) => (
              <TrackCard key={track.id} track={track} onOpen={setSelectedTrack} />
            ))}
          </div>
        ) : !loading ? (
          <div className="glass mt-8 rounded-[28px] p-10 text-center">
            <h2 className="text-2xl font-black">Ничего не найдено</h2>
            <p className="mt-2 text-zinc-300">Попробуйте другой запрос или жанр.</p>
          </div>
        ) : null}
      </main>
      {selectedTrack && <TrackModal track={selectedTrack} onClose={() => setSelectedTrack(null)} />}
    </>
  );
}
