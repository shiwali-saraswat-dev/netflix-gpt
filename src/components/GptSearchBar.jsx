import { useRef, useState } from "react";
import gemini from "../utils/gemini";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../utils/gptSlice";
import { useTranslation } from "react-i18next";
import useTmdbLanguage from "../hooks/useTmdbLanguage";

const suggestionKeys = ["comedy90s", "family", "thriller", "romance"];

const GptSearchBar = ({ loading, setLoading }) => {
    const dispatch = useDispatch(); 

    const { t } = useTranslation();
    const language = useTmdbLanguage();

    const searchText = useRef(null);
    const [error, setError] = useState("");

    // search movie in TMDB
    const searchMovieTMDB = async (movie) => {
        const data = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movie)}&include_adult=false&language=${language}&page=1`,
            API_OPTIONS
        );
        const json = await data.json();
        return json.results ?? [];
    };

    // Shared by the form and the suggestion chips
    const runSearch = async (query) => {
        const text = query.trim();
        if (!text || loading) return;

        searchText.current.value = text;
        setLoading(true);
        setError("");

        const gptQuery =
            "Act as a Movie Recommendation System and suggest some movies for the query: " +
            text +
            ". Only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";

        try {
            const response = await gemini.models.generateContent({
                model: "gemini-3.5-flash",
                contents: gptQuery,
            });

            const gptMovies = response.text.split(",").map((m) => m.trim()).filter(Boolean);

            const tmdbResults = await Promise.all(gptMovies.map(searchMovieTMDB));

            dispatch(
                addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        runSearch(searchText.current.value);
    };

    return (
        <div className="my-6 pt-[30%] md:pt-[9%] px-4 text-center text-white">
            <h1 className="text-3xl md:text-5xl font-bold">{ t("gpt.heading") }</h1>
            <p className="mt-3 text-gray-300 md:text-lg">{ t("gpt.subheading") }</p>

            <form onSubmit={handleSubmit}
                className="mx-auto mt-8 grid w-full max-w-3xl grid-cols-12 gap-2 rounded-lg border border-white/10 bg-black/60 p-2 backdrop-blur-sm"
            >
                <input type="text" ref={ searchText } placeholder={ t("gpt.placeholder") } aria-label={ t("gpt.placeholder") }
                className="col-span-12 sm:col-span-9 rounded border border-gray-500 bg-black/60 p-3 text-white placeholder-gray-300 focus:border-white focus:outline-none"
                />

                <button type="submit" disabled={ loading }
                className="col-span-12 sm:col-span-3 rounded-lg bg-red-700 px-4 py-3 text-white hover:bg-red-600 disabled:opacity-50"
                >
                { loading ? t("gpt.searching") : t("gpt.search") }
                </button>
            </form>

            {/* One-click ideas */}
            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2">
                { suggestionKeys.map((key) => (
                <button key={ key } type="button" disabled={ loading }
                    onClick={ () => runSearch(t(`gpt.suggestions.${key}`)) }
                    className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm hover:bg-white/20 disabled:opacity-50"
                >
                    { t(`gpt.suggestions.${key}`) }
                </button>
                )) }
            </div>

            { error && (
                <p role="alert" className="mt-3 text-sm text-red-400">
                { error }
                </p>
            ) }
        </div>
    );
};

export default GptSearchBar;