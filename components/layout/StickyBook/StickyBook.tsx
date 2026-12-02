"use client";

import type { ReactElement } from "react";
import { useLocale } from "@/context/LocaleContext";
import { getBookingLinkProps } from "@/lib/booking";

export const StickyBook = (): ReactElement => {
  const { dictionary } = useLocale();
  const bookingProps = getBookingLinkProps();

  return (
    <div id="stk">
      <a className="btn wa-l" {...bookingProps}>
        {dictionary.booking.stickyCta}
      </a>
    </div>
  );
};
