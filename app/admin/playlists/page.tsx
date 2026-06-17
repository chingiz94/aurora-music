"use client";

import { ListMusic } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { AuthGuard } from "@/components/auth-guard";
import { useAppStore } from "@/lib/store";

export default function PlaylistsPage() {
  const playlists = useAppStore((state) => state.playlists);

  return (
    <AuthGuard>
      <AdminShell>
        <p className="text-sm uppercase tracking-[.28em] text-ember-300">Playlists</p>
        <h1 className="mt-2 text-4xl font-black">Плейлисты</h1>
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          {playlists.map((playlist) => (
            <article key={playlist.id} className="glass rounded-[28px] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black">{playlist.title}</h2>
                  <p className="mt-1 text-zinc-400">{playlist.curator}</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ember-500/20 text-ember-200">
                  <ListMusic />
                </span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.08] p-4">
                  <p className="text-sm text-zinc-400">Треки</p>
                  <p className="text-2xl font-black">{playlist.tracks}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.08] p-4">
                  <p className="text-sm text-zinc-400">Настроение</p>
                  <p className="text-2xl font-black">{playlist.vibe}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </AdminShell>
    </AuthGuard>
  );
}
