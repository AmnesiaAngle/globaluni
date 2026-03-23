import { useNavigate } from "react-router-dom";
import fields from "../data/fields";

export default function Categories() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-indigo-600 uppercase tracking-wider text-sm">
            Find Your Path
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Explore Fields of Study
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {fields.map((cat, index) => (
            <div
              key={index}
              onClick={() => navigate(`/universities?category=${cat.slug}`)}
              className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              {/* Image */}
              <div
                className="h-56 bg-cover bg-center transform group-hover:scale-110 transition duration-500"
                style={{ backgroundImage: `url(${cat.image})` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition" />

              {/* Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
                <h3 className="text-xl font-semibold">{cat.title}</h3>
                <p className="text-sm mt-1 text-gray-200">{cat.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
