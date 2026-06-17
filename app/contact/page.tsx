import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";

const contacts = [
  { label: "hello@aurora.music", icon: Mail },
  { label: "Almaty / Remote", icon: MapPin },
  { label: "Ответ в течение дня", icon: MessageCircle }
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[.85fr_1.15fr]">
        <section>
          <p className="text-sm uppercase tracking-[.28em] text-ember-300">Связь</p>
          <h1 className="mt-3 font-[var(--font-space)] text-4xl font-black md:text-6xl">Запустим вашу музыкальную волну</h1>
          <p className="mt-5 text-lg leading-8 text-zinc-300">Оставьте заявку для промо-плейлиста, витрины артиста или редакционной кампании.</p>
          <div className="mt-8 grid gap-4">
            {contacts.map(({ label, icon: Icon }) => (
              <div key={label} className="glass flex items-center gap-4 rounded-3xl p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ember-500 text-black">
                  <Icon size={20} />
                </span>
                <span className="font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </section>
        <ContactForm />
      </main>
    </>
  );
}
