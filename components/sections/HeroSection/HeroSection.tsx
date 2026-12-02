"use client";

import type { ReactElement } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { IMAGES } from "@/data/images";
import { SITE } from "@/data/site";
import { getBookingLinkProps } from "@/lib/booking";
import "./hero-section.css";

export const HeroSection = (): ReactElement => {
  const { dictionary } = useLocale();
  const bookingProps = getBookingLinkProps();

  return (
    <section id="hero">
      <PhotoSlot
        label={dictionary.hero.photoLabel}
        src={IMAGES.hero}
        videoSrc={IMAGES.heroVideo}
        reveal={false}
        priority
      />
      <div className="hero-in pad">
        <p className="hero-brand">{SITE.brand}</p>
        <h1>
          {dictionary.hero.line1}
          <span>{dictionary.hero.line2}</span>
        </h1>
        <p className="sub">{dictionary.hero.sub}</p>
        <div className="hero-actions">
          <a className="btn wa-l" {...bookingProps}>
            {dictionary.hero.ctaPrimary}
          </a>
          <a className="btn o" href="#services">
            {dictionary.hero.ctaSecondary}
          </a>
          <span className="loc">{dictionary.hero.location}</span>
        </div>
      </div>
    </section>
  );
};
