"use client";

import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer"
      aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
    >
      {/* Animated rings when playing */}
      {isPlaying && (
        <>
          <span className="absolute inset-0 rounded-full border border-accent/30 animate-ping" />
          <span
            className="absolute inset-[-4px] rounded-full border border-accent/15 animate-ping"
            style={{ animationDelay: "0.5s" }}
          />
        </>
      )}

      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-accent relative z-10" />
      ) : (
        <VolumeX className="w-5 h-5 text-accent/60 relative z-10" />
      )}
    </button>
  );
}
