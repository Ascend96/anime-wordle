import { useEffect } from "react";
import { fetchAnimeList } from "../api/animeApi";
import { useGameStore } from "../store/gameStore";
import {extractAudioUrl } from "../utils/gameLogic";
import AudioPlayer from "./AudioPlayer";
import GuessInput from "./GuessInput";

export default function GameBoard() {
    const { setAnimeList, startGame, currentAnime } = useGameStore();

    useEffect(() => {
        const init = async () => {
            try {
                console.log("Fetching anime...");

                const list = await fetchAnimeList();
                console.log("RAW RESPONSE:", list);

                console.log("List length:", list?.length);

                const valid = list.filter((anime) => {
                    const hasVideo =
                        anime.animethemes?.[0]?.animethemeentries?.[0]?.videos?.[0]?.link;

                    return !!hasVideo;
                });

                console.log("Valid anime count:", valid.length);

                if (valid.length === 0) {
                    console.error("No valid anime found after filtering!");
                    return;
                }

                const random = valid[Math.floor(Math.random() * valid.length)];
                console.log("Selected anime:", random);

                setAnimeList(valid);
                startGame(random);

                console.log("State should now be set");
            } catch (err) {
                console.error("INIT ERROR:", err);
            }
        };

        init();
    }, []);

    if (!currentAnime) return <div>Loading...</div>;

    const audioSrc = extractAudioUrl(currentAnime);

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
            <div className="w-full max-w-xl flex flex-col items-center gap-6">

                <h1 className="text-4xl font-bold text-center">
                    🎵 Anime Opening Guess
                </h1>

                <div className="w-full bg-gray-800 rounded-lg p-6 flex flex-col items-center gap-4 shadow-lg">

                    <AudioPlayer src={audioSrc} />

                    <GuessInput />

                </div>
            </div>
        </div>
    );
}