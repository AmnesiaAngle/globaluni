// import Hero from "../components/HeroSection";
// import {
//   Award,
//   MessageCircle,
//   Medal,
//   Users,
//   BookOpen,
//   Library,
//   GraduationCap,
// } from "lucide-react";

// export default function AboutUsPage() {
//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* HERO */}
//       <Hero
//         title="About GlobalUni"
//         breadcrumbs={[{ name: "Home", link: "/" }, { name: "About Us" }]}
//         bgImage="/hero-placeholder.jpg"
//       />

//       <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
//         {/* LEFT */}
//         <div>
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
//             Find your perfect university
//             <br />
//             <span className="text-indigo-600">with ease</span>
//           </h2>

//           <p className="mt-6 text-gray-600">
//             GlobalUni helps students discover universities that match their
//             needs, goals, and preferences. The platform simplifies the search
//             process and provides a clean and intuitive experience.
//           </p>

//           <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
//             Explore Now
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <FeatureCard
//             icon={<Award />}
//             title="Smart Recommendations"
//             text="Universities tailored to your interests."
//           />
//           <FeatureCard
//             icon={<MessageCircle />}
//             title="Easy to Use"
//             text="Clean and intuitive interface."
//           />
//           <FeatureCard
//             icon={<Medal />}
//             title="Quality Data"
//             text="Well organized university data."
//           />
//           <FeatureCard
//             icon={<Users />}
//             title="Student Focused"
//             text="Designed for students needs."
//           />
//         </div>
//       </section>

//       <section className="bg-gray-100 py-20 px-6">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//             WHY CHOOSE <span className="text-indigo-600">GLOBALUNI</span>
//           </h2>
//           <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
//             A simple and powerful platform designed to help students find the
//             best universities worldwide.
//           </p>

//           <div className="grid md:grid-cols-3 gap-8 mt-12">
//             <ChooseCard
//               img="/about1.jpg"
//               icon={<GraduationCap />}
//               title="Top Universities"
//             />
//             <ChooseCard
//               img="/about2.jpg"
//               icon={<BookOpen />}
//               title="Learn Easily"
//             />
//             <ChooseCard
//               img="/about3.jpg"
//               icon={<Library />}
//               title="Resources & Info"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-white py-16">
//         <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8">
//           <Stat number="3000+" label="Universities Listed" />
//           <Stat number="2500+" label="Happy Students" />
//           <Stat number="1500+" label="Search Queries" />
//           <Stat number="1000+" label="Saved Universities" />
//         </div>
//       </section>

//       <section className="bg-gray-100 py-20 px-6">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           {/* TEXT */}
//           <div>
//             <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//               Our Story
//             </h2>

//             <p className="mt-4 text-gray-600 leading-relaxed">
//               GlobalUni was created to simplify the process of finding the right
//               university. Many students struggle to choose where to study, and
//               our platform provides a clear and structured solution.
//             </p>

//             <p className="mt-4 text-gray-600 leading-relaxed">
//               By combining modern design with powerful filtering and
//               recommendation systems, GlobalUni helps students make better
//               decisions about their academic future.
//             </p>

//             <button className="mt-6 bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition">
//               Read More
//             </button>
//           </div>

//           {/* IMAGE */}
//           <div className="relative group">
//             <img
//               src="/about-story.jpg"
//               alt="students"
//               className="rounded-xl shadow-md w-full object-cover"
//             />

//             {/* Overlay effect */}
//             <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition rounded-xl"></div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// function FeatureCard({ icon, title, text }) {
//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
//       <div className="text-indigo-600 mb-3">{icon}</div>
//       <h3 className="font-semibold text-gray-800">{title}</h3>
//       <p className="text-gray-500 text-sm mt-2">{text}</p>
//     </div>
//   );
// }

// function ChooseCard({ img, icon, title }) {
//   return (
//     <div className="bg-white rounded-xl shadow-md overflow-hidden group">
//       <div className="relative">
//         <img src={img} alt="" className="w-full h-48 object-cover" />

//         <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-3 rounded-full shadow">
//           <div className="text-indigo-600">{icon}</div>
//         </div>
//       </div>

//       <div className="pt-10 pb-6 text-center">
//         <h3 className="font-semibold text-gray-800">{title}</h3>
//         <button className="mt-3 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm hover:bg-yellow-500 transition">
//           View More
//         </button>
//       </div>
//     </div>
//   );
// }

// function Stat({ number, label }) {
//   return (
//     <div>
//       <h3 className="text-3xl font-bold text-indigo-600">{number}</h3>
//       <p className="text-gray-500 mt-2 text-sm">{label}</p>
//     </div>
//   );
// }

import Hero from "../components/HeroSection";
import AboutIntro from "../components/about/AboutIntro";
import WhyChoose from "../components/about/WhyChoose";
import StatsSection from "../components/about/StatsSection";
import StorySection from "../components/about/StorySection";

export default function AboutUsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Hero
        title="About GlobalUni"
        breadcrumbs={[{ name: "Home", link: "/" }, { name: "About Us" }]}
        bgImage="/about-hero.jpg"
      />

      <AboutIntro />
      <WhyChoose />
      <StatsSection />
      <StorySection />
    </div>
  );
}
