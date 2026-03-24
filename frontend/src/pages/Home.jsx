import Hero from "../components/Hero";
import Fields from "../components/Fields";
import RegionsCountries from "../components/RegionsCountries";
import ContactSection from "../components/ContactSection";
import StatsSection from "../components/about/StatsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Fields />
      <RegionsCountries />
      <StatsSection />

      <ContactSection />
    </>
  );
}
