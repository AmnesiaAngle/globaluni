export default function FeatureCard({ icon, title, text }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition">
      <div className="text-indigo-600 mb-3">{icon}</div>
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{text}</p>
    </div>
  );
}
