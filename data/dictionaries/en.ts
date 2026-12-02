export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    work: string;
    migue: string;
    book: string;
    brandAria: string;
  };
  hero: {
    line1: string;
    line2: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    location: string;
    photoLabel: string;
  };
  services: {
    title: string;
    note: string;
    items: {
      s1: string;
      s2: string;
      s3: string;
      s4: string;
      s5: string;
    };
    descriptions: {
      d1: string;
      d2: string;
      d3: string;
      d4: string;
      d5: string;
    };
  };
  work: {
    title: string;
    note: string;
    captions: {
      cap1: string;
      cap2: string;
      cap3: string;
      cap4: string;
      cap5: string;
      cap6: string;
      cap7: string;
      cap8: string;
    };
    slots: {
      w1: string;
      w2: string;
      w3: string;
      w4: string;
      w5: string;
      w6: string;
      w7: string;
      w8: string;
    };
  };
  barber: {
    title: string;
    p1: string;
    p2: string;
    photoLabel: string;
  };
  booking: {
    title: string;
    cta: string;
    stickyCta: string;
    pendingNote: string;
    locationLabel: string;
    instagramLabel: string;
    phoneLabel: string;
    phonePending: string;
  };
  footer: {
    copyright: string;
    instagram: string;
    whatsapp: string;
  };
  locale: {
    es: string;
    en: string;
  };
};

export const en: Dictionary = {
  meta: {
    title: "El Migue Barber — Urban Prestige. The Art of the Cut.",
    description:
      "Precision fades and beard grooming in Lehigh Acres, Florida.",
  },
  nav: {
    services: "Services",
    work: "Work",
    migue: "Migue",
    book: "Book",
    brandAria: "El Migue Barber",
  },
  hero: {
    line1: "More than a cut.",
    line2: "It’s your identity.",
    sub: "Precision fades. Clean finishes. A different standard of barbering.",
    ctaPrimary: "Book your appointment",
    ctaSecondary: "Explore the experience",
    location: "Lehigh Acres, Florida",
    photoLabel:
      "HERO — full-screen portrait of Migue at the chair (from @el_migue_barber_)",
  },
  services: {
    title: "Services",
    note: "Five services. Confirm pricing when you book.",
    items: {
      s1: "Signature Fade",
      s2: "Skin Fade",
      s3: "Beard Grooming",
      s4: "Haircut & Beard",
      s5: "Custom Haircut",
    },
    descriptions: {
      d1: "His standard cut — clean, graduated, finished sharp.",
      d2: "Down to the skin, blended with no visible transition.",
      d3: "Shape, line and finish for the beard you actually have.",
      d4: "Both done together, so the cut and beard read as one.",
      d5: "Bring a reference. Leave with it made to fit you.",
    },
  },
  work: {
    title: "The work",
    note: "Fades, beards, transformations and the people who wear them.",
    captions: {
      cap1: "Clean fade",
      cap2: "Beard detail",
      cap3: "Client result",
      cap4: "Before / after",
      cap5: "Technique",
      cap6: "Texture",
      cap7: "Finish",
      cap8: "Style",
    },
    slots: {
      w1: "Large: clean fade, side profile",
      w2: "Beard line detail",
      w3: "Client result",
      w4: "Wide: before and after transformation",
      w5: "Technique: clipper work in motion",
      w6: "Texture / top detail",
      w7: "Finished look",
      w8: "Client style",
    },
  },
  barber: {
    title: "Meet Migue.",
    p1: "A barber who specializes in fades and beard grooming, and who treats every cut as a job done once, done right. Precision, patience and close attention to detail are how he works.",
    p2: "His story, background and credentials go here — in his own words, once confirmed.",
    photoLabel: "Large portrait of Migue",
  },
  booking: {
    title: "Your next look starts here.",
    cta: "Book through WhatsApp",
    stickyCta: "Book your appointment",
    pendingNote:
      "WhatsApp number pending verification — set WA in data/site.ts.",
    locationLabel: "Location",
    instagramLabel: "Instagram",
    phoneLabel: "Phone / WhatsApp",
    phonePending: "To be confirmed",
  },
  footer: {
    copyright: "© 2026 El Migue Barber",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
  },
  locale: {
    es: "ES",
    en: "EN",
  },
};
