import { Container } from "../../Container";
import { HeroBadge } from "./hero/HeroBadge";
import { HeroCTAs } from "./hero/HeroCTAs";
import { HeroImage } from "./hero/HeroImage";

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-background-secondary to-background-primary overflow-hidden">
      <Container className="py-12 md:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 max-w-3xl text-center lg:text-left">
            <HeroBadge>No-code platforma pro GPS hry</HeroBadge>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4 md:mb-6 leading-tight">
              Tvoř, hraj a sdílej{" "}
              <span className="text-accent-primary">venkovní GPS hry</span>
            </h1>

            {/* Description */}
            <p className="text-base md:text-lg text-text-secondary mb-6 md:mb-10 leading-relaxed">
              S Questonix proměníš jakékoli místo na interaktivní dobrodružství.
              Bez kódu, bez složitostí. Zcela zdarma.
            </p>

            <HeroCTAs />
          </div>

          <HeroImage />
        </div>
      </Container>
    </section>
  );
};
