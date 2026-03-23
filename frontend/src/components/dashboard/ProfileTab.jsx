// export default function ProfileTab({
//   profile,
//   user,
//   profileComplete,
//   showProfileForm,
//   setShowProfileForm,
//   handleChange,
//   handleSubmit,
//   handleAvatarChange,
//   handleAvatarUpload,
// }) {
//   return (
//     <div className="space-y-6">
//       {!profileComplete && (
//         <p className="text-red-500 font-semibold mb-4">
//           Please complete your profile first to see recommendations and save
//           universities.
//         </p>
//       )}

//       {/* AVATAR */}
//       <div className="bg-white p-6 rounded-3xl shadow-xl relative">
//         <h2 className="font-bold mb-4">Profile Picture</h2>
//         <img
//           src={
//             profile.profile_picture ||
//             "https://ui-avatars.com/api/?name=" + user.name
//           }
//           className="w-24 h-24 rounded-full mb-4"
//         />
//         <input
//           type="file"
//           onChange={handleAvatarChange}
//           className="block w-full text-sm mb-4"
//         />
//         <button
//           onClick={handleAvatarUpload}
//           className="relative z-10 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition"
//         >
//           Upload
//         </button>
//       </div>

//       {/* PROFILE INFO */}
//       <div className="bg-white p-6 rounded-3xl shadow-xl max-w-xl">
//         <h2 className="font-bold mb-4">Profile Info</h2>

//         {profileComplete && !showProfileForm ? (
//           <>
//             <p>
//               <strong>Country:</strong> {profile.study_country}
//             </p>
//             <p>
//               <strong>Field:</strong> {profile.field_of_study}
//             </p>
//             <p>
//               <strong>Level:</strong> {profile.education_level}
//             </p>

//             <button
//               onClick={() => setShowProfileForm(true)}
//               className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-xl"
//             >
//               Edit Profile
//             </button>
//           </>
//         ) : (
//           <form onSubmit={handleSubmit} className="space-y-3">
//             <input
//               name="study_country"
//               value={profile.study_country}
//               onChange={handleChange}
//               placeholder="Study Country"
//               className="w-full border p-2 rounded-xl"
//             />

//             <select
//               name="field_of_study"
//               value={profile.field_of_study}
//               onChange={handleChange}
//               className="w-full border p-2 rounded-xl"
//             >
//               <option value="">Field</option>
//               <option>Technology & Engineering</option>
//               <option>Health & Medicine</option>
//               <option>Business & Economics</option>
//               <option>Law & Political Studies</option>
//             </select>

//             <select
//               name="education_level"
//               value={profile.education_level}
//               onChange={handleChange}
//               className="w-full border p-2 rounded-xl"
//             >
//               <option value="">Level</option>
//               <option>Bachelor</option>
//               <option>Master</option>
//               <option>PhD</option>
//             </select>

//             <button className="bg-pink-500 text-white px-4 py-2 rounded-xl">
//               Save
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }
import { useState } from "react";

export default function ProfileTab({
  profile,
  user,
  profileComplete,
  showProfileForm,
  setShowProfileForm,
  handleChange,
  handleSubmit,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Handle file selection
  const handleAvatarChange = (e) => {
    if (e.target.files[0]) setSelectedFile(e.target.files[0]);
  };

  // Upload avatar to backend
  const handleAvatarUpload = async () => {
    if (!selectedFile) return alert("Please select a file first");

    const formData = new FormData();
    formData.append("avatar", selectedFile);
    formData.append("user_id", user.id);

    try {
      setUploading(true);
      const res = await fetch(
        "http://localhost:5000/api/profile/upload-avatar",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();
      if (data.success) {
        alert("Avatar uploaded successfully!");
        // Update profile picture in UI
        profile.profile_picture = data.avatar;
        setSelectedFile(null);
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while uploading the avatar");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {!profileComplete && (
        <p className="text-red-500 font-semibold mb-4">
          Please complete your profile first to see recommendations and save
          universities.
        </p>
      )}

      {/* AVATAR */}
      <div className="bg-white p-6 rounded-3xl shadow-xl relative">
        <h2 className="font-bold mb-4">Profile Picture</h2>
        <img
          src={
            profile.profile_picture ||
            `https://ui-avatars.com/api/?name=${user.name}`
          }
          className="w-24 h-24 rounded-full mb-4"
        />
        <input
          type="file"
          onChange={handleAvatarChange}
          className="block w-full text-sm mb-4"
        />
        <button
          onClick={handleAvatarUpload}
          disabled={uploading}
          className={`relative z-10 px-4 py-2 rounded-xl text-white ${
            uploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {/* PROFILE INFO */}
      <div className="bg-white p-6 rounded-3xl shadow-xl max-w-xl">
        <h2 className="font-bold mb-4">Profile Info</h2>

        {profileComplete && !showProfileForm ? (
          <>
            <p>
              <strong>Country:</strong> {profile.study_country || "Not set"}
            </p>
            <p>
              <strong>Field:</strong> {profile.field_of_study || "Not set"}
            </p>
            <p>
              <strong>Level:</strong> {profile.education_level || "Not set"}
            </p>

            <button
              onClick={() => setShowProfileForm(true)}
              className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-xl"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              name="study_country"
              value={profile.study_country}
              onChange={handleChange}
              placeholder="Study Country"
              className="w-full border p-2 rounded-xl"
            />

            <select
              name="field_of_study"
              value={profile.field_of_study}
              onChange={handleChange}
              className="w-full border p-2 rounded-xl"
            >
              <option value="">Field</option>
              <option>Technology & Engineering</option>
              <option>Health & Medicine</option>
              <option>Business & Economics</option>
              <option>Law & Political Studies</option>
              <option>Arts, Design & Media</option>
              <option>Humanities & Social Sciences</option>
            </select>

            <select
              name="education_level"
              value={profile.education_level}
              onChange={handleChange}
              className="w-full border p-2 rounded-xl"
            >
              <option value="">Level</option>
              <option>Bachelor</option>
              <option>Master</option>
              <option>PhD</option>
            </select>

            <div className="flex gap-2">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl">
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowProfileForm(false)}
                className="bg-gray-200 px-4 py-2 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
