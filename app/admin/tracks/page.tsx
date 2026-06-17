"use client";

import { FormEvent, useMemo, useState } from "react";
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Edit3, GripVertical, Plus, Search, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { AuthGuard } from "@/components/auth-guard";
import { useAppStore } from "@/lib/store";
import { Track, TrackStatus } from "@/lib/types";

function TrackRow({ track, onEdit }: { track: Track; onEdit: (track: Track) => void }) {
  const deleteTrack = useAppStore((state) => state.deleteTrack);
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: track.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="grid gap-3 rounded-2xl bg-white/[0.08] p-4 md:grid-cols-[auto_1fr_1fr_auto] md:items-center">
      <button {...attributes} {...listeners} className="hidden cursor-grab text-zinc-400 md:block" aria-label="Перетащить">
        <GripVertical />
      </button>
      <div>
        <p className="font-bold">{track.title}</p>
        <p className="text-sm text-zinc-400">{track.artist}</p>
      </div>
      <div className="text-sm text-zinc-300">{track.genre} / {track.duration}</div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(track)} className="rounded-full border border-white/10 p-2 transition hover:bg-white/10" aria-label="Редактировать">
          <Edit3 size={18} />
        </button>
        <button onClick={() => deleteTrack(track.id)} className="rounded-full border border-red-300/20 p-2 text-red-200 transition hover:bg-red-400/10" aria-label="Удалить">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default function TracksPage() {
  const tracks = useAppStore((state) => state.tracks);
  const addTrack = useAppStore((state) => state.addTrack);
  const updateTrack = useAppStore((state) => state.updateTrack);
  const reorderTracks = useAppStore((state) => state.reorderTracks);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Track | null>(null);
  const sensors = useSensors(useSensor(PointerSensor));
  const filtered = useMemo(() => tracks.filter((track) => `${track.title} ${track.artist} ${track.genre}`.toLowerCase().includes(query.toLowerCase())), [query, tracks]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      title: String(form.get("title") || ""),
      artist: String(form.get("artist") || ""),
      album: String(form.get("album") || ""),
      genre: String(form.get("genre") || ""),
      duration: String(form.get("duration") || "3:00"),
      mood: String(form.get("mood") || "Fresh"),
      status: String(form.get("status") || "draft") as TrackStatus
    };
    if (editing) updateTrack(editing.id, payload);
    else addTrack(payload);
    setEditing(null);
    event.currentTarget.reset();
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = tracks.findIndex((track) => track.id === active.id);
    const newIndex = tracks.findIndex((track) => track.id === over.id);
    reorderTracks(arrayMove(tracks, oldIndex, newIndex).map((track) => track.id));
  }

  return (
    <AuthGuard>
      <AdminShell>
        <section className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[.28em] text-ember-300">CRUD</p>
            <h1 className="mt-2 text-4xl font-black">Управление треками</h1>
          </div>
          <label className="glass flex items-center gap-2 rounded-2xl px-4 py-3">
            <Search size={18} className="text-ember-300" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Realtime-поиск" className="bg-transparent outline-none" />
          </label>
        </section>
        <div className="grid gap-5 xl:grid-cols-[390px_1fr]">
          <form key={editing?.id || "new-track"} onSubmit={onSubmit} className="glass h-max rounded-[28px] p-5">
            <h2 className="mb-4 text-xl font-black">{editing ? "Редактировать трек" : "Новый трек"}</h2>
            {["title", "artist", "album", "genre", "duration", "mood"].map((name) => (
              <input key={name} required name={name} placeholder={name} defaultValue={editing?.[name as keyof Track] as string | undefined} className="mb-3 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none focus:border-ember-400" />
            ))}
            <select name="status" defaultValue={editing?.status || "draft"} className="mb-4 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none">
              <option value="draft">draft</option>
              <option value="review">review</option>
              <option value="published">published</option>
            </select>
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-500 px-5 py-3 font-bold text-black transition hover:bg-ember-300">
              <Plus size={18} />
              {editing ? "Сохранить" : "Создать"}
            </button>
          </form>
          <section className="glass rounded-[28px] p-5">
            <DndContext sensors={sensors} onDragEnd={onDragEnd}>
              <SortableContext items={filtered.map((track) => track.id)} strategy={verticalListSortingStrategy}>
                <div className="grid gap-3">
                  {filtered.map((track) => (
                    <TrackRow key={track.id} track={track} onEdit={setEditing} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </section>
        </div>
      </AdminShell>
    </AuthGuard>
  );
}
