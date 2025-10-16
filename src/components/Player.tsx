"use client";

import { useAudio } from "@/context/AudioContext";

export default function Player() {
  const { play, pause, isPlaying } = useAudio();

  return (
    <div>
      <button onClick={() => play("https://radio.somdomato.com/radio.mp3")}>
        Reproduzir Música
      </button>
      <button onClick={pause}>{isPlaying ? "Pausar" : "Pausado"}</button>
    </div>
  );
}
