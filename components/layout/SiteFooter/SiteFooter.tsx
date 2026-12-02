"use client";

import type { ReactElement } from "react";
import { BrandMark } from "@/components/ui/BrandMark/BrandMark";
import { useLocale } from "@/context/LocaleContext";
import { SITE } from "@/data/site";
import { getBookingLinkProps } from "@/lib/booking";

export const SiteFooter = (): ReactElement => {
  const { dictionary } = useLocale();
  const bookingProps = getBookingLinkProps();

  return (
    <footer className="pad">
      <BrandMark ariaLabel={dictionary.nav.brandAria} />
      <div className="row">
        <div>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dictionary.footer.instagram}
          </a>
          <a className="wa-l" {...bookingProps}>
            {dictionary.footer.whatsapp}
          </a>
          <span>{SITE.locationShort}</span>
        </div>
        <div>
          <a href="#services">{dictionary.nav.services}</a>
          <a href="#work">{dictionary.nav.work}</a>
          <a href="#me">{dictionary.nav.migue}</a>
          <a href="#book">{dictionary.nav.book}</a>
        </div>
        <span>{dictionary.footer.copyright}</span>
      </div>
    </footer>
  );
};
