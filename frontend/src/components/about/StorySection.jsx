export default function StorySection() {
  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* TEXT */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Our Story
          </h2>

          <p className="mt-4 text-gray-600">
            GlobalUni was created to simplify the process of finding the right
            university.
          </p>

          <p className="mt-4 text-gray-600">
            It helps students make better decisions through smart filtering and
            recommendations.
          </p>

          <button className="mt-6 bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition">
            Read More
          </button>
        </div>

        {/* IMAGE */}
        <div className="relative group">
          <img
            src="/about-story.jpg"
            alt="students"
            className="rounded-xl shadow-md w-full object-cover"
          />

          <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition rounded-xl"></div>
        </div>
      </div>
    </section>
  );
}
