import { FiBookmark } from "react-icons/fi";
import UniversityCard from "../../components/UniversityCard";

export default function SavedTab({ savedUnis }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h2 className="font-bold mb-4 flex items-center gap-2">
        <FiBookmark /> Saved ({savedUnis.length})
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {savedUnis.map((uni) => (
          <UniversityCard key={uni.id} university={uni} />
        ))}
      </div>
    </div>
  );
}
