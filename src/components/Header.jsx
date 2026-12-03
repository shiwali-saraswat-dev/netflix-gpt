import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { LOGO } from "../utils/constants";

const Header = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // testing purpose only: replace with user?.photoURL once the photo is saved in Redux
  // const testUser = {
  //   photoUrl: "https://avatars.githubusercontent.com/u/52657827?s=96&v=4",
  // };

  // Close on outside click or Esc
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSignOut = () => {
    setIsMenuOpen(false);
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        navigate("/");
      })
      .catch(() => {
        // An error happened.
        navigate("/error");
      });
  };

  return (
    <div className="absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between items-center">
      <img className="w-44 mx-auto md:mx-0" src={LOGO} alt="logo" />

      {user && (
        <div className="flex items-center gap-5 text-white">
          {/* Search */}
          <button aria-label="Search" className="hover:text-gray-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
          </button>

          {/* Notifications */}
          <button aria-label="Notifications" className="relative hover:text-gray-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.7 21a2 2 0 01-3.4 0" />
            </svg>
            <span className="absolute -top-2 -right-2 rounded-full bg-red-600 px-1.5 text-xs font-bold">
              15
            </span>
          </button>

          {/* Profile chip */}
          <div className="hidden md:flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-pink-500 via-yellow-400 to-blue-500 flex items-center justify-center text-[10px] font-bold">
              kids
            </div>
            <span className="text-sm font-semibold">Children</span>
          </div>

          {/* Avatar + dropdown (this wrapper was missing) */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex items-center gap-2"
              aria-label="Account menu"
              aria-haspopup="true"
              aria-expanded={isMenuOpen}
            >
              {user?.photoUrl ? (
                <img
                  className="h-9 w-9 rounded object-cover"
                  src={user.photoUrl}
                  alt="profile"
                />
              ) : (
                <div className="h-9 w-9 rounded bg-blue-600 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-6 w-6"
                  >
                    <circle cx="8" cy="9" r="0.8" fill="white" />
                    <circle cx="16" cy="9" r="0.8" fill="white" />
                    <path d="M8 15c2 2 6 2 8 0" />
                  </svg>
                </div>
              )}
              <span
                className={`text-[10px] transition-transform ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              >
                ▲
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 top-full pt-3 w-64">
                <ul className="rounded bg-black/90 border border-white/10 py-2 shadow-xl">
                  <li className="flex items-center gap-3 px-4 py-3 hover:underline cursor-pointer">
                    <div className="h-8 w-8 rounded bg-gradient-to-br from-pink-500 via-yellow-400 to-blue-500 flex items-center justify-center text-[10px] font-bold">
                      kids
                    </div>
                    Children
                  </li>
                  <li>
                    <NavLink
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-3 hover:underline cursor-pointer"
                    >
                      Manage Profiles
                    </NavLink>
                  </li>
                  <li className="px-4 py-3 hover:underline cursor-pointer">Transfer Profile</li>
                  <li className="px-4 py-3 hover:underline cursor-pointer">Account</li>
                  <li className="px-4 py-3 hover:underline cursor-pointer">Help Centre</li>
                  <li className="mt-1 border-t border-white/10 pt-1">
                    <button
                      onClick={handleSignOut}
                      className="w-full px-4 py-3 text-left hover:underline"
                    >
                      Sign out of Netflix
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;