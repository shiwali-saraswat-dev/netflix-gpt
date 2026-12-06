import { useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import { validateLogin } from "../utils/validate";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useTranslation } from 'react-i18next';
import { getFirebaseErrorKey } from "../utils/firebaseErrors";

const Login = () => {
  const navigate = useNavigate();

  const { t } = useTranslation();

  // Store the translation KEY, not the text, so the message
  // changes language instantly if the user switches language
  const [errorKey, setErrorKey] = useState(null);

  const email = useRef(null);
  const password = useRef(null);

  const handleClick = () => {
    const emailValue = email.current.value.trim();
    const passwordValue = password.current.value;

    const key = validateLogin(emailValue, passwordValue);
    setErrorKey(key);
    if (key) return; // validation failed, stop here

    // Sign In
    signInWithEmailAndPassword(auth, emailValue, passwordValue)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        navigate("/browse");
      })
      .catch((error) => {
        (error) => setErrorKey(getFirebaseErrorKey(error.code))
      });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* Header with bottom border */}
      <div className="border-b border-white/10">
        <Header />
      </div>

      {/* Form */}
      <form onSubmit={ (e) => e.preventDefault() } className="mx-auto mt-12 w-11/12 max-w-[550px]">
        <h1 className="text-3xl md:text-4xl font-bold">
          { t("login.enterInfo") }
        </h1>
        <p className="mt-2 text-lg text-gray-300">
          { t("login.getStartedWith") }
        </p>

        <input type="text" placeholder={ t("login.email") } ref={ email }
          className="mt-8 w-full rounded border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none"
        />

        <input type="Password" placeholder={ t("login.password") } ref={ password }
          className="mt-8 w-full rounded border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none"
        />

        { errorKey && (
          <p role="alert" className="mt-2 text-red-400">
            { t(errorKey) }
          </p>
        ) }

        <button type="submit" className="mt-4 w-full rounded bg-red-600 py-4 text-lg font-semibold hover:bg-red-700"
        onClick={ handleClick }>{ t("login.continue") }</button>

        <button type="button" className="mt-12 flex items-center gap-1 text-white hover:underline">
          { t("login.getHelp") }
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <p className="mt-8 text-sm text-gray-400">
          { t("login.pageProtected") }
        </p>
      </form>
    </div>
  );
};

export default Login;