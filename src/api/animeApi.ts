import type {Anime} from "../types/anime.ts";

const BASE_URL = "https://api.animethemes.moe/anime";

export const fetchAnimeList = async (): Promise<Anime[]> => {
    const res = await fetch(
        `${BASE_URL}?include=animethemes,animethemes.animethemeentries,animethemes.animethemeentries.videos`
    );

    if (!res.ok) {
        throw new Error(`Failed to fetch anime list: ${res.status}`);
    }

    const data = await res.json();
    return data.anime;
};