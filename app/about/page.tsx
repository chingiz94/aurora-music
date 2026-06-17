import { BarChart3, Headphones, Radio, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function AboutPage() {
  const features = [
    { title: "Кураторские подборки", text: "Редакционные плейлисты для разных настроений, сцен и времени суток.", icon: Radio },
    { title: "Профили артистов", text: "Единая витрина треков, альбомов, роста аудитории и музыкальной эстетики.", icon: Headphones },
    { title: "Контент-админка", text: "Управление релизами, статусами и очередью публикации без backend-разработки.", icon: ShieldCheck },
    { title: "Аналитика", text: "Графики прослушиваний, сохранений и активности аудитории для редакторов.", icon: BarChart3 }
  ];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-12">
        <section className="glass-strong rounded-[34px] p-6 md:p-10">
          <p className="text-sm uppercase tracking-[.28em] text-ember-300">Концепция</p>
          <h1 className="mt-4 max-w-4xl font-[var(--font-space)] text-4xl font-black leading-tight md:text-6xl">Музыкальный сервис для ночных открытий и точного управления каталогом.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">
            Aurora Music соединяет эмоциональную публичную витрину и практичную SPA-панель. Идея бренда строится вокруг теплого оранжевого свечения, полупрозрачных поверхностей и ощущения живого музыкального эфира.
          </p>
        </section>
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {features.map(({ title, text, icon: Icon }) => (
            <article key={title} className="glass rounded-[28px] p-6 transition hover:-translate-y-1 hover:border-ember-400/50">
              <Icon className="text-ember-300" size={30} />
              <h2 className="mt-5 text-2xl font-black">{title}</h2>
              <p className="mt-3 leading-7 text-zinc-300">{text}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
