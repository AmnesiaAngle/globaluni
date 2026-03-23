// src/components/HeroBoxes.jsx
import { useNavigate } from "react-router-dom";
import {
  FaUniversity,
  FaRegQuestionCircle,
  FaInfoCircle,
} from "react-icons/fa";

export default function HeroBoxes() {
  const navigate = useNavigate();

  const boxes = [
    {
      title: "Explore Universities",
      action: () => navigate("/universities"),
      img: "/hero-box-1.jpg",
      icon: <FaUniversity size={28} />,
    },
    {
      title: "How It Works",
      action: () => navigate("/how-it-works"),
      img: "/hero-box-2.jpg",
      icon: <FaRegQuestionCircle size={28} />,
    },
    {
      title: "About Us",
      action: () => navigate("/about"),
      img: "/hero-box-3.jpg",
      icon: <FaInfoCircle size={28} />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-8">
        {boxes.map((box, i) => (
          <div
            key={i}
            onClick={box.action}
            className="relative bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group transition-transform transform hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Image */}
            <div className="h-44 overflow-hidden rounded-t-xl">
              <img
                src={box.img}
                alt={box.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            {/* Icon bridging image and text */}
            <div className="flex justify-center -mt-8 z-20 relative">
              <div className="bg-indigo-600 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white">
                {box.icon}
              </div>
            </div>

            {/* Text content */}
            <div className="pt-6 pb-5 px-4 text-center relative z-20">
              <h3 className="text-lg font-semibold text-gray-800">
                {box.title}
              </h3>
              <button className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition">
                View More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
