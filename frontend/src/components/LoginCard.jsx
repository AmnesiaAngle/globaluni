// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// export default function LoginCard() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e) {
//     e.preventDefault();

//     setError("");
//     setMessage("");

//     if (!email || !password) {
//       setError("Please fill all fields");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (data.error) {
//         setError(data.error);
//       } else {
//         setMessage("Login successful 🎉");

//         localStorage.setItem("user", JSON.stringify(data.user));

//         // redirect to dashboard
//         navigate("/dashboard");
//       }
//     } catch (err) {
//       setError("Server error");
//     }

//     setLoading(false);
//   }

//   return (
//     <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-10">
//       <div className="text-center mb-8">
//         <h3 className="text-3xl font-bold text-gray-800">Welcome Back</h3>
//         <p className="text-gray-500 text-sm mt-2">Login to UniFinder</p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div>
//           <label className="text-sm font-medium text-gray-700">
//             Email Address
//           </label>
//           <input
//             type="email"
//             className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="text-sm font-medium text-gray-700">Password</label>
//           <input
//             type="password"
//             className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         {error && (
//           <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//             {error}
//           </div>
//         )}

//         {message && (
//           <div className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
//             {message}
//           </div>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>

//       <p className="text-center text-sm text-gray-500 mt-7">
//         Don't have an account?{" "}
//         <Link
//           to="/register"
//           className="text-indigo-600 font-semibold hover:underline"
//         >
//           Create one
//         </Link>
//       </p>
//     </div>
//   );
// }

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginCard() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.error) setError(data.error);
      else {
        setMessage("Login successful 🎉");
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Server error");
    }

    setLoading(false);
  }

  return (
    <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Login to your{" "}
          <span className="text-indigo-600 font-extrabold">Account</span>
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Create one here
          </Link>
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-gray-600">Your Email</label>
          <input
            type="email"
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Your Password</label>
          <input
            type="password"
            className="w-full mt-2 border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* OPTIONS */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="accent-indigo-600" />
            Remember me
          </label>

          <button type="button" className="text-indigo-600 hover:underline">
            Forgot Password?
          </button>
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
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* SOCIAL */}
        <div className="text-center text-sm text-gray-500 mt-6">
          Login with Social media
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
