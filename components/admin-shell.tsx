"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Disc3, Home, LayoutDashboard, LogOut, Music2, Settings, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";

const links = [
  { href: "/admin/dashboard", label: "Обзор", icon: LayoutDashboard },
  { href: "/admin/tracks", label: "Треки", icon: Music2 },
  { href: "/admin/artists", label: "Артисты", icon: Sparkles },
  { href: "/admin/playlists", label: "Плейлисты", icon: Disc3 },
  { href: "/admin/analytics", label: "Аналитика", icon: BarChart3 },
  { href: "/admin/settings", label: "Настройки", icon: Settings }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAppStore((state) => state.logout);

  function onLogout() {
    logout();
    router.push("/admin");
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="border-b border-white/10 bg-black/[0.45] p-4 backdrop-blur-2xl lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between lg:block">
          <Link href="/admin/dashboard" className="flex items-center gap-3 font-[var(--font-space)] text-xl font-black">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ember-500 text-black">
              <Disc3 />
            </span>
            Aurora Admin
          </Link>
          <Link href="/" className="rounded-full border border-white/10 p-2 text-zinc-300 transition hover:bg-white/10 lg:hidden" aria-label="На сайт">
            <Home size={20} />
          </Link>
        </div>
        <nav className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:mt-8 lg:grid lg:overflow-visible lg:pb-0">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-max items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  pathname === item.href ? "bg-ember-500 text-black" : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 hidden gap-2 lg:grid">
          <Link href="/" className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/10">
            <Home size={18} />
            Публичный сайт
          </Link>
          <button onClick={onLogout} className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/10">
            <LogOut size={18} />
            Выйти
          </button>
        </div>
      </aside>
      <main className="p-5 lg:p-8">{children}</main>
    </div>
  );
}
