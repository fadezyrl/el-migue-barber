"use client";

import type { ReactElement } from "react";
import { useLocale } from "@/context/LocaleContext";
import { SERVICES } from "@/data/site";

export const ServicesSection = (): ReactElement => {
  const { dictionary } = useLocale();

  return (
    <section id="services" className="pad">
      <div className="hd">
        <h2>{dictionary.services.title}</h2>
        <p>{dictionary.services.note}</p>
      </div>
      <ul className="svc-list">
        {SERVICES.map((service) => (
          <li className="svc" key={service.id}>
            <div className="svc-copy">
              <h3>{dictionary.services.items[service.titleKey]}</h3>
              <p>{dictionary.services.descriptions[service.descKey]}</p>
            </div>
            <span className="svc-price">{service.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
