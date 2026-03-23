export default function ChooseCard({ img, icon, title }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden group">
      <div className="relative">
        <img src={img} alt="" className="w-full h-48 object-cover" />

        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-3 rounded-full shadow">
          <div className="text-indigo-600">{icon}</div>
        </div>
      </div>

      <div className="pt-10 pb-6 text-center">
        <h3 className="font-semibold text-gray-800">{title}</h3>

        <button className="mt-3 bg-yellow-400 px-4 py-1 rounded-full text-sm hover:bg-yellow-500 transition">
          View More
        </button>
      </div>
    </div>
  );
}
