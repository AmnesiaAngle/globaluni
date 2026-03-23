import RegisterCard from "../components/RegisterCard";
import { FiBook } from "react-icons/fi";

export default function Register() {
  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-2/5 bg-gradient-to-br from-indigo-800 to-indigo-600 relative items-center justify-center">
        {/* Optional overlay if you want a slight dark effect */}
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative text-white text-center px-8 z-10">
          <span className="inline-block mb-4 px-4 py-2 rounded-full bg-indigo-600/30 text-indigo-200 text-xs uppercase tracking-widest">
            Welcome
          </span>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="text-indigo-400 text-4xl">
              <FiBook />
            </div>
            <h1 className="text-3xl font-extrabold">GlobalUni</h1>
          </div>

          <p className="mt-4 text-gray-200 text-sm">
            Join GlobalUni and start exploring universities worldwide
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-3/5 flex items-center justify-center bg-gray-50 p-6">
        <RegisterCard />
      </div>
    </div>
  );
}
