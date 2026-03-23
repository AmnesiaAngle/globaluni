// // src/pages/HowItWorksPage.jsx
// import React from "react";
// import { CheckCircle, Search, BookOpen, Send } from "lucide-react";
// import { Link } from "react-router-dom";

// export default function HowItWorksPage() {
//   const steps = [
//     {
//       icon: <Search className="w-12 h-12 text-indigo-600 mb-4" />,
//       title: "Search Universities",
//       description:
//         "Easily find universities by name, country, or field of study using our powerful search and filters.",
//     },
//     {
//       icon: <BookOpen className="w-12 h-12 text-indigo-600 mb-4" />,
//       title: "Explore Programs",
//       description:
//         "View available courses, fields of study, and program details to choose the right fit for you.",
//     },
//     {
//       icon: <Send className="w-12 h-12 text-indigo-600 mb-4" />,
//       title: "Apply Online",
//       description:
//         "Submit your application directly through our platform and track your progress with ease.",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-indigo-600 to-indigo-400 text-white py-32 text-center overflow-hidden">
//         <div className="container mx-auto px-6 relative z-10">
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
//             How It Works
//           </h1>
//           <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10">
//             Studying abroad has never been easier. Follow these simple steps to
//             find and apply to universities worldwide.
//           </p>
//           <Link
//             to="/universities"
//             className="inline-block bg-white text-indigo-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
//           >
//             Explore Universities
//           </Link>
//         </div>
//         <div className="absolute inset-0 opacity-10">
//           {/* Decorative pattern */}
//           <svg
//             className="w-full h-full"
//             fill="none"
//             viewBox="0 0 1440 320"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               fill="#ffffff"
//               fillOpacity="0.05"
//               d="M0,192L60,170.7C120,149,240,107,360,106.7C480,107,600,149,720,154.7C840,160,960,128,1080,122.7C1200,117,1320,139,1380,149.3L1440,160L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
//             ></path>
//           </svg>
//         </div>
//       </section>

//       {/* Steps Section */}
//       <section className="py-24 container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold mb-4">3 Easy Steps</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             From searching to applying, our platform guides you through the
//             entire process.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-10">
//           {steps.map((step, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center text-center hover:shadow-2xl transition transform hover:-translate-y-2"
//             >
//               <div className="text-indigo-600 mb-4">{step.icon}</div>
//               <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
//               <p className="text-gray-600">{step.description}</p>
//               <span className="mt-6 inline-block text-indigo-600 font-bold text-2xl">
//                 Step {index + 1}
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Call to Action */}
//       <section className="py-20 text-center bg-indigo-50">
//         <h2 className="text-3xl md:text-4xl font-bold mb-6">
//           Ready to start your journey?
//         </h2>
//         <p className="text-gray-600 mb-8 max-w-xl mx-auto">
//           Explore universities, programs, and apply online — all in one place.
//         </p>
//         <Link
//           to="/universities"
//           className="inline-block bg-indigo-600 text-white font-semibold px-10 py-4 rounded-xl hover:bg-indigo-700 transition"
//         >
//           Explore Universities
//         </Link>
//       </section>
//     </div>
//   );
// }

// src/pages/HowItWorksPage.jsx
import React from "react";
import { CheckCircle, Search, BookOpen, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <Search className="w-12 h-12 text-indigo-600 mb-4" />,
      title: "Search Universities",
      description:
        "Easily find universities by name, country, or field of study using our powerful search and filters.",
    },
    {
      icon: <BookOpen className="w-12 h-12 text-indigo-600 mb-4" />,
      title: "Explore Programs",
      description:
        "View available courses, fields of study, and program details to discover what suits you best.",
    },
    {
      icon: <Compass className="w-12 h-12 text-indigo-600 mb-4" />,
      title: "Discover Opportunities",
      description:
        "Navigate different programs and universities to find your ideal study path without leaving the platform.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-indigo-400 text-white py-32 text-center overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            How It Works
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Studying abroad has never been easier. Follow these simple steps to
            find and explore universities worldwide.
          </p>
          <Link
            to="/universities"
            className="inline-block bg-white text-indigo-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
          >
            Explore Universities
          </Link>
        </div>
        <div className="absolute inset-0 opacity-10">
          {/* Decorative pattern */}
          <svg
            className="w-full h-full"
            fill="none"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#ffffff"
              fillOpacity="0.05"
              d="M0,192L60,170.7C120,149,240,107,360,106.7C480,107,600,149,720,154.7C840,160,960,128,1080,122.7C1200,117,1320,139,1380,149.3L1440,160L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">3 Easy Steps</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From searching to discovering, our platform guides you through the
            entire process.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center text-center hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="text-indigo-600 mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              <span className="mt-6 inline-block text-indigo-600 font-bold text-2xl">
                Step {index + 1}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center bg-indigo-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to start your journey?
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Explore universities, browse programs, and discover the perfect fit —
          all in one place.
        </p>
        <Link
          to="/universities"
          className="inline-block bg-indigo-600 text-white font-semibold px-10 py-4 rounded-xl hover:bg-indigo-700 transition"
        >
          Explore Universities
        </Link>
      </section>
    </div>
  );
}
