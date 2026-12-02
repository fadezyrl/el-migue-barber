"use client";

import type { ReactElement } from "react";
import { useLocale } from "@/context/LocaleContext";
import { SITE } from "@/data/site";
import {
  getBookingLinkProps,
  getDisplayPhone,
  hasWhatsApp,
} from "@/lib/booking";

export const BookingSection = (): ReactElement => {
  const { dictionary } = useLocale();
  const bookingProps = getBookingLinkProps();
  const phone = getDisplayPhone();

  return (
    <section id="book" className="pad">
      <h2>{dictionary.booking.title}</h2>
      <a className="btn wa wa-l" {...bookingProps}>
        {dictionary.booking.cta}
      </a>
      {!hasWhatsApp() ? (
        <p className="note" id="wn">
          {dictionary.booking.pendingNote}
        </p>
      ) : null}
      <div className="info">
        <div>
          <b>{dictionary.booking.locationLabel}</b>
          {SITE.location}
        </div>
        <div>
          <b>{dictionary.booking.instagramLabel}</b>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE.instagramHandle}
          </a>
        </div>
        <div>
          <b>{dictionary.booking.phoneLabel}</b>
          <span id="ph">{phone || dictionary.booking.phonePending}</span>
        </div>
      </div>
    </section>
  );
};
