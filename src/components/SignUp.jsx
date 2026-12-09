import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import { BG_URL } from "../utils/constants";
import { validateSignUp } from "../utils/validate";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useTranslation } from "react-i18next";
import { getFirebaseErrorKey } from "../utils/firebaseErrors";
import toast from "react-hot-toast";

const Signup = () => {
  const { t } = useTranslation();

  // Store the translation KEY (not the text), so the message
  // switches language instantly if the user changes language
  const [messageKey, setMessageKey] = useState(null);
  const [isError, setIsError] = useState(false);

  const showMessage = (key, error = false) => {
    setMessageKey(key);
    setIsError(error);
  };

  const email = useRef(null);
  const password = useRef(null);

  // Runs on form submit: button click AND the Enter key
  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailValue = email.current.value.trim();
    const passwordValue = password.current.value;

    const key = validateSignUp(emailValue, passwordValue);
    showMessage(key, true);
    if (key) {
      // Same id each time, so repeated clicks replace the toast instead of stacking
      toast.error(t(key), { id: "form-error" });
      return;
    }

    // One toast that changes from "loading" to success or error
    const toastId = toast.loading(t("toast.creatingAccount"));

    // On success, the auth listener in App.jsx sets the user in Redux,
    // and PublicRoute redirects to /browse
    try {
      await createUserWithEmailAndPassword(auth, emailValue, passwordValue);
      // The auth listener in App.jsx sets the user, and PublicRoute redirects to /browse
      toast.success(t("toast.accountCreated"), { id: toastId });
    } catch (error) {
      toast.error(t(getFirebaseErrorKey(error.code)), { id: toastId });
    }
  };

  return (
    // Full-height, grows with content; "isolate" keeps the bg image behind
    <div className="relative isolate min-h-screen">
      <Header />

      {/* Background image with dark overlay: fixed, so it always covers the screen */}
      <div className="fixed inset-0 -z-10">
        <img className="h-full w-full object-cover" src={ BG_URL } alt="" />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Centered content: grows with the page, clear of the header */}
      <main className="flex min-h-screen items-center justify-center px-4 pt-44 pb-12 md:pt-24">
        <form onSubmit={ handleSubmit } className="w-full max-w-4xl text-center text-white">
          <h1 className="m-2 text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">{ t("signup.headline") }</h1>

          <h5 className="m-2 text-lg font-semibold sm:text-xl md:text-2xl">{ t("signup.price") }</h5>

          <p className="m-2 mt-4 text-sm sm:text-base md:mt-6">{ t("signup.prompt") }</p>

          <div className="m-2 flex flex-col justify-center gap-2 md:flex-row">
            <input type="text" inputMode="email" autoComplete="email" placeholder={ t("signup.email") }
              aria-label={ t("signup.email") } ref={ email }
              className="w-full rounded border border-gray-500 bg-black/60 p-4 md:w-4/12"
            />

            <input type="password" autoComplete="new-password" placeholder={ t("signup.password") }
              aria-label={ t("signup.password") } ref={ password }
              className="w-full rounded border border-gray-500 bg-black/60 p-4 md:w-4/12"
            />

            <button type="submit" className="w-full rounded bg-red-600 p-4 px-6 text-lg font-semibold hover:bg-red-700 md:w-auto md:text-xl"
            >{ t("signup.getStarted") } &gt;</button>
          </div>

          {/* Below the row, so it can't squeeze the inputs and button */}
          { messageKey && (
            <p role="alert" className={`mt-2 ${isError ? "text-red-400" : "text-green-400"}`}>{ t(messageKey) }</p>
          ) }

          <p className="mt-6 text-sm text-gray-300 sm:text-base">
            { t("signup.haveAccount") }{" "}
            <Link to="/login" className="font-semibold text-white hover:underline">
              { t("signup.signIn") }
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
};

export default Signup;