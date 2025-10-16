"use client";

import { createContext, useContext, useRef, useState } from "react";

interface AudioContextType {
  isPlaying: boolean;
  currentTrack: string;
  play: (src: string) => void;
  pause: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState("");

  const play = (src: string) => {
    if (audioRef.current) {
      setCurrentTrack(src);
      audioRef.current.src = src;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, currentTrack, play, pause }}>
      {children}
      {/* 2. O elemento de áudio fica no provider, fora das páginas */}
      <audio ref={audioRef} />
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};
