import { useRef, useState } from "react";
import { useGameStore } from "../store/gameStore";

interface Props {
    src: string | null;
}

export default function AudioPlayer({ src }: Props) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const clipLength = useGameStore((s) => s.clipLength);

    const [isPlaying, setIsPlaying] = useState(false);

    const play = () => {
        if (!audioRef.current || !src) return;

        const audio = audioRef.current;

        audio.play();
        setIsPlaying(true);

        setTimeout(() => {
            audio.pause();
            setIsPlaying(false);
        }, clipLength * 1000);
    };

    const pause = () => {
        if (!audioRef.current) return;

        audioRef.current.pause();
        setIsPlaying(false);
    };

    const replay = () => {
        if (!audioRef.current || !src) return;

        const audio = audioRef.current;

        audio.currentTime = 0;
        audio.play();
        setIsPlaying(true);

        setTimeout(() => {
            audio.pause();
            setIsPlaying(false);
        }, clipLength * 1000);
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="flex gap-2">
                <button
                    onClick={play}
                    className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
                >
                    ▶ Play
                </button>

                <button
                    onClick={pause}
                    className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
                >
                    ⏸ Pause
                </button>

                <button
                    onClick={replay}
                    className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded"
                >
                    🔁 Replay
                </button>
            </div>

            <div className="text-sm text-gray-400">
                Clip Length: {clipLength}s
            </div>

            <audio ref={audioRef} src={src ?? undefined} preload="none" />
        </div>
    );
}