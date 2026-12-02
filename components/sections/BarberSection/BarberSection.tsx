"use client";

import type { ReactElement } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { IMAGES } from "@/data/images";

export const BarberSection = (): ReactElement => {
  const { dictionary } = useLocale();

  return (
    <section id="me">
      <PhotoSlot
        label={dictionary.barber.photoLabel}
        src={IMAGES.barber}
      />
      <div className="t">
        <h2>{dictionary.barber.title}</h2>
        <p>{dictionary.barber.p1}</p>
        <p>{dictionary.barber.p2}</p>
      </div>
    </section>
  );
};
