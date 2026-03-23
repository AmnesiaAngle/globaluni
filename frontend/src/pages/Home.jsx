import Hero from "../components/Hero";
import Fields from "../components/Fields";
import RegionsCountries from "../components/RegionsCountries";
import ContactSection from "../components/ContactSection"; // 👈 NEW

export default function Home() {
  return (
    <>
      <Hero />
      <Fields />
      <RegionsCountries />

      {/* CONTACT SECTION */}
      <ContactSection />
    </>
  );
}
