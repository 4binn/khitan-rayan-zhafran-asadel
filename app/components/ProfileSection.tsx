"use client";

import { invitationConfig } from "@/app/lib/config";
import AnimatedSection from "./AnimatedSection";
import {
  BismillahEmblem,
  OrnatePortraitFrame,
  FloralCluster,
  CornerDamask,
  ScallopedTransition,
} from "./Ornament";

export default function ProfileSection() {
  const { child, parents } = invitationConfig;

  return (
    <div className="relative">
      {/* Top Cream Parchment Header with Bismillah Emblem */}
      <section className="relative bg-parchment pt-10 pb-24 md:pb-28 px-6 text-center overflow-hidden">
        <CornerDamask position="top-left" />
        <CornerDamask position="top-right" />

        <div className="relative z-10 max-w-lg mx-auto">
          <AnimatedSection animation="fade-in">
            <BismillahEmblem />
          </AnimatedSection>
        </div>
      </section>

      {/* Scalloped transition into Maroon Profile Band */}
      <ScallopedTransition direction="to-maroon" />

      {/* Maroon Profile Band with overlapping Ornate Portrait */}
      <section className="relative bg-maroon-panel pt-2 pb-16 px-6 text-center">
        <div className="relative z-10 max-w-lg mx-auto">
          {/* Portrait overlapping upward into the cream header */}
          <AnimatedSection animation="zoom-in" delay={150} parallax={0.04}>
            <div className="relative mx-auto w-56 h-68 md:w-64 md:h-76 -mt-24 md:-mt-28 mb-6">
              <OrnatePortraitFrame className="w-full h-full shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={child.photo}
                  alt={child.fullName}
                  className="w-full h-full object-cover object-[52%_32%] scale-125"
                />
              </OrnatePortraitFrame>

              {/* Floral clusters on bottom corners */}
              <FloralCluster className="absolute -bottom-4 -left-8 w-24 h-20 md:w-28 md:h-24 z-30" />
              <FloralCluster className="absolute -bottom-4 -right-8 w-24 h-20 md:w-28 md:h-24 z-30" flip />
            </div>
          </AnimatedSection>

          {/* Child name in elegant script */}
          <AnimatedSection animation="fade-up" delay={300}>
            <h2 className="font-script text-4xl md:text-5xl gold-shimmer mb-3 leading-tight">
              {child.fullName}
            </h2>
          </AnimatedSection>

          {/* Parents */}
          <AnimatedSection animation="fade-up" delay={450}>
            <p className="text-accent-light/70 text-xs md:text-sm tracking-wide">
              {child.birthOrder}{" "}
              <span className="text-accent-light font-medium">{parents.father}</span>{" "}
              &amp;{" "}
              <span className="text-accent-light font-medium">{parents.mother}</span>
            </p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
