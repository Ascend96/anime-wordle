import type {Anime} from "../types/anime.ts";

export const getRandomAnime = (list: Anime[]): Anime => {
    return list[Math.floor(Math.random() * list.length)];
};

export const extractAudioUrl = (anime: Anime): string | null => {
    return (
        anime.animethemes?.[0]?.animethemeentries?.[0]?.videos?.[0]?.link ?? null
    );
};

export const isValidAnime = (anime: Anime): boolean => {
    return !!extractAudioUrl(anime);
};