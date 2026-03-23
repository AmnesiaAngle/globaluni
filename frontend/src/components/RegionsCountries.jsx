// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiCalendar, FiUser, FiMessageCircle } from "react-icons/fi";
// import universities from "../data/universities";
// import { getCountryImage } from "../api/countries";

// export default function RegionsCountries() {
//   const navigate = useNavigate();
//   const [selectedRegion, setSelectedRegion] = useState(null);
//   const [images, setImages] = useState({});

//   const regions = Object.keys(universities);
//   const countries = selectedRegion
//     ? Object.keys(universities[selectedRegion])
//     : [];

//   // Preload images
//   useEffect(() => {
//     const items = selectedRegion ? countries : regions;
//     items.forEach(async (name) => {
//       if (!images[name]) {
//         const url = await getCountryImage(name);
//         setImages((prev) => ({ ...prev, [name]: url }));
//       }
//     });
//   }, [selectedRegion]);

//   return (
//     <section className="py-24 bg-gray-100">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Header */}
//         <div className="mb-14 flex items-center justify-between">
//           <div>
//             <div className="flex items-center gap-3">
//               <span className="w-1 h-8 bg-yellow-500"></span>
//               <h2 className="text-3xl font-bold text-gray-900">
//                 {selectedRegion || "Browse Universities"}
//               </h2>
//             </div>

//             <p className="text-gray-500 mt-3 max-w-md text-sm">
//               Discover universities across regions and countries. Explore
//               opportunities tailored for your academic journey.
//             </p>

//             {selectedRegion && (
//               <button
//                 onClick={() => setSelectedRegion(null)}
//                 className="mt-4 text-sm text-indigo-600 hover:underline"
//               >
//                 ← Back to regions
//               </button>
//             )}
//           </div>

//           {/* Decorative arrows */}
//           <div className="flex gap-2">
//             <button className="w-10 h-10 bg-yellow-500 flex items-center justify-center text-white">
//               ‹
//             </button>
//             <button className="w-10 h-10 bg-yellow-500 flex items-center justify-center text-white">
//               ›
//             </button>
//           </div>
//         </div>

//         {/* Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {!selectedRegion &&
//             regions.map((region) => (
//               <Card
//                 key={region}
//                 title={region}
//                 subtitle={`${
//                   Object.keys(universities[region]).length
//                 } countries`}
//                 image={images[region]}
//                 mode="region"
//                 onClick={() => setSelectedRegion(region)}
//               />
//             ))}

//           {selectedRegion &&
//             countries.map((country) => (
//               <Card
//                 key={country}
//                 title={country}
//                 subtitle={`${universities[selectedRegion][country].length} universities`}
//                 image={images[country]}
//                 mode="country"
//                 onClick={() =>
//                   navigate(
//                     `/universities?region=${encodeURIComponent(
//                       selectedRegion,
//                     )}&country=${encodeURIComponent(country)}`,
//                   )
//                 }
//               />
//             ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Card({ title, subtitle, image, onClick, mode }) {
//   const actionText = mode === "region" ? "View Countries" : "Explore";

//   return (
//     <div
//       onClick={onClick}
//       className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300 cursor-pointer group"
//     >
//       {/* Image */}
//       <div className="overflow-hidden">
//         <img
//           src={image || "/placeholder-country.jpg"}
//           alt={title}
//           loading="lazy"
//           className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Meta */}
//         <div className="flex items-center text-xs text-gray-500 gap-4 mb-3">
//           <span className="flex items-center gap-1">
//             <FiCalendar className="text-indigo-500" />
//             {subtitle}
//           </span>

//           <span className="flex items-center gap-1">
//             <FiUser className="text-indigo-500" />
//             Browse
//           </span>
//         </div>

//         {/* Title */}
//         <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition">
//           {title}
//         </h3>

//         {/* Description */}
//         <p className="text-sm text-gray-500 mt-3 line-clamp-2">
//           {mode === "region"
//             ? `Discover all countries available in the ${title} region.`
//             : `Explore universities and opportunities available in ${title}.`}
//         </p>

//         {/* Divider */}
//         <div className="my-5 h-px bg-gray-200" />

//         {/* Footer */}
//         <div className="flex items-center justify-between text-sm">
//           <span className="font-medium text-gray-900 group-hover:text-indigo-600">
//             {actionText}
//           </span>

//           <span className="flex items-center gap-1 text-gray-500 text-xs">
//             <FiMessageCircle />
//             {Math.floor(Math.random() * 30) + 5} Comments
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCalendar, FiUser, FiMessageCircle } from "react-icons/fi";
import universities from "../data/universities";
import { getCountryImage } from "../api/countries";

export default function RegionsCountries() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [images, setImages] = useState({});

  const regions = Object.keys(universities);
  const countries = selectedRegion
    ? Object.keys(universities[selectedRegion])
    : [];

  // Preload images
  useEffect(() => {
    const items = selectedRegion ? countries : regions;
    items.forEach(async (name) => {
      if (!images[name]) {
        const url = await getCountryImage(name);
        setImages((prev) => ({ ...prev, [name]: url }));
      }
    });
  }, [selectedRegion]);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {selectedRegion || "Browse Universities"}
          </h2>
          <p className="text-gray-600 mt-2 max-w-md">
            Discover universities across regions and countries. Explore
            opportunities tailored for your academic journey.
          </p>

          {selectedRegion && (
            <button
              onClick={() => setSelectedRegion(null)}
              className="mt-4 text-sm text-indigo-600 hover:underline"
            >
              ← Back to regions
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {!selectedRegion &&
            regions.map((region) => (
              <Card
                key={region}
                title={region}
                subtitle={`${Object.keys(universities[region]).length} countries`}
                image={images[region]}
                mode="region"
                onClick={() => setSelectedRegion(region)}
              />
            ))}

          {selectedRegion &&
            countries.map((country) => (
              <Card
                key={country}
                title={country}
                subtitle={`${universities[selectedRegion][country].length} universities`}
                image={images[country]}
                mode="country"
                onClick={() =>
                  navigate(
                    `/universities?region=${encodeURIComponent(
                      selectedRegion,
                    )}&country=${encodeURIComponent(country)}`,
                  )
                }
              />
            ))}
        </div>
      </div>
    </section>
  );
}

function Card({ title, subtitle, image, onClick, mode }) {
  const actionText = mode === "region" ? "View Countries" : "Explore";

  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
    >
      {/* Image */}
      <div className="overflow-hidden rounded-t-xl">
        <img
          src={image || "/placeholder-country.jpg"}
          alt={title}
          loading="lazy"
          className="w-full h-44 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center text-xs text-gray-500 gap-4 mb-2">
          <span className="flex items-center gap-1 text-indigo-600">
            <FiCalendar />
            {subtitle}
          </span>
          <span className="flex items-center gap-1 text-indigo-600">
            <FiUser />
            Browse
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

        <p className="text-sm text-gray-500 line-clamp-2">
          {mode === "region"
            ? `Discover all countries available in the ${title} region.`
            : `Explore universities and opportunities available in ${title}.`}
        </p>

        <div className="my-3 h-px bg-gray-200" />

        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-indigo-600">{actionText}</span>
          <span className="flex items-center gap-1 text-gray-500 text-xs">
            <FiMessageCircle />
            {Math.floor(Math.random() * 30) + 5} Comments
          </span>
        </div>
      </div>
    </div>
  );
}
