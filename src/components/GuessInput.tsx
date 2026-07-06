import {useState} from "react";
import { useGameStore } from "../store/gameStore";
import * as React from "react";

export default function GuessInput() {
    const [value, setValue] = useState("");
    const { addGuess, currentAnime } = useGameStore();

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!value || !currentAnime) return;

        addGuess(value);

        if (value.toLowerCase() === currentAnime.name.toLowerCase()) {
            alert("Correct!");
        }

        setValue("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                className="px-3 py-2 text-black rounded"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Guess the anime..."
            />
            <button className="bg-green-500 px-4 py-2 rounded">Guess</button>
        </form>
    );
}