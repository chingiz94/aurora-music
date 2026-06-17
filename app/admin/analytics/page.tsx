"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AdminShell } from "@/components/admin-shell";
import { AuthGuard } from "@/components/auth-guard";
import { chartData } from "@/lib/mock-data";

export default function AnalyticsPage() {
  return (
    <AuthGuard>
      <AdminShell>
        <p className="text-sm uppercase tracking-[.28em] text-ember-300">Analytics</p>
        <h1 className="mt-2 text-4xl font-black">Аналитика эфира</h1>
        <section className="glass mt-6 rounded-[28px] p-5">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-black">Прослушивания и сохранения</h2>
              <p className="text-zinc-400">Интерактивный график редакционной недели</p>
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">+18.4%</span>
          </div>
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="streams" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="saves" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,.08)" />
                <XAxis dataKey="day" stroke="#b8b0aa" />
                <YAxis stroke="#b8b0aa" />
                <Tooltip contentStyle={{ background: "rgba(8,8,10,.92)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 18 }} />
                <Area type="monotone" dataKey="streams" stroke="#f97316" fill="url(#streams)" strokeWidth={3} />
                <Area type="monotone" dataKey="saves" stroke="#ffffff" fill="url(#saves)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </AdminShell>
    </AuthGuard>
  );
}
