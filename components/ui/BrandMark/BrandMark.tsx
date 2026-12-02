import type { ReactElement } from "react";
import { SITE } from "@/data/site";
import "./brand-mark.css";

type BrandMarkProps = {
  ariaLabel: string;
  href?: string;
};

export const BrandMark = ({
  ariaLabel,
  href = "#hero",
}: BrandMarkProps): ReactElement => {
  return (
    <a href={href} className="mark" aria-label={ariaLabel}>
      {SITE.brand}
    </a>
  );
};
