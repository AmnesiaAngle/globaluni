import { FiUser, FiBookmark, FiStar, FiLogOut } from "react-icons/fi";

export default function Sidebar({
  activeTab,
  setActiveTab,
  profileComplete,
  handleLogout,
  user,
  profile,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
      {/* Avatar */}
      <img
        src={
          profile.profile_picture ||
          `https://ui-avatars.com/api/?name=${user.name}`
        }
        className="w-20 h-20 rounded-full mx-auto mb-3 border"
      />

      <h2 className="font-semibold">{user.name}</h2>
      <p className="text-xs text-gray-500 mb-4">{user.email}</p>

      <div className="space-y-2 text-left mt-4">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`w-full px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
            activeTab === "dashboard"
              ? "bg-indigo-600 text-white"
              : "hover:bg-gray-100"
          }`}
        >
          <FiStar /> Dashboard
        </button>

        <button
          onClick={() => setActiveTab("saved")}
          className={`w-full px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
            activeTab === "saved"
              ? "bg-indigo-600 text-white"
              : "hover:bg-gray-100"
          }`}
        >
          <FiBookmark /> Saved
        </button>

        <button
          onClick={() => setActiveTab("profile")}
          className={`w-full px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
            activeTab === "profile"
              ? "bg-indigo-600 text-white"
              : "hover:bg-gray-100"
          }`}
        >
          <FiUser /> Profile
        </button>

        <button
          onClick={handleLogout}
          className="w-full px-3 py-2 rounded-lg text-sm flex items-center gap-2 text-red-600 hover:bg-red-50"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </div>
  );
}
