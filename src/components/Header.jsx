import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, NavLink, Link, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { LOGO } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "../i18n";
import toast from "react-hot-toast";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector(store => store.gpt.showGptSearch);

  const { t, i18n } = useTranslation();

  const { pathname } = useLocation();
  const isSignupPage = pathname === "/";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState(null); // URL that failed to load
  const menuRef = useRef(null);

  const photo = user?.photoURL || user?.photoUrl || "";
  const showPhoto = photo && photo !== failedPhoto;

  const handleSignOut = () => {
    setIsMenuOpen(false);
    signOut(auth)
      .then(() => {
        toast.success(t("toast.signedOut"));
        navigate("/");
      })
      .catch(() => navigate("/error"));
  };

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

  const handleGptSeachClick = () => {
    // Flip between the home view and the GPT Search view
    dispatch(toggleGptSearchView());

    // The two views live on /browse, so go there if we're on another page (e.g. /profile)
    if (pathname !== "/browse") navigate("/browse");
  };

  return (
    <div className="absolute w-full px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between items-center">
      <Link to="/browse"><img className="w-44 mx-auto md:mx-0" src={ LOGO } alt="logo" /></Link>

      {/* Right side: the language select is always visible,
          the rest only when the user is logged in */}
      <div className="my-1 flex items-center gap-5 text-white">
        <select value={i18n.resolvedLanguage } onChange={ (e) => i18n.changeLanguage(e.target.value) }
          aria-label={ t("header.language") }
          className="rounded bg-black/70 border border-white/30 px-2 py-2 text-white"
        >
          { SUPPORTED_LANGUAGES.map(({ code, label }) => (
            <option key={ code } value={ code }>
              { label }
            </option>
          )) }
        </select>

        {!user && isSignupPage && (
          <Link to="/login" className="rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >{ t("header.signIn") }</Link>
        )}

        { user && (
          <>
            <button
              onClick={ handleGptSeachClick }
              className="p-2 rounded bg-sky-500 hover:text-gray-300"
            >
              { showGptSearch ? t("header.homepage") : t("header.gptSearch") }
            </button>

            {/* Avatar + dropdown */}
            <div className="relative" ref={ menuRef }>
              <button onClick={ () => setIsMenuOpen((open) => !open) }
                className="flex items-center gap-2"
                aria-label="Account menu" aria-haspopup="true" aria-expanded={ isMenuOpen }
              >
                { showPhoto ? (
                  <img className="h-9 w-9 rounded object-cover" src={ photo } alt="profile"
                    referrerPolicy="no-referrer" onError={ () => setFailedPhoto(photo) }
                  />
                ) : (
                  <div className="h-9 w-9 rounded bg-blue-600 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white"
                      strokeWidth="2" strokeLinecap="round" className="h-6 w-6"
                    >
                      <circle cx="8" cy="9" r="0.8" fill="white" />
                      <circle cx="16" cy="9" r="0.8" fill="white" />
                      <path d="M8 15c2 2 6 2 8 0" />
                    </svg>
                  </div>
                ) }
                <span
                  className={`text-[10px] transition-transform ${
                    isMenuOpen ? "rotate-180" : ""
                  }`}
                >
                  ▲
                </span>
              </button>

              { isMenuOpen && (
                <div className="absolute right-0 top-full pt-3 w-64">
                  <ul className="rounded bg-black/90 border border-white/10 py-2 shadow-xl">
                    <li className="flex items-center gap-3 px-4 py-3 hover:underline cursor-pointer">
                      <div className="h-8 w-8 rounded bg-gradient-to-br from-pink-500 via-yellow-400 to-blue-500 flex items-center justify-center text-[10px] font-bold">
                        kids
                      </div>
                      Children
                    </li>
                    <li>
                      <NavLink to="/profile" onClick={ () => setIsMenuOpen(false) }
                        className="block px-4 py-3 hover:underline cursor-pointer"
                      >
                        { t("header.manageProfiles") }
                      </NavLink>
                    </li>
                    <li className="px-4 py-3 hover:underline cursor-pointer">Transfer Profile</li>
                    <li className="px-4 py-3 hover:underline cursor-pointer">Account</li>
                    <li className="px-4 py-3 hover:underline cursor-pointer">Help Centre</li>
                    <li className="mt-1 border-t border-white/10 pt-1">
                      <button onClick={ handleSignOut }
                        className="w-full px-4 py-3 text-left hover:underline"
                      >
                        { t("header.signOut") }
                      </button>
                    </li>
                  </ul>
                </div>
              ) }
            </div>
          </>
        ) }
      </div>
    </div>
  );
};

export default Header;