import Stat from "./Stat";

export default function StatsSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8">
        <Stat number="3000+" label="Universities Listed" />
        <Stat number="2500+" label="Happy Students" />
        <Stat number="1500+" label="Search Queries" />
        <Stat number="1000+" label="Saved Universities" />
      </div>
    </section>
  );
}
