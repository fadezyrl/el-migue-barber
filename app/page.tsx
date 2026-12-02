import type { ReactElement } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav/SiteNav";
import { StickyBook } from "@/components/layout/StickyBook/StickyBook";
import { BarberSection } from "@/components/sections/BarberSection/BarberSection";
import { BookingSection } from "@/components/sections/BookingSection/BookingSection";
import { HeroSection } from "@/components/sections/HeroSection/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection/WorkSection";

const Home = (): ReactElement => {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <BarberSection />
        <BookingSection />
      </main>
      <SiteFooter />
      <StickyBook />
    </>
  );
};

export default Home;
