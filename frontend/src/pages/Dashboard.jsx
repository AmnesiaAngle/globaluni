// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import universitiesData from "../data/universities";
// import UniversityCard from "../components/UniversityCard";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [showProfileForm, setShowProfileForm] = useState(false);

//   const [profile, setProfile] = useState({
//     study_country: "",
//     field_of_study: "",
//     education_level: "",
//     profile_picture: "",
//   });

//   const [savedUnis, setSavedUnis] = useState([]);
//   const [recommended, setRecommended] = useState([]);

//   const navigate = useNavigate();

//   // Fetch user, profile, and saved universities
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) navigate("/login");
//     else {
//       const parsedUser = JSON.parse(storedUser);
//       setUser(parsedUser);

//       fetch(`http://localhost:5000/api/profile/${parsedUser.id}`)
//         .then((res) => res.json())
//         .then((data) => {
//           setProfile({
//             study_country: data.profile?.study_country || "",
//             field_of_study: data.profile?.field_of_study || "",
//             education_level: data.profile?.education_level || "",
//             profile_picture: data.profile?.profile_picture || "",
//           });
//         });

//       fetch(
//         `http://localhost:5000/api/saved-universities/user/${parsedUser.id}`,
//       )
//         .then((res) => res.json())
//         .then((data) => setSavedUnis(data));
//     }
//   }, [navigate]);

//   // Update recommended universities based on profile
//   useEffect(() => {
//     if (!profile.study_country) return;

//     let countryUnis = [];
//     Object.values(universitiesData).forEach((region) => {
//       if (region[profile.study_country])
//         countryUnis = region[profile.study_country];
//     });

//     let filtered = countryUnis;
//     if (profile.field_of_study) {
//       const byField = countryUnis.filter((uni) =>
//         uni.categories.includes(profile.field_of_study),
//       );
//       if (byField.length) filtered = byField;
//     }

//     const shuffled = [...filtered].sort(() => 0.5 - Math.random());
//     setRecommended(shuffled.slice(0, 6));
//   }, [profile]);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   const handleChange = (e) => {
//     setProfile({ ...profile, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("http://localhost:5000/api/profile", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ user_id: user.id, ...profile }),
//     });

//     const data = await res.json();
//     if (data.success) setShowProfileForm(false);
//   };

//   if (!user) return null;

//   const profileComplete =
//     profile.study_country && profile.field_of_study && profile.education_level;

//   return (
//     <div className="min-h-screen bg-gray-100 py-10 px-6">
//       <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
//         {/* SIDEBAR */}
//         <div className="col-span-12 md:col-span-3">
//           <div className="bg-white rounded-2xl shadow-md p-6 text-center">
//             <img
//               src={
//                 profile.profile_picture ||
//                 `https://ui-avatars.com/api/?name=${user.name}`
//               }
//               className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-100"
//             />
//             <h2 className="font-bold text-lg">{user.name}</h2>
//             <p className="text-sm text-gray-500 mb-4">{user.email || "User"}</p>

//             <div className="mt-6 space-y-2 text-left">
//               <button
//                 onClick={() => setActiveTab("dashboard")}
//                 className={`w-full px-4 py-2 rounded-lg text-sm ${
//                   activeTab === "dashboard"
//                     ? "bg-indigo-600 text-white"
//                     : "hover:bg-gray-100"
//                 }`}
//               >
//                 Dashboard
//               </button>

//               <button
//                 onClick={() => setActiveTab("saved")}
//                 className={`w-full px-4 py-2 rounded-lg text-sm ${
//                   activeTab === "saved"
//                     ? "bg-indigo-600 text-white"
//                     : "hover:bg-gray-100"
//                 }`}
//               >
//                 Saved Universities
//               </button>

//               <button
//                 onClick={() => setActiveTab("profile")}
//                 className="w-full px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white"
//               >
//                 Profile
//               </button>

//               <button
//                 onClick={handleLogout}
//                 className="w-full px-4 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* MAIN */}
//         <div className="col-span-12 md:col-span-9 space-y-6">
//           {/* HEADER */}
//           <div className="bg-white p-6 rounded-2xl shadow-md">
//             <h1 className="text-2xl font-bold">Welcome back, {user.name}</h1>
//             <p className="text-gray-500">
//               Explore universities tailored to your preferences.
//             </p>
//           </div>

//           {/* DASHBOARD */}
//           {activeTab === "dashboard" && (
//             <div className="bg-white p-6 rounded-2xl shadow-md">
//               <h2 className="font-semibold mb-4">Recommended Universities</h2>
//               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {recommended.map((uni, i) => (
//                   <UniversityCard key={i} university={uni} />
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* SAVED */}
//           {activeTab === "saved" && (
//             <div className="bg-white p-6 rounded-2xl shadow-md">
//               <h2 className="font-semibold mb-4">
//                 Saved Universities ({savedUnis.length})
//               </h2>
//               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {savedUnis.map((uni) => (
//                   <UniversityCard key={uni.id} university={uni} />
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* PROFILE */}
//           {activeTab === "profile" && (
//             <div className="bg-white p-6 rounded-2xl shadow-md max-w-lg">
//               <h2 className="font-semibold mb-4">Profile Info</h2>

//               {showProfileForm ? (
//                 // EDIT FORM
//                 <form onSubmit={handleSubmit} className="space-y-3">
//                   <input
//                     name="study_country"
//                     value={profile.study_country}
//                     onChange={handleChange}
//                     placeholder="Study Country"
//                     className="w-full border px-3 py-2 rounded-lg"
//                   />
//                   <select
//                     name="field_of_study"
//                     value={profile.field_of_study}
//                     onChange={handleChange}
//                     className="w-full border px-3 py-2 rounded-lg"
//                   >
//                     <option value="">Field</option>
//                     <option>Technology & Engineering</option>
//                     <option>Health & Medicine</option>
//                     <option>Business & Economics</option>
//                     <option>Law & Political Studies</option>
//                     <option>Arts, Design & Media</option>
//                     <option>Humanities & Social Sciences</option>
//                   </select>
//                   <select
//                     name="education_level"
//                     value={profile.education_level}
//                     onChange={handleChange}
//                     className="w-full border px-3 py-2 rounded-lg"
//                   >
//                     <option value="">Level</option>
//                     <option>Bachelor</option>
//                     <option>Master</option>
//                     <option>PhD</option>
//                   </select>

//                   <div className="flex gap-2">
//                     <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
//                       Save
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => setShowProfileForm(false)}
//                       className="bg-gray-200 px-4 py-2 rounded-lg"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </form>
//               ) : (
//                 // VIEW MODE
//                 <div className="space-y-2">
//                   <p>
//                     <strong>Country:</strong>{" "}
//                     {profile.study_country || "Not set"}
//                   </p>
//                   <p>
//                     <strong>Field:</strong>{" "}
//                     {profile.field_of_study || "Not set"}
//                   </p>
//                   <p>
//                     <strong>Level:</strong>{" "}
//                     {profile.education_level || "Not set"}
//                   </p>

//                   {/* Edit button in view mode */}
//                   <button
//                     onClick={() => setShowProfileForm(true)}
//                     className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg"
//                   >
//                     Edit Profile
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
// pages/dashboard/Dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import universitiesData from "../data/universities";

// Components
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardTab from "../components/dashboard/DashboardTab";
import SavedTab from "../components/dashboard/SavedTab";
import ProfileTab from "../components/dashboard/ProfileTab";
import Sidebar from "../components/dashboard/Sidebar";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showProfileForm, setShowProfileForm] = useState(false);

  const [profile, setProfile] = useState({
    study_country: "",
    field_of_study: "",
    education_level: "",
    profile_picture: "",
  });

  const [savedUnis, setSavedUnis] = useState([]);
  const [recommended, setRecommended] = useState([]);

  const navigate = useNavigate();

  // Fetch user, profile, and saved universities
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) navigate("/login");
    else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      fetch(`http://localhost:5000/api/profile/${parsedUser.id}`)
        .then((res) => res.json())
        .then((data) => {
          setProfile({
            study_country: data.profile?.study_country || "",
            field_of_study: data.profile?.field_of_study || "",
            education_level: data.profile?.education_level || "",
            profile_picture: data.profile?.profile_picture || "",
          });
        });

      fetch(
        `http://localhost:5000/api/saved-universities/user/${parsedUser.id}`,
      )
        .then((res) => res.json())
        .then((data) => setSavedUnis(data));
    }
  }, [navigate]);

  // Update recommended universities based on profile
  useEffect(() => {
    if (!profile.study_country) return;

    let countryUnis = [];
    Object.values(universitiesData).forEach((region) => {
      if (region[profile.study_country])
        countryUnis = region[profile.study_country];
    });

    let filtered = countryUnis;
    if (profile.field_of_study) {
      const byField = countryUnis.filter((uni) =>
        uni.categories.includes(profile.field_of_study),
      );
      if (byField.length) filtered = byField;
    }

    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    setRecommended(shuffled.slice(0, 6));
  }, [profile]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id, ...profile }),
    });

    const data = await res.json();
    if (data.success) setShowProfileForm(false);
  };

  if (!user) return null;

  const profileComplete =
    profile.study_country && profile.field_of_study && profile.education_level;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        {/* SIDEBAR */}
        <div className="col-span-12 md:col-span-3">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            profileComplete={profileComplete}
            handleLogout={handleLogout}
            user={user}
            profile={profile}
          />
        </div>

        {/* MAIN CONTENT */}
        <div className="col-span-12 md:col-span-9 space-y-6">
          {/* HEADER */}
          <DashboardHeader profile={profile} user={user} />

          {/* TABS */}
          {activeTab === "dashboard" && (
            <DashboardTab recommended={recommended} />
          )}

          {activeTab === "saved" && <SavedTab savedUnis={savedUnis} />}

          {activeTab === "profile" && (
            <ProfileTab
              profile={profile}
              user={user}
              profileComplete={profileComplete}
              showProfileForm={showProfileForm}
              setShowProfileForm={setShowProfileForm}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
}
