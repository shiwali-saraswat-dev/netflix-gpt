import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile, updatePassword } from "firebase/auth";
import Header from "./Header";
import Footer from "./Footer.jsx";
import { auth } from "../utils/firebase";
import { addUser } from "../utils/userSlice";
import { validateProfile } from "../utils/validate";
import { USER_AVATAR } from "../utils/constants.js";
import { useTranslation } from "react-i18next";
import { getFirebaseErrorKey } from "../utils/firebaseErrors";

const inputClass =
  "w-full my-2 border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none";

const isValidUrl = (value) => {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

const ProfileForm = ({ user }) => {
  const dispatch = useDispatch();

  const { t } = useTranslation();

  const [displayName, setDisplayName] = useState(user.displayName || "");
  const [photoURL, setPhotoURL] = useState(user.photoURL || "");
  const [newPassword, setNewPassword] = useState("");
  
  // Store the translation KEY (not the text), so the message
  // switches language instantly if the user changes language
  const [messageKey, setMessageKey] = useState(null);
  const [isError, setIsError] = useState(false);

  const showMessage = (key, error = false) => {
    setMessageKey(key);
    setIsError(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = displayName.trim();
    const photo = photoURL.trim();
    const pass = newPassword.trim();

    let validationKey = validateProfile(name, pass);
    if (!validationKey && photo && !isValidUrl(photo)) {
      validationKey = "validation.photoUrlInvalid";
    }

    if (validationKey) {
      showMessage(validationKey, true);
      return;
    }
    showMessage(null);

    const finalPhoto = photo || null; // USER_AVATAR

    try {
      // updateProfile only supports displayName and photoURL
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: finalPhoto,
      });

      // keep Redux in sync so Header shows the new avatar immediately
      dispatch(addUser({ ...user, displayName: name, photoURL: finalPhoto }));
      setPhotoURL(finalPhoto || "");

      // Passwords are changed with updatePassword, not updateProfile
      if (pass) {
        await updatePassword(auth.currentUser, pass);
        setNewPassword("");
      }
      
      showMessage("profile.success", false);
    } catch (error) {
      if (error.code === "auth/requires-recent-login") {
        showMessage("profile.recentLogin", true);
      } else {
        showMessage(getFirebaseErrorKey(error.code), true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* Reserves the header's height: two stacked rows on mobile, one row on desktop */}
      <div className="relative z-10 border-b border-white/10 min-h-[9rem] md:min-h-[5rem]">
        <Header />
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-6 md:mt-12 w-11/12 max-w-[550px]">
        <h1 className="text-3xl md:text-4xl font-bold text-center">{t("profile.title")}</h1>

        <img src={ photoURL.trim() || USER_AVATAR } alt={ t("profile.avatarAlt") }
          referrerPolicy="no-referrer"
          className="mx-auto my-4 h-24 w-24 rounded object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null; // avoid infinite loop
            e.currentTarget.src = USER_AVATAR;
          }}
        />

        <input type="url" value={ photoURL } placeholder={ t("profile.photoUrl") } aria-label={ t("profile.photoUrl") }
          className={ inputClass } onChange={ (e) => setPhotoURL(e.target.value) }
        />

        <input type="text" value={ displayName } placeholder={ t("profile.name") } 
          aria-label={ t("profile.name") } className={ inputClass }
          onChange={ (e) => setDisplayName(e.target.value) }
        />

        <input type="email" value={ user.email } readOnly aria-label={ t("profile.email") }
          className={ inputClass + " opacity-60 cursor-not-allowed" }
        />

        <input type="password" value={ newPassword } placeholder={ t("profile.newPassword") }
          aria-label={ t("profile.newPassword") } autoComplete="new-password"
          className={ inputClass } onChange={ (e) => setNewPassword(e.target.value) }
        />

        { messageKey && (
          <p role={isError ? "alert" : "status"}
            className={ `my-2 ${isError ? "text-red-500" : "text-green-500"}` }
          >
            { t(messageKey) }
          </p>
        ) }

        <button type="submit" className="w-full mt-2 mb-6 py-3 bg-red-600 hover:bg-red-700 font-semibold">
          { t("profile.update") }
        </button>
      </form>

      <Footer />

    </div>
  );
};

const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) return <div className="my-6 min-h-screen bg-black" />;

  return <ProfileForm user={ user } />;
};

export default Profile;