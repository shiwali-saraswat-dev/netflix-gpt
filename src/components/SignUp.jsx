import React from 'react';
import Header from "./Header";
import { BG_URL } from "../utils/constants";

const Signup = () => {
  return (
    <div>
      <Header />

      {/* Background image with dark overlay */}
      <div className="absolute inset-0 -z-10">
        <img className="h-screen w-screen object-cover" src={BG_URL} alt="background" />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Centered content */}
      <form className="absolute inset-x-0 top-1/3 mx-auto w-8/12 md:w-5/12 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold m-2">
          Unlimited movies, shows, and more
        </h1>

        <h5 className="text-xl md:text-2xl font-semibold m-2">
          Starts at ₹149. Cancel at any time.
        </h5>

        <p className="m-2 mt-6">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-2 m-2">
          <input type="text" placeholder="Email address" className="p-4 w-full md:w-8/12 bg-black/60 border border-gray-500 rounded" />
          <button type="submit" className="p-4 px-6 bg-red-600 hover:bg-red-700 font-semibold text-xl rounded"
          >Get Started &gt;</button>
        </div>
      </form>
    </div>
  );
};

export default Signup;