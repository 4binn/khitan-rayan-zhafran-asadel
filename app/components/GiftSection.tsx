"use client";

import { useState } from "react";
import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider, FloralCluster } from "./Ornament";
import { Copy, Check, Gift } from "lucide-react";

function GoldGiftBoxIllustration() {
  return (
    <div className="relative w-44 h-44 mx-auto flex items-center justify-center animate-float">
      {/* Floral clusters behind/around gift box */}
      <FloralCluster className="absolute bottom-2 -left-6 w-24 h-20 z-0" />
      <FloralCluster className="absolute bottom-2 -right-6 w-24 h-20 z-0" flip />

      {/* Gold ornate gift box SVG */}
      <svg viewBox="0 0 160 160" fill="none" className="relative z-10 w-36 h-36 drop-shadow-2xl">
        {/* Shadow */}
        <ellipse cx="80" cy="142" rx="52" ry="8" fill="#1a0306" opacity="0.55" />
        {/* Box body */}
        <rect x="28" y="64" width="104" height="72" rx="6" fill="url(#goldBox)" stroke="#ead7a4" strokeWidth="1.5" />
        {/* Box lid */}
        <rect x="22" y="48" width="116" height="20" rx="5" fill="url(#goldLid)" stroke="#f5e6ba" strokeWidth="1.5" />
        {/* Vertical ribbon */}
        <rect x="70" y="48" width="20" height="88" fill="#c9a24d" opacity="0.9" />
        <rect x="73" y="48" width="14" height="88" fill="#ead7a4" opacity="0.5" />
        {/* Bow */}
        <path d="M80 48 C62 24 40 30 48 48 C56 54 70 50 80 48 Z" fill="#ead7a4" stroke="#9c7930" strokeWidth="1.2" />
        <path d="M80 48 C98 24 120 30 112 48 C104 54 90 50 80 48 Z" fill="#ead7a4" stroke="#9c7930" strokeWidth="1.2" />
        <circle cx="80" cy="48" r="6" fill="#c9a24d" stroke="#f5e6ba" strokeWidth="1.2" />
        <defs>
          <linearGradient id="goldBox" x1="28" y1="64" x2="132" y2="136" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e5cf97" />
            <stop offset="0.5" stopColor="#c9a24d" />
            <stop offset="1" stopColor="#8d6b24" />
          </linearGradient>
          <linearGradient id="goldLid" x1="22" y1="48" x2="138" y2="68" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f2e3b8" />
            <stop offset="0.5" stopColor="#d4b05d" />
            <stop offset="1" stopColor="#9c7930" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function GiftSection() {
  const { gift } = invitationConfig;
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  return (
    <section className="relative py-16 md:py-20 px-6 bg-maroon-panel overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Gold Gift Box Illustration */}
          <AnimatedSection animation="zoom-in" delay={150} parallax={0.04}>
            <GoldGiftBoxIllustration />
          </AnimatedSection>

          {/* Right: Title, text, and bank cards */}
          <div className="text-center md:text-left">
            <AnimatedSection animation="fade-up">
              <SectionIconDivider icon="gift" dark className="mb-3 md:justify-start" />
              <h2 className="font-script text-3xl md:text-4xl text-accent-light mb-2">
                Tanda Kasih
              </h2>
              <p className="text-accent-light/70 text-xs md:text-sm leading-relaxed mb-6">
                Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
                Namun jika Anda ingin memberikan tanda kasih, silakan melalui
                rekening berikut:
              </p>
            </AnimatedSection>

            <div className="space-y-3">
              {gift.accounts.map((account, index) => (
                <AnimatedSection
                  key={index}
                  animation="fade-up"
                  delay={250 + index * 120}
                >
                  <div className="plaque-gold px-5 py-4 flex items-center justify-between gap-3 text-left">
                    <div>
                      <p className="text-accent text-xs font-medium">
                        {account.bank}
                      </p>
                      <p className="text-accent-light text-base sm:text-lg font-mono font-semibold tracking-wider">
                        {account.number}
                      </p>
                      <p className="text-accent-light/60 text-xs">
                        a.n. {account.holder}
                      </p>
                    </div>

                    <button
                      onClick={() => copyToClipboard(account.number, index)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-accent/55 bg-primary-dark/60 hover:bg-accent hover:text-primary-dark text-accent-light text-xs font-medium transition-all cursor-pointer shrink-0"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Salin
                        </>
                      )}
                    </button>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
