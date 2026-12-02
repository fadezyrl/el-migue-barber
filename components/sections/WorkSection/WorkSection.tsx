"use client";

import type { ReactElement } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { WORK_SLOTS } from "@/data/site";

export const WorkSection = (): ReactElement => {
  const { dictionary } = useLocale();

  return (
    <section id="work" className="pad">
      <div className="hd">
        <h2>{dictionary.work.title}</h2>
        <p>{dictionary.work.note}</p>
      </div>
      <div className="gr">
        {WORK_SLOTS.map((slot) => (
          <PhotoSlot
            key={slot.id}
            className={slot.className}
            label={dictionary.work.slots[slot.labelKey]}
            caption={dictionary.work.captions[slot.captionKey]}
            src={slot.src}
          />
        ))}
      </div>
    </section>
  );
};
