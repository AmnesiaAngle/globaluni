export default function Stat({ number, label }) {
  return (
    <div>
      <h3 className="text-3xl font-bold text-indigo-600">{number}</h3>
      <p className="text-gray-500 mt-2 text-sm">{label}</p>
    </div>
  );
}
