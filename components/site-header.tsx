"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headphones, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О сервисе" },
  { href: "/catalog", label: "Каталог" },
  { href: "/contact", label: "Контакты" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/[0.35] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3 font-black">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ember-500 text-black shadow-glow">
            <Headphones size={22} />
          </span>
          <span className="font-[var(--font-space)] text-xl">Aurora Music</span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm transition hover:bg-white/10 ${pathname === item.href ? "bg-white/15 text-ember-200" : "text-zinc-300"}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/admin" className="ml-2 rounded-full bg-ember-500 px-5 py-2 text-sm font-bold text-black transition hover:bg-ember-300">
            Админка
          </Link>
        </nav>
        <button className="rounded-full p-2 text-zinc-100 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Меню">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mx-5 mb-4 grid gap-2 rounded-3xl border border-white/10 bg-black/70 p-3 backdrop-blur-2xl md:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-zinc-100 hover:bg-white/10">
              {item.label}
            </Link>
          ))}
          <Link href="/admin" onClick={() => setOpen(false)} className="rounded-2xl bg-ember-500 px-4 py-3 font-bold text-black">
            Админка
          </Link>
        </nav>
      )}
    </header>
  );
}
