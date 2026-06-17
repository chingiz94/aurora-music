"use client";

import { BarChart3, Disc3, MessageSquare, Music2, Users } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { AuthGuard } from "@/components/auth-guard";
import { StatCard } from "@/components/stat-card";
import { useAppStore } from "@/lib/store";
import { formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const tracks = useAppStore((state) => state.tracks);
  const artists = useAppStore((state) => state.artists);
  const playlists = useAppStore((state) => state.playlists);
  const feedback = useAppStore((state) => state.feedback);
  const totalStreams = tracks.reduce((sum, track) => sum + track.streams, 0);

  return (
    <AuthGuard>
      <AdminShell>
        <section className="mb-8">
          <p className="text-sm uppercase tracking-[.28em] text-ember-300">Dashboard</p>
          <h1 className="mt-2 text-4xl font-black">Панель управления</h1>
        </section>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Треки" value={String(tracks.length)} hint="+3 в редакции" icon={Music2} />
          <StatCard label="Артисты" value={String(artists.length)} hint="+12% рост" icon={Users} />
          <StatCard label="Плейлисты" value={String(playlists.length)} hint="4 активных волны" icon={Disc3} />
          <StatCard label="Стримы" value={formatNumber(totalStreams)} hint="+18% за неделю" icon={BarChart3} />
        </div>
        <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_.8fr]">
          <section className="glass rounded-[28px] p-5">
            <h2 className="text-xl font-black">Очередь публикации</h2>
            <div className="mt-4 grid gap-3">
              {tracks.slice(0, 5).map((track) => (
                <div key={track.id} className="flex items-center justify-between rounded-2xl bg-white/[0.08] p-4">
                  <div>
                    <p className="font-bold">{track.title}</p>
                    <p className="text-sm text-zinc-400">{track.artist} / {track.album}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-ember-200">{track.status}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="glass rounded-[28px] p-5">
            <h2 className="text-xl font-black">Сообщения</h2>
            <div className="mt-4 grid gap-3">
              {feedback.length ? feedback.slice(0, 4).map((item) => (
                <div key={item.id} className="rounded-2xl bg-white/[0.08] p-4">
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-zinc-400">{item.message}</p>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-zinc-400">
                  <MessageSquare className="mx-auto mb-3 text-ember-300" />
                  Новых заявок пока нет
                </div>
              )}
            </div>
          </section>
        </div>
      </AdminShell>
    </AuthGuard>
  );
}
