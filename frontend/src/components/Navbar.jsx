// import { NavLink, Link, useNavigate } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";
// import { FiUser, FiLogOut, FiLayout } from "react-icons/fi";

// const DEFAULT_AVATAR =
//   "https://static.vecteezy.com/system/resources/thumbnails/051/498/303/small/social-media-chatting-online-default-male-blank-profile-picture-head-and-body-icon-people-standing-icon-grey-background-free-vector.jpg";

// export default function Navbar() {
//   const [scrollProgress, setScrollProgress] = useState(0);

//   const [user, setUser] = useState(() => {
//     const storedUser = localStorage.getItem("user");
//     return storedUser ? JSON.parse(storedUser) : null;
//   });

//   const [profilePic, setProfilePic] = useState("");
//   const [open, setOpen] = useState(false);

//   const dropdownRef = useRef();
//   const navigate = useNavigate();

//   // ✅ SMOOTH SCROLL PROGRESS (0 → 1)
//   useEffect(() => {
//     const handleScroll = () => {
//       const trigger = window.innerHeight * 0.7;
//       const progress = Math.min(window.scrollY / trigger, 1);
//       setScrollProgress(progress);
//     };

//     window.addEventListener("scroll", handleScroll);
//     handleScroll();

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Sync user
//   useEffect(() => {
//     const handleStorage = () => {
//       const storedUser = localStorage.getItem("user");
//       setUser(storedUser ? JSON.parse(storedUser) : null);
//     };

//     window.addEventListener("storage", handleStorage);
//     return () => window.removeEventListener("storage", handleStorage);
//   }, []);

//   // Fetch profile pic
//   useEffect(() => {
//     if (!user) return;

//     fetch(`http://localhost:5000/api/profile/${user.id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.profile?.profile_picture) {
//           setProfilePic(data.profile.profile_picture);
//         }
//       })
//       .catch(console.error);
//   }, [user]);

//   // Close dropdown
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const scrolled = scrollProgress > 0.6;

//   const navLinkClass = ({ isActive }) =>
//     `relative font-medium transition duration-300 ${
//       isActive
//         ? "text-indigo-400"
//         : scrolled
//           ? "text-gray-700 hover:text-indigo-600"
//           : "text-white/90 hover:text-white"
//     }
//     after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full`;

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login");
//   };

//   return (
//     <nav
//       style={{
//         backgroundColor: `rgba(255,255,255, ${scrollProgress * 0.85})`,
//         backdropFilter: `blur(${scrollProgress * 12}px)`,
//         boxShadow:
//           scrollProgress > 0.1
//             ? `0 4px 20px rgba(0,0,0,${scrollProgress * 0.1})`
//             : "none",
//       }}
//       className="fixed top-0 w-full z-50 transition-all duration-300"
//     >
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         {/* LOGO */}
//         <Link
//           to="/"
//           className={`text-2xl font-extrabold tracking-tight transition ${
//             scrolled ? "text-gray-900" : "text-white"
//           }`}
//         >
//           Global<span className="text-indigo-500">Uni</span>
//         </Link>

//         {/* LINKS */}
//         <div className="hidden md:flex items-center gap-10">
//           <NavLink to="/" end className={navLinkClass}>
//             Home
//           </NavLink>
//           <NavLink to="/universities" className={navLinkClass}>
//             Universities
//           </NavLink>
//           <NavLink to="/fields" className={navLinkClass}>
//             Fields
//           </NavLink>
//         </div>

//         {/* RIGHT SIDE */}
//         {!user ? (
//           <Link
//             to="/login"
//             className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
//               scrolled
//                 ? "bg-indigo-600 text-white hover:bg-indigo-700"
//                 : "bg-white/90 text-black hover:bg-white"
//             }`}
//           >
//             Login
//           </Link>
//         ) : (
//           <div className="relative" ref={dropdownRef}>
//             <img
//               src={profilePic || DEFAULT_AVATAR}
//               alt="avatar"
//               onClick={() => setOpen(!open)}
//               className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500 cursor-pointer hover:scale-105 transition"
//             />

//             {/* DROPDOWN */}
//             <div
//               className={`absolute right-0 mt-4 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 ${
//                 open
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-3 pointer-events-none"
//               }`}
//             >
//               <div className="px-4 py-3 border-b bg-gray-50">
//                 <p className="font-semibold text-gray-800 text-sm">
//                   {user.name}
//                 </p>
//                 <p className="text-xs text-gray-500">{user.email || "User"}</p>
//               </div>

//               <button
//                 onClick={() => {
//                   navigate("/dashboard");
//                   setOpen(false);
//                 }}
//                 className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 transition"
//               >
//                 <FiLayout /> Dashboard
//               </button>

//               <button
//                 onClick={() => {
//                   navigate("/dashboard");
//                   setOpen(false);
//                 }}
//                 className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 transition"
//               >
//                 <FiUser /> Profile
//               </button>

//               <button
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition"
//               >
//                 <FiLogOut /> Logout
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

import { NavLink, Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FiUser, FiLogOut, FiLayout } from "react-icons/fi";

const DEFAULT_AVATAR =
  "https://static.vecteezy.com/system/resources/thumbnails/051/498/303/small/social-media-chatting-online-default-male-blank-profile-picture-head-and-body-icon-people-standing-icon-grey-background-free-vector.jpg";

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [profilePic, setProfilePic] = useState("");
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const trigger = window.innerHeight * 0.7;
      const progress = Math.min(window.scrollY / trigger, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5000/api/profile/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.profile?.profile_picture) {
          setProfilePic(data.profile.profile_picture);
        }
      })
      .catch(console.error);
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrolled = scrollProgress > 0.6;

  const navLinkClass = ({ isActive }) =>
    `relative font-medium uppercase text-sm tracking-wide transition duration-300 ${
      isActive ? "text-indigo-400" : "text-white hover:text-indigo-300"
    }
    after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-400 after:transition-all after:duration-300 hover:after:w-full`;

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav
      style={{
        backgroundColor: `rgba(0,0,0, ${scrollProgress * 0.9})`,
        backdropFilter: `blur(${scrollProgress * 8}px)`,
        boxShadow: scrollProgress > 0.2 ? `0 6px 25px rgba(0,0,0,0.4)` : "none",
      }}
      className="fixed top-0 w-full z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-white"
        >
          Global<span className="text-indigo-400">Uni</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/universities" className={navLinkClass}>
            Universities
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </div>

        {!user ? (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-semibold text-white hover:text-indigo-300 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Register
            </Link>
          </div>
        ) : (
          <div className="relative" ref={dropdownRef}>
            <img
              src={profilePic || DEFAULT_AVATAR}
              alt="avatar"
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500 cursor-pointer hover:scale-105 transition"
            />

            <div
              className={`absolute right-0 mt-4 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 ${
                open
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3 pointer-events-none"
              }`}
            >
              <div className="px-4 py-3 border-b bg-gray-50">
                <p className="font-semibold text-gray-800 text-sm">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500">{user.email || "User"}</p>
              </div>

              <button
                onClick={() => {
                  navigate("/dashboard");
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 transition"
              >
                <FiLayout /> Dashboard
              </button>

              <button
                onClick={() => {
                  navigate("/dashboard");
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 transition"
              >
                <FiUser /> Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
