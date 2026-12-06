import { useState, useRef } from 'react';
import Header from "./Header";
import { BG_URL } from "../utils/constants";
import { validateSignUp } from "../utils/validate";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useTranslation } from "react-i18next";
import { getFirebaseErrorKey } from "../utils/firebaseErrors";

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

  const handleClick = () => {
    const emailValue = email.current.value.trim();
    const passwordValue = password.current.value;

    const key = validateSignUp(emailValue, passwordValue);
    showMessage(key, true);
    if (key) return; // validation failed, stop here

    // Sign Up: On success, the auth listener in App.jsx sets the user in Redux,
    // and PublicRoute redirects to /browse
    createUserWithEmailAndPassword(auth, emailValue, passwordValue)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
      })
      .catch((error) => {
        showMessage(getFirebaseErrorKey(error.code), true);
      });
  }

  return (
    <div>
      <Header />

      {/* Background image with dark overlay */}
      <div className="absolute inset-0 -z-10">
        <img className="h-screen w-screen object-cover" src={ BG_URL } alt="background" />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Centered content */}
      <form onSubmit={ (e) => e.preventDefault() } className="absolute inset-x-0 top-1/3 mx-auto w-8/12 md:w-8/12 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold m-2">
          { t("signup.headline") }
        </h1>

        <h5 className="text-xl md:text-2xl font-semibold m-2">
          { t("signup.price") }
        </h5>

        <p className="m-2 mt-6">
          { t("signup.prompt") }
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-2 m-2">
          <input type="text" placeholder={ t("signup.email") } ref={ email } className="p-4 w-full md:w-4/12 bg-black/60 border border-gray-500 rounded" />

          <input type="password" placeholder={ t("signup.password") } ref={ password } className="p-4 w-full md:w-4/12 bg-black/60 border border-gray-500 rounded" />

          { messageKey && (
            <p
              role="alert"
              className={ `mt-2 ${ isError ? "text-red-400" : "text-green-400" }` }
            >
              { t(messageKey) }
            </p>
          ) }
           
          <button type="submit" className="p-4 px-6 bg-red-600 hover:bg-red-700 font-semibold text-xl rounded"
          onClick={ handleClick }>{ t("signup.getStarted") } &gt;</button>
        </div>
      </form>
    </div>
  );
};

export default Signup;