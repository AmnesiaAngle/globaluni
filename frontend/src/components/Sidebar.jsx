// import { useSearchParams } from "react-router-dom";
// import { useState, useEffect, useMemo } from "react";
// import universitiesData from "../data/universities";

// const normalize = (str) => str.toLowerCase().replace(/\s+/g, "_");

// export default function Sidebar() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [searchInput, setSearchInput] = useState(
//     searchParams.get("search") || "",
//   );
//   const [debouncedSearch, setDebouncedSearch] = useState(searchInput);

//   const [showAllCategories, setShowAllCategories] = useState(false);
//   const [showAllCountries, setShowAllCountries] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => setDebouncedSearch(searchInput), 300);
//     return () => clearTimeout(t);
//   }, [searchInput]);

//   useEffect(() => {
//     updateParam("search", debouncedSearch);
//   }, [debouncedSearch]);

//   const updateParam = (key, value) => {
//     const params = new URLSearchParams(searchParams);
//     value ? params.set(key, value) : params.delete(key);
//     setSearchParams(params);
//   };

//   const currentCategory = searchParams.get("category");
//   const currentCountry = searchParams.get("country");

//   const countries = useMemo(() => {
//     const set = new Set();
//     Object.values(universitiesData).forEach((region) => {
//       Object.keys(region).forEach((country) => set.add(country));
//     });
//     return [...set].sort();
//   }, []);

//   const majorSpecialties = [
//     "Technology & Engineering",
//     "Health & Medicine",
//     "Business & Economics",
//     "Law & Political Studies",
//     "Arts, Design & Media",
//     "Humanities & Social Sciences",
//     "Natural & Applied Sciences",
//     "Architecture & Planning",
//     "Agriculture & Life Sciences",
//     "Education",
//     "Tourism & Languages",
//   ];

//   const categories = majorSpecialties.map(normalize);

//   const renderOptions = (options, key, limit, showAll, setShowAll) => {
//     const shown = showAll ? options : options.slice(0, limit);

//     return (
//       <div className="space-y-2">
//         {shown.map((opt) => {
//           const active = searchParams.get(key) === opt;

//           return (
//             <label
//               key={opt}
//               className={`flex justify-between items-center px-3 py-2 rounded-lg cursor-pointer ${
//                 active ? "bg-indigo-50 text-indigo-600" : "hover:bg-gray-50"
//               }`}
//             >
//               <span className="text-sm">{opt.replace(/_/g, " ")}</span>
//               <input
//                 type="radio"
//                 checked={active}
//                 onChange={() => updateParam(key, opt)}
//                 className="accent-indigo-600"
//               />
//             </label>
//           );
//         })}

//         {options.length > limit && (
//           <button
//             onClick={() => setShowAll((p) => !p)}
//             className="text-sm text-indigo-600"
//           >
//             {showAll ? "View Less" : "View More"}
//           </button>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="space-y-6">
//       <div className="bg-white p-5 rounded-xl shadow-sm border">
//         <input
//           value={searchInput}
//           onChange={(e) => setSearchInput(e.target.value)}
//           placeholder="Search Courses..."
//           className="w-full border px-4 py-2 rounded-lg"
//         />
//       </div>

//       <div className="bg-white p-5 rounded-xl shadow-sm border">
//         <h3 className="font-semibold mb-4">Field of Study</h3>
//         {renderOptions(
//           categories,
//           "category",
//           6,
//           showAllCategories,
//           setShowAllCategories,
//         )}
//       </div>

//       <div className="bg-white p-5 rounded-xl shadow-sm border">
//         <h3 className="font-semibold mb-4">Country</h3>
//         {renderOptions(
//           countries,
//           "country",
//           10,
//           showAllCountries,
//           setShowAllCountries,
//         )}
//       </div>
//     </div>
//   );
// }
import { useSearchParams } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import universitiesData from "../data/universities";

const normalize = (str) => str.toLowerCase().replace(/\s+/g, "_");

export default function Sidebar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") || "",
  );
  const [debouncedSearch, setDebouncedSearch] = useState(searchInput);

  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllCountries, setShowAllCountries] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchInput), 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    updateParam("search", debouncedSearch);
  }, [debouncedSearch]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    value ? params.set(key, value) : params.delete(key);
    setSearchParams(params);
  };

  const countries = useMemo(() => {
    const set = new Set();
    Object.values(universitiesData).forEach((region) => {
      Object.keys(region).forEach((country) => set.add(country));
    });
    return [...set].sort();
  }, []);

  const majorSpecialties = [
    "Technology & Engineering",
    "Health & Medicine",
    "Business & Economics",
    "Law & Political Studies",
    "Arts, Design & Media",
    "Humanities & Social Sciences",
    "Natural & Applied Sciences",
    "Architecture & Planning",
    "Agriculture & Life Sciences",
    "Education",
    "Tourism & Languages",
  ];

  const categories = majorSpecialties.map(normalize);

  const renderOptions = (options, key, limit, showAll, setShowAll) => {
    const shown = showAll ? options : options.slice(0, limit);

    return (
      <div className="space-y-2 text-sm">
        {shown.map((opt) => {
          const active = searchParams.get(key) === opt;

          return (
            <label
              key={opt}
              className={`flex justify-between items-center cursor-pointer ${
                active
                  ? "text-purple-700 font-semibold"
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              <span>{opt.replace(/_/g, " ")}</span>
              <input
                type="radio"
                checked={active}
                onChange={() => updateParam(key, opt)}
                className="accent-purple-700"
              />
            </label>
          );
        })}

        {options.length > limit && (
          <button
            onClick={() => setShowAll((p) => !p)}
            className="text-xs text-purple-700"
          >
            {showAll ? "View Less" : "View More"}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 shadow">
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search Courses"
          className="w-full border px-3 py-2 text-sm"
        />
      </div>

      <div className="bg-white p-5 shadow">
        <h3 className="font-bold text-sm mb-4">ALL COURSES</h3>
        {renderOptions(
          categories,
          "category",
          6,
          showAllCategories,
          setShowAllCategories,
        )}
      </div>

      <div className="bg-white p-5 shadow">
        <h3 className="font-bold text-sm mb-4">COUNTRY</h3>
        {renderOptions(
          countries,
          "country",
          10,
          showAllCountries,
          setShowAllCountries,
        )}
      </div>
    </div>
  );
}
