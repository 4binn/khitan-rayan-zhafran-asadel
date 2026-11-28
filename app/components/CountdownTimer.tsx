"use client";

import { useState, useEffect } from "react";
import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider } from "./Ornament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isExpired, setIsExpired] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const targetDate = new Date(invitationConfig.event.date).getTime();

    function calculate() {
      const now = Date.now();
      const diff = targetDate - now;

      if (diff <= 0) {
        setIsExpired(true);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="relative py-14 px-6 bg-maroon-panel overflow-hidden">
      <div className="relative z-10 max-w-lg mx-auto text-center">
        <AnimatedSection animation="fade-up">
          <SectionIconDivider icon="mosque" dark className="mb-3" />
          <p className="font-script text-3xl text-accent-light mb-6">
            Menuju Hari Bahagia
          </p>
        </AnimatedSection>

        {!mounted ? (
          <div className="h-24" />
        ) : isExpired ? (
          <AnimatedSection animation="zoom-in" delay={150}>
            <div className="plaque-gold p-6 max-w-sm mx-auto">
              <p className="text-accent-light text-lg font-serif">
                Acara Telah Berlangsung
              </p>
              <p className="text-accent-light/65 text-xs mt-1">
                Terima kasih atas doa dan kehadirannya
              </p>
            </div>
          </AnimatedSection>
        ) : (
          <AnimatedSection animation="fade-up" delay={150}>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
              {items.map((item) => (
                <div key={item.label} className="plaque-gold py-3.5 px-2">
                  <span className="block font-serif text-2xl sm:text-3xl text-accent-light font-semibold tabular-nums">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="block text-accent-light/65 text-[10px] uppercase tracking-wider mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
