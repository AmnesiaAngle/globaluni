export default function DashboardHeader({ profile, user }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
      <img
        src={
          profile.profile_picture ||
          "https://ui-avatars.com/api/?name=" + user.name
        }
        className="w-16 h-16 rounded-full border"
      />

      <div>
        <h1 className="text-xl font-semibold">Welcome back, {user.name}</h1>
        <p className="text-gray-500 text-sm">
          Discover universities tailored for you.
        </p>
      </div>
    </div>
  );
}
