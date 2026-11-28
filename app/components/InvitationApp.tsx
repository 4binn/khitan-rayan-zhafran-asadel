"use client";

import { useState, useRef, useCallback } from "react";
import { invitationConfig } from "@/app/lib/config";
import CoverSection from "./CoverSection";
import OpeningSection from "./OpeningSection";
import ProfileSection from "./ProfileSection";
import EventSection from "./EventSection";
import CountdownTimer from "./CountdownTimer";
import GallerySection from "./GallerySection";
import RSVPSection from "./RSVPSection";
import GiftSection from "./GiftSection";
import ClosingSection from "./ClosingSection";
import MusicPlayer from "./MusicPlayer";
import { ScallopedTransition } from "./Ornament";

interface InvitationAppProps {
  guestName: string;
}

export default function InvitationApp({ guestName }: InvitationAppProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleOpen = useCallback(() => {
    setIsOpen(true);

    // Play background music
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.4;
      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {
          // Autoplay may be blocked; user can toggle manually
        });
    }

    // Smooth scroll to top after cover slide-away finishes
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 800);
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {});
    }
  }, [isMusicPlaying]);

  return (
    <>
      {/* Background audio */}
      <audio
        ref={audioRef}
        src={invitationConfig.music}
        loop
        preload="auto"
      />

      {/* Cover / Splash Screen */}
      <CoverSection
        guestName={guestName}
        isOpen={isOpen}
        onOpen={handleOpen}
      />

      {/* Main Invitation Content */}
      <div
        ref={contentRef}
        className={`transition-opacity duration-[1400ms] ease-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ProfileSection />
        <ScallopedTransition direction="to-cream" />
        <OpeningSection />
        <ScallopedTransition direction="to-maroon" />
        <CountdownTimer />
        <ScallopedTransition direction="to-cream" />
        <EventSection />
        <ScallopedTransition direction="to-maroon" />
        <GallerySection />
        <ScallopedTransition direction="to-cream" />
        <RSVPSection guestName={guestName} />
        <ScallopedTransition direction="to-maroon" />
        <GiftSection />
        <ScallopedTransition direction="to-cream" />
        <ClosingSection />
      </div>

      {/* Floating Music Player */}
      {isOpen && (
        <MusicPlayer isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      )}
    </>
  );
}
