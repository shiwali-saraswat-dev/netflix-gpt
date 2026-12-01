import React from 'react';
import Header from "./Header";

const Login = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* Header with bottom border */}
      <div className="border-b border-white/10">
        <Header />
      </div>
      <hr />

      {/* Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto mt-12 w-11/12 max-w-[550px]"
      >
        <h1 className="text-3xl md:text-4xl font-bold">
          Enter your info to sign in
        </h1>
        <p className="mt-2 text-lg text-gray-300">
          Or get started with a new account.
        </p>

        <input
          type="text"
          placeholder="Email or mobile number"
          className="mt-8 w-full rounded border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none"
        />

        <button
          type="submit"
          className="mt-4 w-full rounded bg-red-600 py-4 text-lg font-semibold hover:bg-red-700"
        >
          Continue
        </button>

        <button
          type="button"
          className="mt-12 flex items-center gap-1 text-white hover:underline"
        >
          Get Help
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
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