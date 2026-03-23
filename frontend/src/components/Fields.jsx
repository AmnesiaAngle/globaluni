// import { useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import fields from "../data/fields";

// export default function Fields() {
//   const scrollRef = useRef();
//   const navigate = useNavigate();

//   // 🔥 MUST match Sidebar EXACTLY
//   const normalize = (str) => str.toLowerCase().replace(/\s+/g, "_");

//   const scroll = (direction) => {
//     const { current } = scrollRef;
//     current.scrollBy({
//       left: direction === "left" ? -300 : 300,
//       behavior: "smooth",
//     });
//   };

//   const handleClick = (fieldTitle) => {
//     const category = normalize(fieldTitle);
//     navigate(`/universities?category=${category}`);
//   };

//   return (
//     <section className="py-24 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-10">
//           <div>
//             <div className="flex items-center gap-2 mb-2">
//               <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
//               <span className="text-gray-800 font-semibold">
//                 Popular Fields
//               </span>
//             </div>

//             <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
//               Explore Fields of Study
//             </h2>

//             <p className="mt-2 text-gray-600 max-w-md">
//               Discover top academic fields and explore programs worldwide.
//             </p>
//           </div>

//           {/* Arrows */}
//           <div className="flex gap-3">
//             <button
//               onClick={() => scroll("left")}
//               className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
//             >
//               ←
//             </button>

//             <button
//               onClick={() => scroll("right")}
//               className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
//             >
//               →
//             </button>
//           </div>
//         </div>

//         {/* Slider */}
//         <div
//           ref={scrollRef}
//           className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
//         >
//           {fields.map((field, index) => (
//             <div
//               key={index}
//               onClick={() => handleClick(field.title)}
//               className="min-w-[280px] cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
//             >
//               {/* Image */}
//               <img
//                 src={field.image}
//                 alt={field.title}
//                 className="h-44 w-full object-cover rounded-t-xl"
//               />

//               {/* Content */}
//               <div className="p-4">
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   {field.title}
//                 </h3>

//                 <p className="text-sm text-gray-500 mt-1">{field.count}</p>

//                 <div className="flex justify-end mt-4">
//                   <span className="text-indigo-600 font-semibold text-sm">
//                     Explore →
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Hide scrollbar */}
//       <style>
//         {`
//           .no-scrollbar::-webkit-scrollbar {
//             display: none;
//           }
//           .no-scrollbar {
//             -ms-overflow-style: none;
//             scrollbar-width: none;
//           }
//         `}
//       </style>
//     </section>
//   );
// }
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import fields from "../data/fields";

export default function Fields() {
  const scrollRef = useRef();
  const navigate = useNavigate();

  const normalize = (str) => str.toLowerCase().replace(/\s+/g, "_");

  const scroll = (direction) => {
    const { current } = scrollRef;
    current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  const handleClick = (fieldTitle) => {
    const category = normalize(fieldTitle);

    // 🔥 FIX: encode URL
    const encodedCategory = encodeURIComponent(category);

    navigate(`/universities?category=${encodedCategory}`);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Explore Fields of Study
            </h2>
            <p className="text-gray-600 mt-2">
              Discover top academic fields worldwide.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 bg-indigo-500 text-white rounded"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 bg-indigo-500 text-white rounded"
            >
              →
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar"
        >
          {fields.map((field, index) => (
            <div
              key={index}
              onClick={() => handleClick(field.title)}
              className="min-w-[280px] cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition hover:-translate-y-2"
            >
              <img
                src={field.image}
                alt={field.title}
                className="h-44 w-full object-cover rounded-t-xl"
              />

              <div className="p-4">
                <h3 className="font-semibold">{field.title}</h3>
                <p className="text-sm text-gray-500">{field.count}</p>

                <span className="text-indigo-600 text-sm mt-2 inline-block">
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </section>
  );
}
