import FeatureCard from "./FeatureCard";
import { Award, MessageCircle, Medal, Users } from "lucide-react";

export default function AboutIntro() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
      {/* LEFT */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Find your perfect university
          <br />
          <span className="text-indigo-600">with ease</span>
        </h2>

        <p className="mt-6 text-gray-600">
          GlobalUni helps students discover universities that match their needs,
          goals, and preferences.
        </p>

        <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
          Explore Now
        </button>
      </div>

      {/* RIGHT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FeatureCard
          icon={<Award />}
          title="Smart Recommendations"
          text="Tailored suggestions."
        />
        <FeatureCard
          icon={<MessageCircle />}
          title="Easy to Use"
          text="Simple interface."
        />
        <FeatureCard
          icon={<Medal />}
          title="Quality Data"
          text="Well structured data."
        />
        <FeatureCard
          icon={<Users />}
          title="Student Focused"
          text="Built for students."
        />
      </div>
    </section>
  );
}
