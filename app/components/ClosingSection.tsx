"use client";

import AnimatedSection from "./AnimatedSection";
import {
  SectionIconDivider,
  CornerDamask,
  MosqueSkylineTransition,
  OrnatePortraitFrame,
  FloralCluster,
  GoldDivider,
} from "./Ornament";
import { Heart } from "lucide-react";

export default function ClosingSection() {
  return (
    <div className="relative">
      {/* Cream Doa / Harapan Band */}
      <section className="relative pt-16 pb-8 px-6 bg-parchment overflow-hidden text-center">
        <CornerDamask position="top-left" />
        <CornerDamask position="top-right" />

        <div className="relative z-10 max-w-lg mx-auto">
          <AnimatedSection animation="fade-up">
            <SectionIconDivider icon="mosque" className="mb-3" />
            <h2 className="font-script text-3xl md:text-4xl text-primary mb-4">
              Doa &amp; Harapan
            </h2>
            <p className="text-primary/80 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
              Semoga dengan khitanan ini, putra kami menjadi anak yang sholeh,
              berbakti kepada kedua orang tua, cerdas, sehat selalu, serta
              berguna bagi agama, nusa, dan bangsa. Aamiin Ya Rabbal &apos;Alamin.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mosque Skyline Silhouette Transition */}
      <MosqueSkylineTransition />

      {/* Final Maroon Closing Band */}
      <section className="relative py-14 md:py-16 px-6 bg-maroon-panel overflow-hidden">
        {/* Bottom corner floral clusters */}
        <FloralCluster className="absolute -bottom-3 -left-4 w-28 h-24 md:w-36 md:h-28 opacity-90 z-10" />
        <FloralCluster className="absolute -bottom-3 -right-4 w-28 h-24 md:w-36 md:h-28 opacity-90 z-10" flip />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Ornate Framed Family Portrait */}
            <AnimatedSection animation="zoom-in" delay={150} parallax={0.04}>
              <div className="relative mx-auto w-56 h-68 md:w-64 md:h-76">
                <OrnatePortraitFrame className="w-full h-full shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/gallery/1.jpg"
                    alt="Keluarga Besar Bpk. Muhamad Sutrisno & Ibu Reni Septiani"
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </OrnatePortraitFrame>
                <FloralCluster className="absolute -bottom-3 -right-6 w-24 h-20 z-30" flip />
              </div>
            </AnimatedSection>

            {/* Right: Closing Message & Family Signature */}
            <div className="text-center">
              <AnimatedSection animation="fade-up" delay={200}>
                <SectionIconDivider icon="mosque" dark className="mb-4" />
                <p className="text-accent-light/80 text-xs md:text-sm leading-relaxed mb-4">
                  Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
                  Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
                  kepada putra kami.
                </p>
                <p className="text-accent-light text-sm font-medium mb-4">
                  Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
                </p>
                <GoldDivider className="mb-4" />
                <p className="text-accent-light/55 text-xs mb-1">
                  Hormat kami yang berbahagia,
                </p>
                <p className="font-script text-3xl gold-shimmer">
                  Aceng &amp; Reni
                </p>
                <p className="text-accent-light/70 text-xs mt-1">
                  Bpk. Muhamad Sutrisno &amp; Ibu Reni Septiani
                </p>
              </AnimatedSection>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-5 border-t border-accent/15 text-center">
            <p className="text-accent-light/35 text-[10px] flex items-center justify-center gap-1">
              Made with <Heart className="w-3 h-3 text-accent/60" /> Undangan
              Digital Walimatul Khitan
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
