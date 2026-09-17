"use client";

import { useSiteTheme } from "@/components/theme/store";
import Nav from "./Nav";
import Hero from "./Hero";
import WorkGrid from "./WorkGrid";
import Method from "./Method";
import CareerSlider from "./CareerSlider";
import AboutStrip from "./AboutStrip";
import Contact from "./Contact";
import ShaderAtmosphere from "@/components/site/ShaderAtmosphere";

export default function HomePage() {
  const { theme, toggle } = useSiteTheme();

  return (
    <div className="site home has-atmos">
      <ShaderAtmosphere intensity={0.9} />
      <a href="#work" className="hm-skip">
        Skip to work
      </a>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero theme={theme} onToggleTheme={toggle} />
        <WorkGrid />
        <Method />
        <CareerSlider />
        <AboutStrip />
        <Contact />
      </main>
    </div>
  );
}
