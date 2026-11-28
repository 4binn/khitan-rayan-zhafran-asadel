"use client";

import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider, CornerDamask } from "./Ornament";
import { Calendar, MapPin, Navigation } from "lucide-react";

export default function EventSection() {
  const { event } = invitationConfig;

  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="relative py-16 md:py-20 px-6 bg-parchment overflow-hidden">
      <CornerDamask position="top-left" />
      <CornerDamask position="top-right" />
      <CornerDamask position="bottom-left" />
      <CornerDamask position="bottom-right" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <AnimatedSection animation="fade-up" className="text-center mb-10">
          <SectionIconDivider icon="mosque" className="mb-3" />
          <h2 className="font-script text-3xl md:text-4xl text-primary">
            Waktu &amp; Tempat
          </h2>
          <p className="text-accent-dark text-xs uppercase tracking-[0.25em] mt-1">
            {event.title}
          </p>
        </AnimatedSection>

        {/* 2-Column Layout matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Left: Embedded Map Card */}
          <AnimatedSection animation="fade-right" delay={150}>
            <div className="rounded-2xl overflow-hidden border-2 border-accent/45 shadow-lg bg-cream">
              <iframe
                src={event.mapsEmbed}
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Acara"
                className="w-full block"
              />
            </div>
          </AnimatedSection>

          {/* Right: Circular Maroon Icon Rows */}
          <AnimatedSection animation="fade-left" delay={250}>
            <div className="space-y-6 text-left">
              {/* Date & Time Row */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-primary text-accent-light flex items-center justify-center shrink-0 shadow-md">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-primary">
                    Tanggal &amp; Waktu
                  </h3>
                  <p className="text-primary/85 text-sm font-medium mt-0.5">
                    {formattedDate}
                  </p>
                  <p className="text-accent-dark text-xs">
                    {event.hijriDate}
                  </p>
                  <p className="text-primary/75 text-xs mt-1">
                    Pukul {event.startTime} - {event.endTime} {event.timezone}
                  </p>
                </div>
              </div>

              {/* Location Row */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-primary text-accent-light flex items-center justify-center shrink-0 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-primary">
                    Lokasi Acara
                  </h3>
                  <p className="text-primary/85 text-sm font-medium mt-0.5">
                    {event.venue}
                  </p>
                  <p className="text-primary/70 text-xs leading-relaxed mt-1">
                    {event.address}
                  </p>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 bg-primary hover:bg-primary-light text-accent-light rounded-full text-xs font-medium transition-all hover:scale-105 shadow-sm"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Buka Google Maps
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
