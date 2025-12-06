import Button from "./Button";
import Badges from "./Badges";
import { Home, Users, Award } from "lucide-react";

function Hero() {
  return (
    <section className="flex flex-col items-stretch h-[90dvh] text-center bg-primary-500 pt-6">
      {/* Top label */}
      <p className="uppercase text-[11px] font-semibold text-accent-500 tracking-[0.2em] mb-1 wrapper">
        Premium Real Estate in Tangier
      </p>

      {/* Main Heading */}
      <h1 className="font-manrope text-[32px] font-bold tracking-tight leading-[1.1] text-main mt-3 wrapper">
        Find a Place <br /> You Will Call Home
      </h1>

      {/* Subtext */}
      <p className="font-medium text-[14px] text-secondary max-w-[90%] mx-auto mt-3 leading-[1.7] wrapper">
        Luxury real estate and curated rentals <br /> in the heart of Tangier.
      </p>

      {/* Elegant divider */}
      <div className="w-14 h-0.5 bg-gradient-to-r from-transparent via-accent-500/30 to-transparent mx-auto mt-4 rounded-full"></div>

      {/* Hero Image */}
      <div className="relative w-full mt-6 px-7 flex-1 flex items-center">
        {/* Layered glow effects */}
        <div className="absolute inset-0 bg-accent-500/15 blur-3xl rounded-[55px]"></div>
        <div className="absolute inset-0 bg-gold-400/10 blur-2xl rounded-[55px]"></div>
        
        <img
          src="https://i.ibb.co/cmYscsz/hero-transparent.png"
          alt="Luxury property in Tangier"
          className="relative w-full h-auto object-contain drop-shadow-[0_12px_30px_rgba(109,33,60,0.25)] scale-[1.03] z-10"
        />
      </div>

      {/* Buttons */}
      <div className="w-full flex flex-col gap-y-3 mt-6 mb-4 wrapper">
        <Button
          variant="primary"
          label="Browse Properties"
          customCss="w-full py-3 text-[15px]"
        />
        <Button
          variant="outline"
          label="Get in Touch"
          customCss="w-full py-3 text-[15px]"
        />
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-2 mb-3 wrapper">
        <Badges Icon={Award} label="Years Expertise" count={15} />
        <Badges Icon={Home} label="Properties Listed" count={120} />
        <Badges Icon={Users} label="Happy Clients" count={300} />
      </div>

      <p className="text-[12px] text-secondary opacity-75 mb-4 wrapper tracking-wide">
        Trusted by homeowners & investors across Tangier
      </p>
    </section>
  );
}

export default Hero;
