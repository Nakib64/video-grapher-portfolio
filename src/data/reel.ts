export interface ClipVideoSource {
  provider: "vimeo" | "mp4" | "youtube";
  /** Vimeo numeric video ID (e.g. "76979871") for clean ad free Screening Room playback */
  vimeoId?: string;
  /** Direct MP4 / HLS stream URL (e.g. from Mux, Cloudflare Stream, or Bunny Stream) */
  mp4Url?: string;
  /** YouTube video ID if using YouTube */
  youtubeId?: string;
  /** Optional silent 4s muted MP4 loop for hover previews on Selected Work cards */
  previewMp4Url?: string;
}

export interface ReelClip {
  id: string;
  title: string;
  client: string;
  director: string;
  runtime: string;
  runtimeSeconds: number;
  year: string;
  startPct: number;
  endPct: number;
  tcIn: string;
  tcOut: string;
  stillPrimary: string;
  stillSecondary: string;
  altPrimary: string;
  altSecondary: string;
  gridSpan: "large" | "small";
  gridClassName: string;
  cutSummary: string;
  deliverables: string;
  video?: ClipVideoSource;
}

export interface TitleTrackClip {
  id: string;
  label: string;
  startPct: number;
  endPct: number;
}

export interface AudioTrackClip {
  id: string;
  label: string;
  startPct: number;
  endPct: number;
  peaks: number[];
}

export interface CreditRow {
  role: string;
  names: string;
}

export interface RateRow {
  service: string;
  included: string;
  rate: string;
}

export interface AvailabilityCell {
  month: string;
  status: "open" | "limited" | "booked";
  statusLabel: string;
  note?: string;
}

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Rates", href: "#rates" },
  { label: "Dates", href: "#dates" },
  { label: "Contact", href: "#contact" },
] as const;

export const REEL_CLIPS: ReelClip[] = [
  {
    id: "crossing",
    title: "Crossing",
    client: "Velo Cycles",
    director: "dir. Hana Ito",
    runtime: "0:60",
    runtimeSeconds: 60,
    year: "2026",
    startPct: 2,
    endPct: 18.5,
    tcIn: "01:00:00:00",
    tcOut: "01:01:00:00",
    stillPrimary: "/images/crossing-1.jpg",
    stillSecondary: "/images/crossing-2.jpg",
    altPrimary:
      "Cyclist in a yellow rain jacket crossing a wet London iron bridge at blue hour",
    altSecondary:
      "Close tracking frame of the cyclist in yellow waterproof beside wet iron bridge girders",
    gridSpan: "large",
    gridClassName: "md:col-span-7",
    cutSummary:
      "Cut from wet bridge dusk rushes to build momentum purely through wheel cadence and traffic sodium flares.",
    deliverables: "60s director cut, 30s broadcast, 15s vertical cutdowns",
    video: {
      provider: "mp4",
      mp4Url: "/videos/crossing.webm",
    },
  },
  {
    id: "low-light",
    title: "Low Light",
    client: "Halden",
    director: "dir. Mae Coren",
    runtime: "3:48",
    runtimeSeconds: 228,
    year: "2026",
    startPct: 19,
    endPct: 37,
    tcIn: "01:01:00:00",
    tcOut: "01:04:48:00",
    stillPrimary: "/images/low-light-1.jpg",
    stillSecondary: "/images/low-light-2.jpg",
    altPrimary: "Singer lit in deep crimson red inside a smoky empty Peckham pub",
    altSecondary:
      "Wide atmospheric frame of an empty smoky pub corner bathed in red wash light",
    gridSpan: "small",
    gridClassName: "md:col-span-5 md:mt-20",
    cutSummary:
      "Built exclusively from handheld quiet moments between songs in an empty Peckham pub.",
    deliverables: "3m 48s music video, 4K ProRes master, Spotify canvas",
    video: {
      provider: "mp4",
      mp4Url: "/videos/low-light.webm",
    },
  },
  {
    id: "wraps",
    title: "Wraps",
    client: "Corner Gym Co",
    director: "dir. Tom Ashby",
    runtime: "0:45",
    runtimeSeconds: 45,
    year: "2025",
    startPct: 37.5,
    endPct: 50,
    tcIn: "01:04:48:00",
    tcOut: "01:05:33:00",
    stillPrimary: "/images/wraps-1.jpg",
    stillSecondary: "/images/wraps-2.jpg",
    altPrimary:
      "Boxer sitting on a bench wrapping his hands in a strip lit changing room",
    altSecondary:
      "Close detail of taped white hand wraps resting on the boxer's knees",
    gridSpan: "small",
    gridClassName: "md:col-span-5 md:mt-10",
    cutSummary:
      "Tight percussive assembly tracking white cotton tape tension against strip lit changing room silence.",
    deliverables: "45s hero spot, 15s sound design cut",
    video: {
      provider: "mp4",
      mp4Url: "/videos/wraps.webm",
    },
  },
  {
    id: "margate-in-march",
    title: "Margate in March",
    client: "short film",
    director: "dir. Ruth Obi",
    runtime: "11:20",
    runtimeSeconds: 680,
    year: "2025",
    startPct: 50.5,
    endPct: 71.5,
    tcIn: "01:05:33:00",
    tcOut: "01:16:53:00",
    stillPrimary: "/images/margate-1.jpg",
    stillSecondary: "/images/margate-2.jpg",
    altPrimary:
      "Two older women laughing together on a Margate seafront bench in crisp winter sun",
    altSecondary:
      "Two older women walking arm in arm along the Margate promenade in winter light",
    gridSpan: "large",
    gridClassName: "md:col-span-7",
    cutSummary:
      "Unforced conversation and winter coastal air cut with long breathing pauses across seafront benches.",
    deliverables: "11m 20s festival DCP, broadcast stereo mix",
    video: {
      provider: "mp4",
      mp4Url: "/videos/margate-in-march.webm",
    },
  },
  {
    id: "moor-road",
    title: "Moor Road",
    client: "Albion Motors",
    director: "dir. Tom Ashby",
    runtime: "0:30",
    runtimeSeconds: 30,
    year: "2025",
    startPct: 72,
    endPct: 83.5,
    tcIn: "01:16:53:00",
    tcOut: "01:17:23:00",
    stillPrimary: "/images/moor-road-1.jpg",
    stillSecondary: "/images/moor-road-2.jpg",
    altPrimary: "Car twin headlights cutting through dense night fog on a moor road",
    altSecondary:
      "Rear angle of dark coupe receding into thick mist on a wet moorland road",
    gridSpan: "small",
    gridClassName: "md:col-span-5 md:col-start-2",
    cutSummary:
      "Night moorland fog cut on engine breath and headlamp beams before revealing the silhouette.",
    deliverables: "30s TVC, 15s cinema pre roll",
    video: {
      provider: "mp4",
      mp4Url: "/videos/moor-road.webm",
    },
  },
  {
    id: "concrete-pink",
    title: "Concrete Pink",
    client: "Skatehouse",
    director: "dir. Leo Marsh",
    runtime: "1:15",
    runtimeSeconds: 75,
    year: "2024",
    startPct: 84,
    endPct: 98.5,
    tcIn: "01:17:23:00",
    tcOut: "01:18:38:00",
    stillPrimary: "/images/concrete-pink-1.jpg",
    stillSecondary: "/images/concrete-pink-2.jpg",
    altPrimary:
      "Skater silhouetted against a dusk pink sky over a brutalist rooftop car park",
    altSecondary:
      "Low angle of the skater crouched near rooftop concrete parapet at pink dusk",
    gridSpan: "small",
    gridClassName: "md:col-span-5 md:col-start-8 md:mt-14",
    cutSummary:
      "Urethane wheels on brutalist rooftop concrete cut cleanly to dusk light shifts without speed ramps.",
    deliverables: "75s brand film, 60s skate edit",
    video: {
      provider: "mp4",
      mp4Url: "/videos/concrete-pink.webm",
    },
  },
];

export const V2_TITLE_CLIPS: TitleTrackClip[] = [
  { id: "v2-open", label: "REEL 2026", startPct: 2, endPct: 12 },
  { id: "v2-end", label: "END CARD", startPct: 89, endPct: 98.5 },
];

export const A1_AUDIO_CLIPS: AudioTrackClip[] = [
  {
    id: "a1-stem-1",
    label: "SCORE STEM 01",
    startPct: 2,
    endPct: 49.5,
    peaks: [
      0.34, 0.58, 0.45, 0.78, 0.88, 0.62, 0.41, 0.74, 0.92, 0.81, 0.52, 0.67,
      0.86, 0.49, 0.36, 0.65, 0.9, 0.77, 0.55, 0.44, 0.72, 0.85, 0.61, 0.48,
      0.79, 0.94, 0.69, 0.53, 0.39, 0.62, 0.82, 0.73, 0.58, 0.42, 0.69, 0.87,
    ],
  },
  {
    id: "a1-stem-2",
    label: "SCORE STEM 02",
    startPct: 50.5,
    endPct: 98.5,
    peaks: [
      0.42, 0.68, 0.84, 0.57, 0.49, 0.76, 0.91, 0.72, 0.46, 0.63, 0.8, 0.89,
      0.64, 0.51, 0.38, 0.71, 0.88, 0.75, 0.59, 0.43, 0.67, 0.92, 0.83, 0.54,
      0.47, 0.73, 0.86, 0.62, 0.48, 0.77, 0.69, 0.56, 0.41, 0.6, 0.5, 0.33,
    ],
  },
];

export const CREDITS_ROWS: CreditRow[] = [
  {
    role: "Commercials",
    names: "Velo Cycles · Albion Motors · Corner Gym Co · Northwind Outdoor",
  },
  {
    role: "Music videos",
    names: "Halden · The Pale Ferries · Juno Akande",
  },
  {
    role: "Short films",
    names: "Ruth Obi · Leo Marsh",
  },
  {
    role: "Production companies",
    names: "Saltmarsh Films · Blue Hour Pictures · Kettle Studio",
  },
];

export const CASE_STUDY = {
  timecode: "01:00:24:00 · The cut",
  title: "Low Light, Halden",
  still: "/images/low-light-cut.jpg",
  alt: "Quiet candid moment between takes with the singer sitting alone in a dimly lit Peckham pub",
  rushesLabel: "Rushes 9h 20m",
  finalLabel: "Final 3m 48s",
  rushesSeconds: 9 * 3600 + 20 * 60, // 33600s
  finalSeconds: 3 * 60 + 48, // 228s -> 0.678% true proportion
  paragraphs: [
    "Nine hours of handheld footage from one night in an empty pub in Peckham.",
    "We threw away the performance takes and built the video from the moments between songs.",
    "It became the band's most watched video within a week.",
  ],
};

export const GRADE_COMPARISON = {
  timecode: "01:00:36:00 · Colour",
  title: "Before and after the grade.",
  subtitle:
    "I grade most of what I cut, so the edit and the look are made together.",
  logImage: "/images/hastings-log.jpg",
  gradeImage: "/images/hastings-grade.jpg",
  alt: "Fisherman hauling a net at dawn on Hastings beach comparing flat log camera profile with deep teal and warm skin grade",
};

export const RATES_ROWS: RateRow[] = [
  {
    service: "Offline edit",
    included: "Assembly to picture lock, up to three rounds of notes",
    rate: "£550 a day",
  },
  {
    service: "Online and finish",
    included: "Conform, titles, deliverables to broadcast spec",
    rate: "£600 a day",
  },
  {
    service: "Colour grade",
    included: "DaVinci Resolve, in my room or yours",
    rate: "£600 a day",
  },
  {
    service: "Social cutdowns",
    included: "Six versions from a finished edit",
    rate: "From £350",
  },
];

export const KIND_WORDS = {
  timecode: "01:00:48:00 · Kind words",
  quote:
    "“Rafe found the film inside nine hours of chaos, and he did it without once telling me I had shot too much.”",
  attribution: "Mae Coren, director",
};

export const AVAILABILITY_MONTHS: AvailabilityCell[] = [
  {
    month: "Dec 2026",
    status: "booked",
    statusLabel: "Booked",
    note: "Wrapping a feature",
  },
  {
    month: "Jan 2027",
    status: "open",
    statusLabel: "Open",
    note: "From the 11th",
  },
  {
    month: "Feb 2027",
    status: "limited",
    statusLabel: "Limited",
    note: "Two weeks free",
  },
  {
    month: "Mar 2027",
    status: "open",
    statusLabel: "Open",
  },
  {
    month: "Apr 2027",
    status: "open",
    statusLabel: "Open",
  },
  {
    month: "May 2027",
    status: "booked",
    statusLabel: "Booked",
    note: "Short film",
  },
];

export const CONTACT_DETAILS = {
  timecode: "01:00:59:00 · Contact",
  heading: "Send the brief.",
  email: "rafe@adeyemi.co.uk",
  phone: "07700 900 418",
  address: "Cutting room, 34 Dean Street, London W1D 4PZ",
};

export const FOOTER_DATA = {
  endLabel: "END OF REEL",
  links: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Vimeo", href: "https://vimeo.com" },
    { label: "IMDb", href: "https://www.imdb.com" },
  ],
  copyright: "© 2026 Rafe Adeyemi",
};
