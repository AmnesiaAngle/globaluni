import ChooseCard from "./ChooseCard";
import { GraduationCap, BookOpen, Library } from "lucide-react";

export default function WhyChoose() {
  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          WHY CHOOSE <span className="text-indigo-600">GLOBALUNI</span>
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          A simple platform to help students find the best universities.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <ChooseCard
            img="/about1.jpg"
            icon={<GraduationCap />}
            title="Top Universities"
          />
          <ChooseCard
            img="/about2.jpg"
            icon={<BookOpen />}
            title="Learn Easily"
          />
          <ChooseCard
            img="/about3.jpg"
            icon={<Library />}
            title="Resources & Info"
          />
        </div>
      </div>
    </section>
  );
}
