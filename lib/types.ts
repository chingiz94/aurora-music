export type TrackStatus = "published" | "draft" | "review";

export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: string;
  mood: string;
  streams: number;
  status: TrackStatus;
  cover: string;
  previewUrl?: string;
  sourceUrl?: string;
};

export type Artist = {
  id: string;
  name: string;
  genre: string;
  listeners: number;
  growth: number;
  image: string;
};

export type Playlist = {
  id: string;
  title: string;
  curator: string;
  tracks: number;
  vibe: string;
};

export type Feedback = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};
