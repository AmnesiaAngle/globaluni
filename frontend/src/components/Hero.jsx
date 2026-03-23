// // src/components/Hero.jsx
// import RegisterCard from "./RegisterCard";
// import { useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function Hero({ bgImage }) {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   return (
//     <section
//       className="relative min-h-screen flex items-center bg-cover bg-center"
//       style={{
//         backgroundImage: `url(${bgImage || "/default-hero.jpg"})`,
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/50"></div>

//       <div className="relative max-w-7xl mx-auto px-6 w-full">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Left Side - Text */}
//           <div className="text-white z-10">
//             <span className="inline-block mb-4 px-5 py-2 rounded-full bg-indigo-600/30 text-indigo-200 text-xs uppercase tracking-widest">
//               Study Abroad Made Simple
//             </span>

//             <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold leading-tight">
//               Discover & Apply to <br />
//               <span className="text-indigo-400">Universities Worldwide</span>
//             </h1>

//             <p className="mt-6 text-gray-200 max-w-xl text-lg">
//               Search universities, explore programs, and apply online — all in
//               one place.
//             </p>

//             <div className="mt-10 flex flex-col sm:flex-row gap-5">
//               <button
//                 onClick={() => navigate("/universities")}
//                 className="bg-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
//               >
//                 Explore Universities
//               </button>

//               <button
//                 onClick={() => navigate("/how-it-works")}
//                 className="border border-white/70 px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-black transition"
//               >
//                 How It Works
//               </button>
//             </div>
//           </div>

//           {/* Right Side - Register Card */}
//           {!user && (
//             <div className="z-10">
//               <RegisterCard />
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import { useEffect, useState } from "react";
import HeroBoxes from "./HeroBoxes";

export default function Hero() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <>
      <section className="relative h-[80vh] flex flex-col justify-between text-center overflow-visible">
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex-1 flex items-end justify-center">
          <div className="max-w-3xl px-6">
            <span className="block mb-4 text-sm tracking-widest text-indigo-300 uppercase">
              Study Abroad Made Simple
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Discover & Explore <br />
              <span className="text-indigo-400">Universities Worldwide</span>
            </h1>

            <p className="mt-5 text-gray-200 text-lg">
              Browse universities, explore programs, and find the perfect fit
              all in one place.
            </p>
          </div>
        </div>

        <div className="relative z-20 translate-y-1/2">
          <HeroBoxes />
        </div>
      </section>

      <div className="h-[20vh] bg-white"></div>
    </>
  );
}
