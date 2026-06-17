import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react";
import { FeaturedTracks } from "@/components/featured-tracks";
import { SiteHeader } from "@/components/site-header";
import { WavePlayer } from "@/components/wave-player";

const stats = [
  { value: "1.9M", label: "прослушиваний", icon: TrendingUp },
  { value: "480K", label: "слушателей", icon: Users },
  { value: "120+", label: "подборок", icon: Sparkles }
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <p className="inline-flex rounded-full border border-ember-400/30 bg-ember-500/10 px-4 py-2 text-sm font-semibold text-ember-200">Музыкальная платформа нового поколения</p>
            <h1 className="mt-7 max-w-4xl font-[var(--font-space)] text-5xl font-black leading-[1.02] text-balance md:text-7xl">
              Aurora Music собирает артистов, плейлисты и аналитику в одном ритме.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Витрина в стиле Spotify и Apple Music с прозрачным интерфейсом, оранжевым акцентом, живыми подборками и отдельной панелью управления контентом.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalog" className="inline-flex items-center justify-center gap-2 rounded-full bg-ember-500 px-6 py-3 font-bold text-black transition hover:bg-ember-300">
                Смотреть каталог
                <ArrowRight size={18} />
              </Link>
              <Link href="/admin" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10">
                Открыть админку
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {stats.map(({ value, label, icon: Icon }) => (
                <div key={label} className="glass rounded-3xl p-5">
                  <Icon className="text-ember-300" />
                  <p className="mt-3 text-2xl font-black">{value}</p>
                  <p className="text-sm text-zinc-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <WavePlayer />
        </section>
        <section className="mx-auto max-w-7xl px-5 pb-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[.28em] text-ember-300">Hot rotation</p>
              <h2 className="mt-2 text-3xl font-black">Треки недели</h2>
            </div>
            <Link href="/catalog" className="hidden text-sm font-bold text-ember-200 hover:text-ember-100 sm:block">
              Все треки
            </Link>
          </div>
          <FeaturedTracks />
        </section>
      </main>
    </>
  );
}
