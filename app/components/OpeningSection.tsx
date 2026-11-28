"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider, CornerDamask } from "./Ornament";

export default function OpeningSection() {
  return (
    <section className="relative bg-parchment py-16 md:py-20 px-6 overflow-hidden">
      <CornerDamask position="top-left" />
      <CornerDamask position="top-right" />
      <CornerDamask position="bottom-left" />
      <CornerDamask position="bottom-right" />

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <AnimatedSection animation="fade-up">
          <SectionIconDivider icon="mosque" className="mb-6" />
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={150}>
          <p className="text-primary font-serif text-base md:text-lg italic mb-2 leading-relaxed">
            &ldquo;Sesungguhnya bersama kesulitan ada kemudahan.&rdquo;
          </p>
          <p className="text-accent-dark text-xs mb-6">(QS. Al-Insyirah: 6)</p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={300}>
          <p className="text-primary font-medium text-sm md:text-base mb-3">
            Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>
          <p className="text-primary/80 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
            Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta&apos;ala,
            kami bermaksud menyelenggarakan acara syukuran khitanan putra kami.
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
