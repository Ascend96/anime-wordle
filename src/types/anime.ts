export interface AnimeVideo {
    link: string;
}

export interface AnimeThemeEntry {
    videos: AnimeVideo[];
}

export interface AnimeTheme {
    animethemeentries: AnimeThemeEntry[];
}

export interface Anime {
    id: number;
    name: string;
    animethemes: AnimeTheme[];
}