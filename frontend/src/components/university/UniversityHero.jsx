import { Link } from "react-router-dom";

export default function UniversityHero({ name }) {
  return (
    <section
      className="relative h-[300px] flex items-center justify-center"
      style={{
        backgroundImage: `url('/bg.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center px-4">
        {/* Breadcrumbs */}
        <p className="text-gray-300 text-sm mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{" "}
          / <span>{name}</span>
        </p>

        {/* University Name */}
        <h1 className="text-4xl md:text-5xl font-bold text-white">{name}</h1>

        {/* Subtitle */}
        <p className="text-gray-300 mt-2 text-sm md:text-base">
          University Overview & Information
        </p>
      </div>
    </section>
  );
}
