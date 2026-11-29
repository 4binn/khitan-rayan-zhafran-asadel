"use client";

import { useState } from "react";
import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider } from "./Ornament";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

const BENTO_LAYOUTS: { span: string; objectPos: string }[] = [
  // 1. Tall hero tile left (Anak baju merah adat)
  { span: "col-span-1 md:row-span-2 h-[220px] md:h-full md:min-h-[340px]", objectPos: "object-[50%_15%]" },
  // 2. Middle top (Ibu & kedua anak)
  { span: "col-span-1 row-span-1 h-[160px] md:h-[164px]", objectPos: "object-[50%_38%]" },
  // 3. Middle bottom (Keluarga baju biru)
  { span: "col-span-1 row-span-1 h-[160px] md:h-[164px]", objectPos: "object-[50%_38%]" },
  // 4. Tall right tile (Keluarga acara adat)
  { span: "col-span-1 md:row-span-2 h-[220px] md:h-full md:min-h-[340px]", objectPos: "object-[50%_42%]" },
];

export default function GallerySection() {
  const { gallery } = invitationConfig;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const goNext = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % gallery.length : null
    );
  const goPrev = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + gallery.length) % gallery.length : null
    );

  return (
    <section className="relative py-16 md:py-20 px-6 bg-maroon-panel overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <AnimatedSection animation="fade-up">
          <SectionIconDivider icon="camera" dark className="mb-3" />
          <h2 className="font-script text-3xl md:text-4xl text-accent-light mb-8">
            Momen Bahagia
          </h2>
        </AnimatedSection>

        {/* 3-Column Bento Grid on md+, 2-Column on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 md:grid-flow-dense gap-3">
          {gallery.map((src, index) => {
            const layout = BENTO_LAYOUTS[index] ?? {
              span: "col-span-1 h-[164px]",
              objectPos: "object-center",
            };

            return (
              <AnimatedSection
                key={src}
                animation="zoom-in"
                delay={index * 100}
                className={layout.span}
              >
                <button
                  onClick={() => openLightbox(index)}
                  className="relative group w-full h-full rounded-lg overflow-hidden bg-primary-dark cursor-pointer border border-accent/45 hover:border-accent shadow-md hover:shadow-xl transition-all duration-500 block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Galeri ${index + 1}`}
                    className={`w-full h-full object-cover ${layout.objectPos} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-2.5">
                    <span className="w-7 h-7 rounded-full bg-cream/90 text-primary flex items-center justify-center shadow">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection animation="fade-up" delay={450}>
          <p className="text-accent-light/50 text-xs mt-5">
            Ketuk foto untuk memperbesar
          </p>
        </AnimatedSection>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 text-white/70 hover:text-white p-2 cursor-pointer"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[lightboxIndex]}
            alt={`Galeri ${lightboxIndex + 1}`}
            className="max-h-[82vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 text-white/70 hover:text-white p-2 cursor-pointer"
            aria-label="Berikutnya"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="absolute bottom-4 text-white/60 text-sm">
            {lightboxIndex + 1} / {gallery.length}
          </div>
        </div>
      )}
    </section>
  );
}
