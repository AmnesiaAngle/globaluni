// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function RegisterCard() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     country: "",
//   });

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     const { name, value } = e.target;
//     setError("");
//     setMessage("");
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     const name = formData.name.trim();
//     const email = formData.email.trim();
//     const password = formData.password.trim();

//     if (!name || !email || !password) {
//       setError("Please fill in all required fields");
//       return;
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...formData, name, email, password }),
//       });

//       if (!res.ok) throw new Error("Request failed");

//       const data = await res.json();

//       if (data.error) {
//         setError(data.error);
//       } else {
//         setMessage("Account created successfully 🎉");
//         setFormData({ name: "", email: "", password: "", country: "" });
//       }
//     } catch {
//       setError("Server error. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="w-full max-w-md mx-auto">
//       <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-10">
//         <div className="mb-8 text-center">
//           <h3 className="text-3xl font-bold text-gray-800">Create Account</h3>
//           <p className="text-gray-500 text-sm mt-2">Join us in a few seconds</p>
//         </div>

//         <form className="space-y-5" onSubmit={handleSubmit}>
//           <div>
//             <label className="text-sm font-medium text-gray-700">
//               Full Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               autoComplete="name"
//               disabled={loading}
//               className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               autoComplete="email"
//               disabled={loading}
//               className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               autoComplete="new-password"
//               disabled={loading}
//               className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">
//               Country <span className="text-gray-400">(optional)</span>
//             </label>
//             <input
//               type="text"
//               name="country"
//               value={formData.country}
//               onChange={handleChange}
//               autoComplete="country-name"
//               disabled={loading}
//               placeholder="e.g. Algeria"
//               className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             />
//           </div>

//           {error && (
//             <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//               {error}
//             </div>
//           )}

//           {message && (
//             <div className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
//               {message}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
//           >
//             {loading ? "Creating Account..." : "Register"}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-7">
//           Already have an account?{" "}
//           <Link
//             to="/login"
//             className="text-indigo-600 font-semibold hover:underline"
//           >
//             Sign in
//           </Link>
//         </p>
//       </div>
//     </div>
//   );

// }
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterCard() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    country: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setError("");
    setMessage("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    const { name, email, password, country } = formData;

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all required fields");
      return;
    }

    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://globaluni.onrender.com/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.error) setError(data.error);
      else {
        setMessage("Account created successfully 🎉");
        setFormData({ name: "", email: "", password: "", country: "" });

        // Redirect to login after 1.5s
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Create your{" "}
          <span className="text-indigo-600 font-extrabold">Account</span>
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-gray-600">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            disabled={loading}
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            disabled={loading}
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            disabled={loading}
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">
            Country <span className="text-gray-400">(optional)</span>
          </label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            autoComplete="country-name"
            placeholder="e.g. Algeria"
            disabled={loading}
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
          />
        </div>

        {/* ERRORS */}
        {error && <div className="text-sm text-red-600">{error}</div>}
        {message && <div className="text-sm text-green-600">{message}</div>}

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        {/* SOCIAL */}
        <div className="text-center text-sm text-gray-500 mt-6">
          Sign up with Social media
        </div>

        <div className="flex gap-3 mt-3">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm transition">
            Facebook
          </button>
          <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm transition">
            Google
          </button>
        </div>
      </form>
    </div>
  );
}
