import { useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import { validateLogin } from "../utils/validate";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";

const Login = () => {
  const navigate = useNavigate();

  // Error
  const [errorMessage, setErrorMessage] = useState(null);

  const email = useRef(null);
  const password = useRef(null);

  const handleClick = () => {
    // console.log("email: ", email.current.value);
    // console.log("password: ", password.current.value);

    const message = validateLogin(email.current.value, password.current.value);
    // console.log("message: ", message);
    setErrorMessage(message);

    if(message) return; // if message exists, return from here only

    // Sign In
    signInWithEmailAndPassword(auth, email.current.value, password.current.value)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        navigate("/browse");
        // console.log("signed in successfully.");
        // console.log("User Email: ", user.email);
      })
      .catch((error) => {
        const apiErrorCode = error.code;
        const apiErrorMessage = error.message;
        // console.log("apiErrorCode: ", apiErrorCode);
        // console.log("apiErrorMessage: ", apiErrorMessage);
        setErrorMessage(apiErrorCode + "-" + apiErrorMessage);
      });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* Header with bottom border */}
      <div className="border-b border-white/10">
        <Header />
      </div>

      {/* Form */}
      <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-12 w-11/12 max-w-[550px]">
        <h1 className="text-3xl md:text-4xl font-bold">
          Enter your info to sign in
        </h1>
        <p className="mt-2 text-lg text-gray-300">
          Or get started with a new account.
        </p>

        <input type="text" placeholder="Email" ref={ email }
          className="mt-8 w-full rounded border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none"
        />

        <input type="Password" placeholder="Password" ref={ password }
          className="mt-8 w-full rounded border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none"
        />

        <p className="my-2 text-red-500">{errorMessage}</p>

        <button type="submit" className="mt-4 w-full rounded bg-red-600 py-4 text-lg font-semibold hover:bg-red-700"
        onClick={ handleClick }>Continue</button>

        <button type="button" className="mt-12 flex items-center gap-1 text-white hover:underline">
          Get Help
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <p className="mt-8 text-sm text-gray-400">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>
      </form>
    </div>
  );
};

export default Login;