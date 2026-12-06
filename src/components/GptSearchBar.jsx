import { useRef, useState } from "react";
import gemini from "../utils/gemini";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../utils/gptSlice";
import { useTranslation } from "react-i18next";
import useTmdbLanguage from "../hooks/useTmdbLanguage";

const GptSearchBar = () => {
    const dispatch = useDispatch(); 

    const { t } = useTranslation();
    const language = useTmdbLanguage();

    const searchText = useRef(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // search movie in TMDB
    const searchMovieTMDB = async (movie) => {
        const data = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movie)}&include_adult=false&language=${language}&page=1`,
            API_OPTIONS
        );
        const json = await data.json();
        return json.results;
    };

    const handleGptSearch = async (e) => {
        e.preventDefault();
        const query = searchText.current.value.trim();
        if (!query || loading) return;

        setLoading(true);
        setError("");

        const gptQuery =
        "Act as a Movie Recommendation System and suggest some movies for the query: " +
        query +
        ". Only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";

        let gptMovies;
        try {
            const response = await gemini.models.generateContent({
                model: "gemini-3.5-flash",
                contents: gptQuery,
            });

            gptMovies = response.text.split(",").map((m) => m.trim()).filter(Boolean);
            // ["Andaz Apna Apna", "Hera Pheri", "Chupke Chupke", "Jaane Bhi Do Yaaro", "Padosan"]

            // For each movie I will search TMDB API
            const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
            // [Promise, Promise, Promise, Promise, Promise]

            const tmdbResults = await Promise.all(promiseArray);

            dispatch(
                addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
            );
        } catch (err) {
            setError(err.message);
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="pt-[35%] md:pt-[10%] flex justify-center">
        <form onSubmit={ handleGptSearch } className="w-full md:w-1/2 bg-black grid grid-cols-12">
            <input type="text" ref={ searchText }
            className="p-2 m-2 col-span-9 rounded border border-gray-500 bg-black/60 text-white placeholder-gray-300 focus:border-white focus:outline-none"
            placeholder={ t("gpt.placeholder") }
            />

            <button type="submit" disabled={ loading }
            className="col-span-3 m-2 py-2 px-4 bg-red-700 text-white rounded-lg disabled:opacity-50"
            >
            { loading ? t("gpt.searching") : t("gpt.searching") }
            </button>

            { error && <p className="col-span-12 m-2 text-sm text-red-400">{ error }</p> }
        </form>
        </div>
    );
};

export default GptSearchBar;