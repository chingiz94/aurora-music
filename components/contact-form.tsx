"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function ContactForm() {
  const addFeedback = useAppStore((state) => state.addFeedback);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addFeedback({
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || "")
    });
    event.currentTarget.reset();
    setSent(true);
    window.setTimeout(() => setSent(false), 2600);
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-[28px] p-5 md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <input required name="name" placeholder="Ваше имя" className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-ember-400" />
        <input required name="email" type="email" placeholder="Email" className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-ember-400" />
      </div>
      <textarea required name="message" rows={5} placeholder="Расскажите о вашей музыкальной задаче" className="mt-4 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-ember-400" />
      <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-ember-500 px-6 py-3 font-bold text-black transition hover:bg-ember-300">
        <Send size={18} />
        Отправить
      </button>
      {sent && <p className="mt-4 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">Заявка сохранена. Мы скоро ответим.</p>}
    </form>
  );
}
