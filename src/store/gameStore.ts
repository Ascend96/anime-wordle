import { create } from "zustand";
import type {Anime} from "../types/anime.ts";

interface GameState {
    animeList: Anime[];
    currentAnime: Anime | null;
    guesses: string[];
    clipLength: number;

    setAnimeList: (list: Anime[]) => void;
    startGame: (anime: Anime) => void;
    addGuess: (guess: string) => void;
}

export const useGameStore = create<GameState>((set) => ({
    animeList: [],
    currentAnime: null,
    guesses: [],
    clipLength: 2,

    setAnimeList: (list) => set({ animeList: list }),

    startGame: (anime) =>
        set({
            currentAnime: anime,
            guesses: [],
            clipLength: 2,
        }),

    addGuess: (guess) =>
        set((state) => ({
            guesses: [...state.guesses, guess],
            clipLength: state.clipLength + 3,
        })),
}));