// import { Globe } from "lucide-react";

// export default function UniversityInfo({ description, website }) {
//   return (
//     <div className="space-y-10">
//       {/* About Section */}
//       <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-3xl p-10 text-center shadow-xl">
//         <h2 className="text-3xl font-bold text-white mb-5">About</h2>
//         <p className="text-gray-300/90 leading-relaxed whitespace-pre-line text-base md:text-lg">
//           {description}
//         </p>
//       </div>

//       {/* Website Section */}
//       {website && (
//         <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 flex flex-col items-center justify-center gap-5 shadow-[0_10px_25px_rgba(0,0,0,0.3)] text-center transition-transform hover:scale-105 duration-300">
//           <div className="flex items-center gap-3">
//             <Globe className="w-6 h-6 text-white" />
//             <span className="text-white font-semibold text-lg">
//               Official Website
//             </span>
//           </div>

//           <a
//             href={website}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block px-7 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition duration-300"
//           >
//             Visit
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }

export default function UniversityInfo({ description }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Course Description</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Learning Outcomes</h2>
        <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
          <li>Practical training included</li>
          <li>Beginner to advanced</li>
          <li>Real-world experience</li>
        </ul>
      </div>
    </div>
  );
}
