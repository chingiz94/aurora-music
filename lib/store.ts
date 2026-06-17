"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { artists as seedArtists, playlists as seedPlaylists, tracks as seedTracks } from "@/lib/mock-data";
import { Artist, Feedback, Playlist, Track } from "@/lib/types";
import { uid } from "@/lib/utils";

type AppState = {
  isAuthenticated: boolean;
  theme: "dark" | "light";
  tracks: Track[];
  artists: Artist[];
  playlists: Playlist[];
  feedback: Feedback[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  toggleTheme: () => void;
  addTrack: (track: Omit<Track, "id" | "streams" | "cover"> & { cover?: string }) => void;
  updateTrack: (id: string, track: Partial<Track>) => void;
  deleteTrack: (id: string) => void;
  reorderTracks: (ids: string[]) => void;
  addFeedback: (feedback: Omit<Feedback, "id" | "createdAt">) => void;
};

const fallbackCover = "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80";

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      theme: "dark",
      tracks: seedTracks,
      artists: seedArtists,
      playlists: seedPlaylists,
      feedback: [],
      login: (email, password) => {
        const ok = email.trim().length > 0 && password.trim().length >= 4;
        if (ok) set({ isAuthenticated: true });
        return ok;
      },
      logout: () => set({ isAuthenticated: false }),
      toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      addTrack: (track) =>
        set((state) => ({
          tracks: [
            {
              ...track,
              id: uid("trk"),
              streams: 0,
              cover: track.cover || fallbackCover
            },
            ...state.tracks
          ]
        })),
      updateTrack: (id, track) =>
        set((state) => ({
          tracks: state.tracks.map((item) => (item.id === id ? { ...item, ...track } : item))
        })),
      deleteTrack: (id) =>
        set((state) => ({
          tracks: state.tracks.filter((item) => item.id !== id)
        })),
      reorderTracks: (ids) => {
        const map = new Map(get().tracks.map((track) => [track.id, track]));
        set({ tracks: ids.map((id) => map.get(id)).filter(Boolean) as Track[] });
      },
      addFeedback: (feedback) =>
        set((state) => ({
          feedback: [{ ...feedback, id: uid("msg"), createdAt: new Date().toISOString() }, ...state.feedback]
        }))
    }),
    {
      name: "aurora-music-store",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        theme: state.theme,
        tracks: state.tracks,
        feedback: state.feedback
      })
    }
  )
);
