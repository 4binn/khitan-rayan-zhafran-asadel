"use client";

import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import { GoldDivider } from "./Ornament";
import { Navigation } from "lucide-react";

export default function LocationSection() {
  const { event } = invitationConfig;

  return (
    <section className="relative py-20 px-6 bg-cream-warm pattern-diamond">
      <div className="max-w-lg mx-auto text-center">
        <AnimatedSection animation="fade-up">
          <p className="text-accent-dark text-xs uppercase tracking-[0.3em] mb-2">
            Lokasi Acara
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-primary mb-2">
            Peta Lokasi
          </h2>
          <GoldDivider className="mb-8" />
        </AnimatedSection>

        {/* Map embed */}
        <AnimatedSection animation="fade-up" delay={200}>
          <div className="glass-card overflow-hidden mb-6">
            <iframe
              src={event.mapsEmbed}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Acara"
              className="w-full"
            />
          </div>
        </AnimatedSection>

        {/* Direction button */}
        <AnimatedSection animation="fade-up" delay={350}>
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-light text-accent-light rounded-full transition-all duration-300 hover:scale-105 text-sm font-medium"
          >
            <Navigation className="w-4 h-4" />
            Buka Google Maps
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
