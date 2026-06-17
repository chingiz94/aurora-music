import { Track } from "@/lib/types";

type ITunesSong = {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  primaryGenreName?: string;
  trackTimeMillis?: number;
  artworkUrl100?: string;
  previewUrl?: string;
  trackViewUrl?: string;
};

type ITunesResponse = {
  resultCount: number;
  results: ITunesSong[];
};

function msToDuration(value?: number) {
  if (!value) return "3:00";
  const minutes = Math.floor(value / 60000);
  const seconds = Math.floor((value % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function highResArtwork(url?: string) {
  return url?.replace("100x100bb", "600x600bb") || "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80";
}

export async function searchMusic(term: string): Promise<Track[]> {
  const query = term.trim() || "top hits";
  const params = new URLSearchParams({
    term: query,
    media: "music",
    entity: "song",
    limit: "16",
    country: "US"
  });
  const response = await fetch(`https://itunes.apple.com/search?${params.toString()}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Не удалось загрузить музыку из iTunes Search API.");
  }

  const data = (await response.json()) as ITunesResponse;
  return data.results.map((item) => ({
    id: `itunes-${item.trackId}`,
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName || "Single",
    genre: item.primaryGenreName || "Music",
    duration: msToDuration(item.trackTimeMillis),
    mood: "Live API",
    streams: Math.floor(250000 + Math.random() * 4500000),
    status: "published",
    cover: highResArtwork(item.artworkUrl100),
    previewUrl: item.previewUrl,
    sourceUrl: item.trackViewUrl
  }));
}
