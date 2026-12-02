import { SITE } from "@/data/site";

export const hasWhatsApp = (): boolean => Boolean(SITE.whatsappNumber);

export const getWhatsAppHref = (): string => {
  if (!SITE.whatsappNumber) {
    return "#book";
  }

  const text = encodeURIComponent(SITE.bookingMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
};

export const getBookingLinkProps = () => {
  if (!SITE.whatsappNumber) {
    return {
      href: "#book",
    } as const;
  }

  return {
    href: getWhatsAppHref(),
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
};

export const getDisplayPhone = (): string => {
  if (!SITE.whatsappNumber) {
    return "";
  }

  return `+${SITE.whatsappNumber}`;
};
