import { IMAGES } from "@/data/images";

export type ServiceItem = {
  id: "s1" | "s2" | "s3" | "s4" | "s5";
  titleKey: "s1" | "s2" | "s3" | "s4" | "s5";
  descKey: "d1" | "d2" | "d3" | "d4" | "d5";
  price: string;
};

export type WorkSlot = {
  id: "w1" | "w2" | "w3" | "w4" | "w5" | "w6" | "w7" | "w8";
  className: string;
  captionKey:
    | "cap1"
    | "cap2"
    | "cap3"
    | "cap4"
    | "cap5"
    | "cap6"
    | "cap7"
    | "cap8";
  labelKey: "w1" | "w2" | "w3" | "w4" | "w5" | "w6" | "w7" | "w8";
  src: string;
};

export const SITE = {
  brand: "El Migue Barber",
  barberName: "Migue",
  location: "Lehigh Acres, Florida",
  locationShort: "Lehigh Acres, FL",
  year: 2026,
  instagramUrl: "https://www.instagram.com/el_migue_barber_/",
  instagramHandle: "@el_migue_barber_",
  whatsappNumber: "",
  bookingMessage: "Hi Migue, I’d like to book an appointment.",
} as const;

export const NAV_LINKS = [
  { href: "#services", labelKey: "services" },
  { href: "#work", labelKey: "work" },
  { href: "#me", labelKey: "migue" },
  { href: "#book", labelKey: "book", alwaysVisible: true },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "s1",
    titleKey: "s1",
    descKey: "d1",
    price: "$35",
  },
  {
    id: "s2",
    titleKey: "s2",
    descKey: "d2",
    price: "$40",
  },
  {
    id: "s3",
    titleKey: "s3",
    descKey: "d3",
    price: "$25",
  },
  {
    id: "s4",
    titleKey: "s4",
    descKey: "d4",
    price: "$55",
  },
  {
    id: "s5",
    titleKey: "s5",
    descKey: "d5",
    price: "$45",
  },
];

export const WORK_SLOTS: WorkSlot[] = [
  {
    id: "w1",
    className: "g1",
    captionKey: "cap1",
    labelKey: "w1",
    src: IMAGES.work.w1,
  },
  {
    id: "w2",
    className: "g2",
    captionKey: "cap2",
    labelKey: "w2",
    src: IMAGES.work.w2,
  },
  {
    id: "w3",
    className: "g3",
    captionKey: "cap3",
    labelKey: "w3",
    src: IMAGES.work.w3,
  },
  {
    id: "w4",
    className: "g4",
    captionKey: "cap4",
    labelKey: "w4",
    src: IMAGES.work.w4,
  },
  {
    id: "w5",
    className: "g5",
    captionKey: "cap5",
    labelKey: "w5",
    src: IMAGES.work.w5,
  },
  {
    id: "w6",
    className: "g6",
    captionKey: "cap6",
    labelKey: "w6",
    src: IMAGES.work.w6,
  },
  {
    id: "w7",
    className: "g7",
    captionKey: "cap7",
    labelKey: "w7",
    src: IMAGES.work.w7,
  },
  {
    id: "w8",
    className: "g8",
    captionKey: "cap8",
    labelKey: "w8",
    src: IMAGES.work.w8,
  },
];
