import { useState } from "react";
import { BG_URL } from "../utils/constants";
import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";

const GPTSearch = () => {

  const [loading, setLoading] = useState(false);

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <img className="h-full w-full object-cover" src={ BG_URL } alt="back-img" />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/80 to-black" />
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 40% at 50% 25%, rgba(229,9,20,0.18), transparent 70%)",
          }}
        />
      </div>

      <GptSearchBar loading={ loading } setLoading={ setLoading } />
      <GptMovieSuggestions loading={ loading } />
    </div>
  );
  
};

export default GPTSearch;