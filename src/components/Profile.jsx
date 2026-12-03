import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile, updatePassword } from "firebase/auth";
import Header from "./Header";
import { auth } from "../utils/firebase";
import { addUser } from "../utils/userSlice";
import { validateProfile } from "../utils/validate";

const inputClass =
  "w-full my-2 border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none";

const ProfileForm = ({ user }) => {
  const dispatch = useDispatch();

  const [displayName, setDisplayName] = useState(user.displayName || "");
  const [newPassword, setNewPassword] = useState(""); // never pre-filled, never stored
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = displayName.trim();
    const pass = newPassword.trim();

    const validationError = validateProfile(name, pass);
    setMessage(validationError || "");
    if (validationError) return;

    try {
      // updateProfile only supports displayName and photoURL
      await updateProfile(auth.currentUser, { displayName: name });

      // ...user keeps uid, email and photoURL; only the name changes
      dispatch(addUser({ ...user, displayName: name }));

      // Passwords are changed with updatePassword, not updateProfile
      if (pass) {
        await updatePassword(auth.currentUser, pass);
        setNewPassword("");
      }

      setMessage("Profile updated successfully.");
    } catch (error) {
      if (error.code === "auth/requires-recent-login") {
        setMessage(
          "Name saved. To change your password, sign out, sign in again, then try once more."
        );
      } else {
        setMessage(error.message);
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

        <input type="text" value={displayName} placeholder="Name" className={inputClass}
          onChange={(e) => setDisplayName(e.target.value)}
        />

        <input type="email" value={user.email} readOnly
          className={inputClass + " opacity-60 cursor-not-allowed"}
        />

        <input type="password" value={newPassword} placeholder="New password (leave blank to keep current)"
          autoComplete="new-password" className={inputClass}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <p className="my-2 text-red-500">{message}</p>

        <button type="submit" className="w-full my-2 py-3 bg-red-600 hover:bg-red-700 font-semibold">
          Update
        </button>
      </form>
    </div>
  );
};

// On a page refresh, Redux is empty until Firebase restores the session,
// so wait for the user before rendering the form.
const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) return <div className="min-h-screen bg-black" />;

  return <ProfileForm user={user} />;
};

export default Profile;
