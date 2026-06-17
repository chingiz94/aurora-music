import Link from "next/link";
import { Disc3 } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="glass max-w-xl rounded-[28px] p-8 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-ember-500 text-black">
          <Disc3 size={32} />
        </div>
        <p className="text-sm uppercase tracking-[.28em] text-ember-300">404</p>
        <h1 className="mt-3 text-4xl font-black">Трек не найден</h1>
        <p className="mt-4 text-zinc-300">Эта страница выпала из плейлиста. Вернитесь к витрине Aurora Music.</p>
        <Link href="/" className="mt-7 inline-flex rounded-full bg-ember-500 px-6 py-3 font-bold text-black transition hover:bg-ember-300">
          На главную
        </Link>
      </section>
    </main>
  );
}
