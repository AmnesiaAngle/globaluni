import UniversityCard from "../../components/UniversityCard";

export default function DashboardTab({ recommended }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="font-semibold mb-4">Recommended Universities</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommended.map((uni, i) => (
          <UniversityCard key={i} university={uni} />
        ))}
      </div>
    </div>
  );
}
