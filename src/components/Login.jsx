import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { signInWithEmailAndPassword } from "firebase/auth";
import Header from "./Header";
import { validateLogin } from "../utils/validate";
import { auth } from "../utils/firebase";
import { getFirebaseErrorKey } from "../utils/firebaseErrors";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Store the translation KEY, not the text, so the message
  // changes language instantly if the user switches language
  const [errorKey, setErrorKey] = useState(null);

  const email = useRef(null);
  const password = useRef(null);

  // Runs on form submit: button click AND the Enter key
  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailValue = email.current.value.trim();
    const passwordValue = password.current.value;

    const key = validateLogin(emailValue, passwordValue);
    setErrorKey(key);
    if (key) {
      toast.error(t(key), { id: "form-error" });
      return;
    }

    const toastId = toast.loading(t("toast.signingIn"));

    try {
      const { user } = await signInWithEmailAndPassword(auth, emailValue, passwordValue);

      // First name only ("Shiwali Saraswat" becomes "Shiwali"); some accounts have no name yet
      const firstName = user.displayName?.trim().split(" ")[0];

      toast.success(
        firstName
          ? t("toast.welcomeBack", { name: firstName })
          : t("toast.welcomeBackNoName"),
        { id: toastId, icon: "👋" }
      );
      navigate("/browse");
    } catch (error) {
      toast.error(t(getFirebaseErrorKey(error.code)), { id: toastId });
    }
  };

  const inputClass =
    "mt-4 md:mt-6 w-full rounded border border-gray-500 bg-black/60 px-4 py-3 md:px-5 md:py-4 placeholder-gray-300 focus:border-white focus:outline-none";

  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* The header is absolute (takes no space), so reserve its height:
          two stacked rows on phones, one row from md up */}
      <div className="relative z-10 border-b border-white/10 min-h-[9rem] md:min-h-[5rem]">
        <Header />
      </div>

      <form onSubmit={ handleSubmit } className="mx-auto mt-4 md:mt-12 w-11/12 max-w-[550px] pb-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">{ t("login.enterInfo") }</h1>
        <p className="mt-2 text-base md:text-lg text-gray-300">{ t("login.getStartedWith") }</p>

        <input type="text" inputMode="email" autoComplete="email" placeholder={ t("login.email") } 
          aria-label={ t("login.email") } ref={ email } className={ inputClass } />

        <input
          type="password"
          autoComplete="current-password"
          placeholder={t("login.password")}
          aria-label={t("login.password")}
          ref={password}
          className={inputClass}
        />

        { errorKey && (
          <p role="alert" className="mt-2 text-red-400">{ t(errorKey) }</p>
        ) }

        <button type="submit" className="mt-4 w-full rounded bg-red-600 py-3 md:py-4 text-lg font-semibold hover:bg-red-700"
        >{ t("login.continue") }</button>

        <button type="button"className="mt-8 md:mt-12 flex items-center gap-1 text-white hover:underline">
          { t("login.getHelp") }
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" className="h-4 w-4"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <p className="mt-6 md:mt-8 text-sm text-gray-400">{ t("login.pageProtected") }</p>
      </form>
    </div>
  );
};

export default Login;