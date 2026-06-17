"use client";

import { Bell, Moon, Sun } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { AuthGuard } from "@/components/auth-guard";
import { useAppStore } from "@/lib/store";

export default function SettingsPage() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <AuthGuard>
      <AdminShell>
        <p className="text-sm uppercase tracking-[.28em] text-ember-300">Settings</p>
        <h1 className="mt-2 text-4xl font-black">Настройки</h1>
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-[28px] p-5">
            <h2 className="text-2xl font-black">Интерфейс</h2>
            <button onClick={toggleTheme} className="mt-5 flex w-full items-center justify-between rounded-2xl bg-white/[0.08] p-4 transition hover:bg-white/[0.12]">
              <span className="flex items-center gap-3">
                {theme === "dark" ? <Moon className="text-ember-300" /> : <Sun className="text-ember-300" />}
                Тема панели
              </span>
              <span className="rounded-full bg-ember-500 px-4 py-2 text-sm font-bold text-black">{theme === "dark" ? "Dark" : "Light"}</span>
            </button>
          </div>
          <div className="glass rounded-[28px] p-5">
            <h2 className="text-2xl font-black">Уведомления</h2>
            <label className="mt-5 flex items-center justify-between rounded-2xl bg-white/[0.08] p-4">
              <span className="flex items-center gap-3">
                <Bell className="text-ember-300" />
                Публикации и заявки
              </span>
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-orange-500" />
            </label>
          </div>
        </section>
      </AdminShell>
    </AuthGuard>
  );
}
