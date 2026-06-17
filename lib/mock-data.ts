import { Artist, Playlist, Track } from "@/lib/types";

export const tracks: Track[] = [
  {
    id: "trk-001",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    duration: "3:20",
    mood: "Night drive",
    streams: 4218841200,
    status: "published",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/10/2e/54/102e5459-106a-1372-a6da-2df0c634b6ff/20UMGIM16885.rgb.jpg/600x600bb.jpg",
    sourceUrl: "https://music.apple.com/us/album/blinding-lights/1499378108?i=1499378617"
  },
  {
    id: "trk-002",
    title: "bad guy",
    artist: "Billie Eilish",
    album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
    genre: "Alternative",
    duration: "3:14",
    mood: "Dark pop",
    streams: 2650710400,
    status: "review",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/03/53/0d/03530dc4-424b-85d9-b361-21a1d5a91f74/19UMGIM05028.rgb.jpg/600x600bb.jpg",
    sourceUrl: "https://music.apple.com/us/album/bad-guy/1450695723?i=1450695739"
  },
  {
    id: "trk-003",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    genre: "Pop",
    duration: "2:47",
    mood: "Fresh",
    streams: 3109479000,
    status: "published",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/24/98/57/24985746-a37f-f7d9-7ebd-59fba3f31d57/196589067255.jpg/600x600bb.jpg",
    sourceUrl: "https://music.apple.com/us/album/as-it-was/1615584999?i=1615585008"
  },
  {
    id: "trk-004",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    genre: "Dance",
    duration: "3:23",
    mood: "Party",
    streams: 2453721000,
    status: "draft",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/29/37/22/29372202-688b-88bb-3d40-44bb2e0cb5f2/190295132651.jpg/600x600bb.jpg",
    sourceUrl: "https://music.apple.com/us/album/levitating/1495799403?i=1495799412"
  },
  {
    id: "trk-005",
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "Pop",
    duration: "3:53",
    mood: "Radio hit",
    streams: 3892174500,
    status: "published",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6e/a3/3e/6ea33ea5-bcd0-632f-49e0-eb16e8415922/190295851286.jpg/600x600bb.jpg",
    sourceUrl: "https://music.apple.com/us/album/shape-of-you/1193701079?i=1193701392"
  }
];

export const artists: Artist[] = [
  { id: "art-001", name: "The Weeknd", genre: "Pop / R&B", listeners: 116000000, growth: 18, image: "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/6f/7d/21/6f7d2161-1951-3d68-2f19-1a734113c7fe/mza_10985087544459417955.png/600x600bb.jpg" },
  { id: "art-002", name: "Billie Eilish", genre: "Alternative Pop", listeners: 76000000, growth: 11, image: "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/29/5c/62/295c62e4-2ad9-8df6-bd9e-cd4f62cf519c/mza_17817747422888095198.png/600x600bb.jpg" },
  { id: "art-003", name: "Harry Styles", genre: "Pop Rock", listeners: 61000000, growth: 9, image: "https://is1-ssl.mzstatic.com/image/thumb/Features122/v4/ce/95/b6/ce95b60b-83ec-fcb2-3f5e-a136f503f1a4/mza_11436710531556433343.png/600x600bb.jpg" },
  { id: "art-004", name: "Dua Lipa", genre: "Dance Pop", listeners: 78000000, growth: 14, image: "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/1f/cc/5a/1fcc5ac9-2430-c2d1-2bf6-f60a14312c48/mza_12056789054651281181.png/600x600bb.jpg" },
  { id: "art-005", name: "Ed Sheeran", genre: "Pop", listeners: 93000000, growth: 7, image: "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/3c/01/39/3c01396e-ef4d-c17a-4b8b-fb7b3060ecda/mza_9174861571096655765.png/600x600bb.jpg" }
];

export const playlists: Playlist[] = [
  { id: "pl-001", title: "Today Hits Glass", curator: "Aurora Editors", tracks: 38, vibe: "Charts" },
  { id: "pl-002", title: "Orange Night Drive", curator: "The Weeknd Radio", tracks: 26, vibe: "Drive" },
  { id: "pl-003", title: "Alternative Pop Room", curator: "Billie Eilish Picks", tracks: 44, vibe: "Dark pop" },
  { id: "pl-004", title: "Dance Floor Heat", curator: "Dua Lipa Radio", tracks: 31, vibe: "Party" }
];

export const chartData = [
  { day: "Пн", streams: 42, saves: 12 },
  { day: "Вт", streams: 58, saves: 18 },
  { day: "Ср", streams: 64, saves: 21 },
  { day: "Чт", streams: 72, saves: 25 },
  { day: "Пт", streams: 95, saves: 39 },
  { day: "Сб", streams: 110, saves: 46 },
  { day: "Вс", streams: 88, saves: 32 }
];
