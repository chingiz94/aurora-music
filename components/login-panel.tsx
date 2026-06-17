"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Music2 } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function LoginPanel() {
  const router = useRouter();
  const login = useAppStore((state) => state.login);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const ok = login(String(form.get("email") || ""), String(form.get("password") || ""));
    if (ok) router.push("/admin/dashboard");
    else setError("Введите email и пароль от 4 символов.");
  }

  return (
    <form onSubmit={onSubmit} className="glass-strong w-full max-w-md rounded-[32px] p-6 md:p-8">
      <div className="mb-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-500 text-black">
          <Music2 />
        </span>
        <h1 className="mt-5 text-3xl font-black">Вход в Aurora Admin</h1>
        <p className="mt-2 text-zinc-300">Демо-авторизация: можно использовать любой email и пароль от 4 символов.</p>
      </div>
      <label className="mb-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
        <Mail size={18} className="text-ember-300" />
        <input required name="email" type="email" placeholder="admin@aurora.music" className="w-full bg-transparent outline-none" />
      </label>
      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
        <Lock size={18} className="text-ember-300" />
        <input required name="password" type="password" placeholder="demo2026" className="w-full bg-transparent outline-none" />
      </label>
      {error && <p className="mt-4 rounded-2xl border border-red-300/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
      <button className="mt-6 w-full rounded-full bg-ember-500 px-5 py-3 font-bold text-black transition hover:bg-ember-300">Войти</button>
    </form>
  );
}
