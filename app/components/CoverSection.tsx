"use client";

import { Mail } from "lucide-react";
import { invitationConfig } from "@/app/lib/config";
import {
  GoldDivider,
  OrnatePortraitFrame,
  FloralCluster,
} from "./Ornament";

interface CoverSectionProps {
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}

export default function CoverSection({
  guestName,
  isOpen,
  onOpen,
}: CoverSectionProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-cover transition-all duration-[1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Subtle top & bottom gold trim */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
        <p className="text-accent-light/75 text-xs uppercase tracking-[0.35em] mb-1.5">
          Undangan
        </p>
        <h1 className="font-serif text-xl md:text-2xl text-accent-light mb-4 tracking-wide">
          {invitationConfig.event.title}
        </h1>

        {/* Ornate framed portrait */}
        <div className="relative w-40 h-48 md:w-44 md:h-52 mb-4 animate-float">
          <OrnatePortraitFrame className="w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={invitationConfig.child.photo}
              alt={invitationConfig.child.fullName}
              className="w-full h-full object-cover object-[52%_32%] scale-125"
            />
          </OrnatePortraitFrame>
          <FloralCluster className="absolute -bottom-3 -left-6 w-20 h-16 z-30" />
          <FloralCluster className="absolute -bottom-3 -right-6 w-20 h-16 z-30" flip />
        </div>

        {/* Child name in script */}
        <h2 className="font-script text-4xl md:text-5xl gold-shimmer mb-2 leading-tight">
          {invitationConfig.child.fullName}
        </h2>

        <GoldDivider className="w-48 my-3" />

        {/* Guest name */}
        <p className="text-accent-light/55 text-[11px] uppercase tracking-[0.25em] mb-1">
          Kepada Yth.
        </p>
        <p className="text-accent-light text-lg md:text-xl font-medium mb-6">
          {guestName}
        </p>

        {/* Open button */}
        <button
          onClick={onOpen}
          className="group relative flex items-center gap-2.5 px-8 py-3 bg-accent hover:bg-accent-light text-primary-dark font-medium rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-black/30 cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-20" />
          <Mail className="w-4 h-4" />
          <span className="text-sm">Buka Undangan</span>
        </button>
      </div>
    </div>
  );
}
