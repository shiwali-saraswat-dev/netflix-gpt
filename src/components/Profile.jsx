import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile, updatePassword } from "firebase/auth";
import Header from "./Header";
import Footer from "./Footer.jsx";
import { auth } from "../utils/firebase";
import { addUser } from "../utils/userSlice";
import { validateProfile } from "../utils/validate";
import { USER_AVATAR } from "../utils/constants.js";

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

  const [displayName, setDisplayName] = useState(user.displayName || "");
  const [photoURL, setPhotoURL] = useState(user.photoURL || "");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const showMessage = (text, error = false) => {
    setMessage(text);
    setIsError(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = displayName.trim();
    const photo = photoURL.trim();
    const pass = newPassword.trim();

    let validationError = validateProfile(name, pass);
    if (!validationError && photo && !isValidUrl(photo)) {
      validationError = "Please enter a valid image URL (http or https).";
    }

    if (validationError) {
      showMessage(validationError, true);
      return;
    }
    showMessage("");

    const finalPhoto = photo || USER_AVATAR;

    try {
      // updateProfile only supports displayName and photoURL
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: finalPhoto,
      });

      // keep Redux in sync so Header shows the new avatar immediately
      dispatch(addUser({ ...user, displayName: name, photoURL: finalPhoto }));
      setPhotoURL(finalPhoto);

      // Passwords are changed with updatePassword, not updateProfile
      if (pass) {
        await updatePassword(auth.currentUser, pass);
        setNewPassword("");
      }

      showMessage("Profile updated successfully.", false);
    } catch (error) {
      if (error.code === "auth/requires-recent-login") {
        showMessage(
          "Name and photo saved. To change your password, sign out, sign in again, then try once more.",
          true
        );
      } else {
        showMessage(error.message, true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      <div className="relative z-10 border-b border-white/10 min-h-[80px]">
        <Header />
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-12 w-11/12 max-w-[550px]">
        <h1 className="text-3xl md:text-4xl my-4 font-bold text-center">Manage Profile</h1>

        <img
          src={photoURL.trim() || USER_AVATAR}
          alt="Avatar preview"
          referrerPolicy="no-referrer"
          className="mx-auto my-4 h-24 w-24 rounded object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null; // avoid infinite loop
            e.currentTarget.src = USER_AVATAR;
          }}
        />

        <input
          type="url"
          value={photoURL}
          placeholder="Profile photo URL (leave blank for default)"
          className={inputClass}
          onChange={(e) => setPhotoURL(e.target.value)}
        />

        <input
          type="text"
          value={displayName}
          placeholder="Name"
          className={inputClass}
          onChange={(e) => setDisplayName(e.target.value)}
        />

        <input
          type="email"
          value={user.email}
          readOnly
          className={inputClass + " opacity-60 cursor-not-allowed"}
        />

        <input type="password" value={newPassword}
          placeholder="New password (leave blank to keep current)"
          autoComplete="new-password"
          className={inputClass}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        {message && (
          <p className={`my-2 ${isError ? "text-red-500" : "text-green-500"}`}>
            {message}
          </p>
        )}

        <button type="submit" className="w-full my-2 py-3 bg-red-600 hover:bg-red-700 font-semibold">
          Update
        </button>
      </form>

      <Footer />

    </div>
  );
};

const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) return <div className="min-h-screen bg-black" />;

  return <ProfileForm user={user} />;
};

export default Profile;