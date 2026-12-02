import { useState, useRef } from "react";
import Header from "./Header";
import { validateProfile } from "../utils/validate";
import { updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";

const profile = () => {
    const [message, setMessage] = useState(null);

    const displayName = useRef(null);
    const email = useRef(null);
    const phoneNumber = useRef(null);

    const handleClick = () => 
    {
        const errorMessage = validateProfile(displayName.current.value, email.current.value, phoneNumber.current.value);
        // console.log("errorMessage: ", errorMessage);
        setMessage(errorMessage);

        if(errorMessage) return;

        // Profile
        updateProfile(auth.currentUser, {
            displayName: displayName.current.value, 
            email: email.current.value,
            phoneNumber: phoneNumber.current.value,
        }).then(() => {
            // Profile updated!
            console.log("Profile Update Success");
        }).catch((error) => {
            // An error occurred
            const apiErrorCode = error.code;
            const apiErrorMessage = error.message;
            // console.log("apiErrorCode: ", apiErrorCode);
            // console.log("apiErrorMessage: ", apiErrorMessage);
            setMessage(apiErrorCode + "-" + apiErrorMessage);
        });

        console.log("displayName: ", displayName.current.value);
        console.log("email: ", email.current.value);
        console.log("phoneNumber", phoneNumber.current.value);
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
            {/* Header with bottom border */}
            <div className="relative z-10 border-b border-white/10 min-h-[80px]">
                <Header />
            </div>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-15 w-11/12 max-w-[550px]">
                <h1 className="text-3xl md:text-4xl mx-35 my-4 font-bold">Manage Profile</h1>

                <input type="text" ref={displayName} placeholder="Name" className="w-full m-2 p-2 border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none" />

                <input type="email" ref={email} placeholder="Email" className="w-full m-2 p-2 border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none" />

                <input type="text" ref={phoneNumber} placeholder="Phone" className="w-full m-2 p-2 border border-gray-500 bg-black/60 px-5 py-4 placeholder-gray-300 focus:border-white focus:outline-none" />

                <p className="m-2 text-red-700">{ message }</p>

                <button type="submit" onClick={ handleClick } className="w-full m-2 p-2 bg-red-600 font-semibold">Submit</button>
            </form>
        </div>
    )
}

export default profile;