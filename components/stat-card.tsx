import { LucideIcon } from "lucide-react";

export function StatCard({ label, value, hint, icon: Icon }: { label: string; value: string; hint: string; icon: LucideIcon }) {
  return (
    <div className="glass rounded-[26px] p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-400">{label}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ember-500/20 text-ember-200">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-5 text-3xl font-black">{value}</p>
      <p className="mt-2 text-sm text-emerald-200">{hint}</p>
    </div>
  );
}
