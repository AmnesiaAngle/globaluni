// // src/pages/ContactPage.jsx
// import { useState } from "react";
// import Hero from "../components/HeroSection";
// import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin } from "lucide-react";

// export default function ContactPage() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");

//   // handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // handle submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setSuccess("");

//     try {
//       const res = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setSuccess("✅ Message sent successfully!");
//         setForm({
//           name: "",
//           email: "",
//           phone: "",
//           subject: "",
//           message: "",
//         });
//       } else {
//         setSuccess("❌ Failed to send message");
//       }
//     } catch (err) {
//       setSuccess("❌ Server error");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="bg-slate-50 min-h-screen">
//       {/* HERO */}
//       <Hero
//         title="Contact Us"
//         breadcrumbs={[{ name: "Home", link: "/" }, { name: "Contact Us" }]}
//         bgImage="/public/contact-hero.jpg"
//       />

//       {/* CONTENT */}
//       <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
//         {/* LEFT SIDE */}
//         <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 text-white p-8 rounded-2xl shadow-xl">
//           <h2 className="text-2xl font-bold mb-4">
//             <span className="text-indigo-300">Contact</span> Information
//           </h2>

//           <p className="text-indigo-100 mb-6">
//             Feel free to reach out anytime. We're here to guide you through your
//             university journey.
//           </p>

//           <div className="space-y-5 border-t border-white/10 pt-6">
//             <div className="flex items-start gap-3">
//               <MapPin className="mt-1 text-indigo-300" size={20} />
//               <p className="text-sm text-indigo-100">
//                 75k Newcastle St, Ponte Vedra Beach, FL <br />
//                 309382 New York
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <Phone className="text-indigo-300" size={20} />
//               <p className="text-sm text-indigo-100">
//                 0800-123456 (24/7 Support)
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <Mail className="text-indigo-300" size={20} />
//               <p className="text-sm text-indigo-100">info@example.com</p>
//             </div>
//           </div>

//           {/* SOCIAL */}
//           <div className="mt-8 border-t border-white/10 pt-6">
//             <p className="mb-4 font-semibold text-indigo-200">Follow Us</p>

//             <div className="flex gap-3">
//               {[Facebook, Twitter, Linkedin].map((Icon, i) => (
//                 <div
//                   key={i}
//                   className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-indigo-400 hover:text-black transition cursor-pointer"
//                 >
//                   <Icon size={18} />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="bg-white p-8 rounded-2xl shadow-xl">
//           <h2 className="text-2xl font-bold mb-2 text-slate-800">
//             <span className="border-l-4 border-indigo-500 pl-3 mr-2">
//               Get In
//             </span>
//             Touch
//           </h2>

//           <p className="text-slate-500 mb-8 text-sm">
//             Send us a message and we’ll respond as soon as possible.
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* ROW 1 */}
//             <div className="grid md:grid-cols-2 gap-6">
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Your Name"
//                 required
//                 className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
//               />

//               <input
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 placeholder="Your Email Address"
//                 required
//                 className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
//               />
//             </div>

//             {/* ROW 2 */}
//             <div className="grid md:grid-cols-2 gap-6">
//               <input
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 placeholder="Your Phone"
//                 className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
//               />

//               <input
//                 name="subject"
//                 value={form.subject}
//                 onChange={handleChange}
//                 placeholder="Subject"
//                 className="border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2"
//               />
//             </div>

//             {/* MESSAGE */}
//             <textarea
//               name="message"
//               value={form.message}
//               onChange={handleChange}
//               placeholder="Type Message"
//               rows="5"
//               required
//               className="w-full border-b border-slate-300 focus:outline-none focus:border-indigo-500 py-2 resize-none"
//             />

//             {/* BUTTON */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md transition shadow-md"
//             >
//               {loading ? "Sending..." : "Send Message"}
//             </button>

//             {/* STATUS */}
//             {success && <p className="text-sm mt-2 text-gray-600">{success}</p>}
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

import Hero from "../components/HeroSection";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero
        title="Contact Us"
        breadcrumbs={[{ name: "Home", link: "/" }, { name: "Contact Us" }]}
        bgImage="/contact-hero.jpg"
      />
      <ContactSection />
    </div>
  );
}
