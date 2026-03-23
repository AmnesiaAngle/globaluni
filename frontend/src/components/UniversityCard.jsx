// import { MapPin, ArrowRight, Bookmark, Star } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useState, useEffect, useMemo } from "react";

// export default function UniversityCard({ university }) {
//   const [user, setUser] = useState(null);
//   const [saved, setSaved] = useState(false);

//   // ⭐ FAKE STABLE RATING (based on name)
//   const rating = useMemo(() => {
//     let hash = 0;
//     for (let i = 0; i < university.name.length; i++) {
//       hash += university.name.charCodeAt(i);
//     }
//     return (hash % 5) + 1; // 1 → 5 stars
//   }, [university.name]);

//   // 🧠 Fake review count
//   const reviews = useMemo(() => {
//     return Math.floor((rating * 37) % 200) + 10;
//   }, [rating]);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) return;

//     const userObj = JSON.parse(storedUser);
//     setUser(userObj);

//     const checkSaved = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/saved-universities/check/${userObj.id}/${encodeURIComponent(
//             university.name,
//           )}`,
//         );
//         const data = await res.json();
//         setSaved(data.saved);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     checkSaved();
//   }, [university.name]);

//   const toggleSave = async () => {
//     if (!user) return alert("Please login first");

//     const endpoint = saved
//       ? "http://localhost:5000/api/saved-universities/remove"
//       : "http://localhost:5000/api/saved-universities";

//     const body = saved
//       ? { user_id: user.id, name: university.name }
//       : {
//           user_id: user.id,
//           name: university.name,
//           city: university.city,
//           country: university.country,
//           image: university.image,
//         };

//     try {
//       const res = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });

//       const data = await res.json();
//       if (data.success) setSaved(!saved);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border">
//       {/* IMAGE */}
//       <div className="relative h-48 overflow-hidden">
//         <img
//           src={university.image}
//           alt={university.name}
//           className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//         />

//         {/* COUNTRY BADGE */}
//         <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow">
//           <MapPin size={12} className="text-indigo-600" />
//           {university.country}
//         </div>
//       </div>

//       {/* CONTENT */}
//       <div className="p-5 flex flex-col">
//         {/* TITLE */}
//         <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
//           {university.name}
//         </h3>

//         <p className="text-sm text-gray-500 mt-1">{university.city}</p>

//         {/* ⭐ RATING */}
//         <div className="flex items-center gap-1 mt-3">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               size={14}
//               className={
//                 i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
//               }
//             />
//           ))}
//           <span className="text-xs text-gray-500 ml-2">({reviews})</span>
//         </div>

//         {/* ACTIONS */}
//         <div className="mt-5 flex items-center justify-between">
//           <Link
//             to={`/universities/${encodeURIComponent(university.name)}`}
//             className="flex items-center gap-2 text-indigo-600 font-semibold text-sm hover:text-indigo-700"
//           >
//             View Details
//             <ArrowRight size={16} />
//           </Link>

//           {/* 🔒 SAVE BUTTON (UNCHANGED) */}
//           {user && (
//             <button
//               onClick={toggleSave}
//               className={`p-2 rounded-lg transition ${
//                 saved
//                   ? "bg-green-600 text-white"
//                   : "bg-indigo-600 text-white hover:bg-indigo-700"
//               }`}
//             >
//               <Bookmark size={16} />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { MapPin, ArrowRight, Bookmark, Star } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useState, useEffect, useMemo } from "react";

// export default function UniversityCard({ university }) {
//   const [user, setUser] = useState(null);
//   const [saved, setSaved] = useState(false);

//   const rating = useMemo(() => {
//     let hash = 0;
//     for (let i = 0; i < university.name.length; i++) {
//       hash += university.name.charCodeAt(i);
//     }
//     return (hash % 5) + 1;
//   }, [university.name]);

//   const reviews = useMemo(() => {
//     return Math.floor((rating * 37) % 200) + 10;
//   }, [rating]);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) return;

//     const userObj = JSON.parse(storedUser);
//     setUser(userObj);

//     const checkSaved = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/saved-universities/check/${userObj.id}/${encodeURIComponent(
//             university.name,
//           )}`,
//         );
//         const data = await res.json();
//         setSaved(data.saved);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     checkSaved();
//   }, [university.name]);

//   const toggleSave = async () => {
//     if (!user) return alert("Please login first");

//     const endpoint = saved
//       ? "http://localhost:5000/api/saved-universities/remove"
//       : "http://localhost:5000/api/saved-universities";

//     const body = saved
//       ? { user_id: user.id, name: university.name }
//       : {
//           user_id: user.id,
//           name: university.name,
//           city: university.city,
//           country: university.country,
//           image: university.image,
//         };

//     try {
//       const res = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });

//       const data = await res.json();
//       if (data.success) setSaved(!saved);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="bg-white border shadow-sm hover:shadow-md transition overflow-hidden">
//       {/* IMAGE */}
//       <div className="relative h-40">
//         <img
//           src={university.image}
//           alt={university.name}
//           className="w-full h-full object-cover"
//         />

//         <div className="absolute top-2 left-2 bg-white text-xs px-2 py-1 shadow">
//           {university.country}
//         </div>
//       </div>

//       {/* CONTENT */}
//       <div className="p-4">
//         <h3 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
//           {university.name}
//         </h3>

//         <p className="text-xs text-gray-500 mt-1">{university.city}</p>

//         {/* REVIEWS */}
//         <div className="flex items-center justify-between mt-3 text-xs">
//           <span className="text-gray-500">{reviews} Review</span>

//           <div className="flex">
//             {[...Array(5)].map((_, i) => (
//               <Star
//                 key={i}
//                 size={12}
//                 className={
//                   i < rating
//                     ? "text-purple-700 fill-purple-700"
//                     : "text-gray-300"
//                 }
//               />
//             ))}
//           </div>
//         </div>

//         {/* PRICE (UI ONLY) */}
//         <div className="flex justify-between items-center mt-2">
//           <span className="text-xs text-gray-400 line-through">$180</span>
//           <span className="text-base font-bold text-gray-900">$120</span>
//         </div>

//         {/* ACTIONS */}
//         <div className="flex items-center justify-between mt-4">
//           <Link
//             to={`/universities/${encodeURIComponent(university.name)}`}
//             className="text-purple-700 text-sm font-semibold flex items-center gap-1"
//           >
//             View Details
//             <ArrowRight size={14} />
//           </Link>

//           {user && (
//             <button
//               onClick={toggleSave}
//               className={`p-2 ${
//                 saved
//                   ? "bg-green-600 text-white"
//                   : "bg-purple-700 text-white hover:bg-purple-800"
//               }`}
//             >
//               <Bookmark size={14} />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import { MapPin, ArrowRight, Bookmark, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";

export default function UniversityCard({ university }) {
  const [user, setUser] = useState(null);
  const [saved, setSaved] = useState(false);

  const rating = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < university.name.length; i++) {
      hash += university.name.charCodeAt(i);
    }
    return (hash % 5) + 1;
  }, [university.name]);

  const reviews = useMemo(() => {
    return Math.floor((rating * 37) % 200) + 10;
  }, [rating]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    const userObj = JSON.parse(storedUser);
    setUser(userObj);

    const checkSaved = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/saved-universities/check/${userObj.id}/${encodeURIComponent(
            university.name,
          )}`,
        );
        const data = await res.json();
        setSaved(data.saved);
      } catch (err) {
        console.error(err);
      }
    };

    checkSaved();
  }, [university.name]);

  const toggleSave = async () => {
    if (!user) return alert("Please login first");

    const endpoint = saved
      ? "http://localhost:5000/api/saved-universities/remove"
      : "http://localhost:5000/api/saved-universities";

    const body = saved
      ? { user_id: user.id, name: university.name }
      : {
          user_id: user.id,
          name: university.name,
          city: university.city,
          country: university.country,
          image: university.image,
        };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (data.success) setSaved(!saved);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-md shadow-sm  hover:shadow-lg transition overflow-hidden">
      {/* IMAGE */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={university.image}
          alt={university.name}
          className="w-full h-full object-cover"
        />

        {/* COUNTRY */}
        <div className="absolute top-3 left-3 bg-white text-xs px-2 py-1 shadow">
          {university.country}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 text-center">
        {/* TITLE */}
        <h3 className="text-sm font-semibold text-gray-800 leading-snug">
          {university.name}
        </h3>

        {/* CATEGORY FAKE LABEL */}
        <p className="text-xs text-gray-500 mt-1">Programming</p>

        {/* FOOTER */}
        <div className="mt-4 border-t pt-3 flex items-center justify-between text-xs">
          {/* REVIEWS */}
          <span className="text-gray-500">{reviews} Review</span>

          {/* STARS */}
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < rating
                    ? "text-purple-700 fill-purple-700"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="mt-3 flex justify-between items-center">
          {/* <Link
            to={`/universities/${encodeURIComponent(university.name)}`}
            className="text-purple-700 text-xs font-semibold flex items-center gap-1"
          >
            View Details
            <ArrowRight size={13} />
          </Link> */}
          <Link
            to={`/universities/${encodeURIComponent(university.name)}`}
            state={{ university }}
            className="text-purple-700 text-xs font-semibold flex items-center gap-1"
          >
            View Details
            <ArrowRight size={13} />
          </Link>

          {user && (
            <button
              onClick={toggleSave}
              className={`p-1.5 ${
                saved
                  ? "bg-green-600 text-white"
                  : "bg-purple-700 text-white hover:bg-purple-800"
              }`}
            >
              <Bookmark size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
