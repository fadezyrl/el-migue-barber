"use client";

import { useEffect, useState, type ReactElement } from "react";
import { BrandMark } from "@/components/ui/BrandMark/BrandMark";
import { useLocale } from "@/context/LocaleContext";
import { NAV_LINKS } from "@/data/site";
import { getBookingLinkProps } from "@/lib/booking";
import "./site-nav.css";

export const SiteNav = (): ReactElement => {
  const { dictionary, locale, toggleLocale } = useLocale();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bookingProps = getBookingLinkProps();

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = (): void => {
      const y = window.scrollY;
      const delta = y - lastY;

      setSolid(y > 24);

      if (y <= 24) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mainLinks = NAV_LINKS.filter((link) => link.href !== "#book");
  const bookLabel = dictionary.nav.book;
  const navClassName = [solid ? "nav-solid" : "", hidden ? "nav-hidden" : ""]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <nav
      aria-label="Primary"
      className={navClassName}
    >
      <BrandMark ariaLabel={dictionary.nav.brandAria} />
      <div className="nav-rail">
        <div className="nav-links">
          {mainLinks.map((link, index) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="nav-idx" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {dictionary.nav[link.labelKey]}
            </a>
          ))}
        </div>
        <div className="nav-tools">
          <button
            className="nav-locale"
            type="button"
            aria-label="Language / Idioma"
            onClick={toggleLocale}
          >
            <span className={locale === "EN" ? "on" : undefined}>EN</span>
            <span className={locale === "ES" ? "on" : undefined}>ES</span>
          </button>
          <a className="nav-book bk" {...bookingProps}>
            {bookLabel}
          </a>
        </div>
      </div>
      <a className="nav-book-mobile bk" {...bookingProps}>
        {bookLabel}
      </a>
    </nav>
  );
};
