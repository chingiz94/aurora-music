import { Play } from "lucide-react";

export function WavePlayer() {
  return (
    <div className="glass-strong animate-floaty rounded-[32px] p-5 orange-ring">
      <div className="flex items-center gap-4">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-ember-500 text-black transition hover:scale-105 hover:bg-ember-300" aria-label="Play">
          <Play fill="currentColor" />
        </button>
        <div>
          <p className="text-sm text-zinc-300">Сейчас в эфире</p>
          <h3 className="text-xl font-black">Orange Static</h3>
        </div>
      </div>
      <div className="mt-6 flex h-24 items-end gap-2">
        {Array.from({ length: 34 }).map((_, index) => (
          <span
            key={index}
            className="wave-bar flex-1 rounded-full bg-gradient-to-t from-ember-700 to-ember-300"
            style={{ animationDelay: `${index * 0.04}s`, height: `${22 + (index % 7) * 9}%` }}
          />
        ))}
      </div>
    </div>
  );
}
