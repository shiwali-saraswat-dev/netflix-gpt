import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import useTmdbLanguage from "./useTmdbLanguage";
import useMoviesForLanguage from "./useMoviesForLanguage";

/**
 * Loads a TMDB movie list for the current language and caches it in Redux.
 * - endpoint: TMDB path, e.g. "now_playing"
 * - stateKey: where it lives in the store, e.g. "nowPlayingMovies"
 * - addAction: the slice action that saves { language, movies }
 *
 * Switching language fetches only if that language isn't cached yet.
 */
const useMovieList = (endpoint, stateKey, addAction) => {
  const dispatch = useDispatch();
  const language = useTmdbLanguage();
  const cached = useMoviesForLanguage(stateKey);

  useEffect(() => {
    // Already in the store for this language: no API call
    if (cached?.length) return;

    const fetchList = async (lang) => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${endpoint}?page=1&language=${lang}`,
        API_OPTIONS
      );
      if (!response.ok) throw new Error("TMDB request failed: " + response.status);
      return (await response.json()).results;
    };

    const loadMovies = async () => {
      try {
        // English is fetched too (when needed) to fill in missing translations
        const [localized, english] = await Promise.all([
          fetchList(language),
          language === "en-US" ? Promise.resolve(null) : fetchList("en-US"),
        ]);

        let movies = localized;
        movies = movies.filter((m) => !m.adult); // exclude adult movies

        if (english) {
          const englishById = Object.fromEntries(english.map((m) => [m.id, m]));
          movies = localized.map((m) => ({
            ...m,
            title: m.title || englishById[m.id]?.title || m.original_title,
            overview: m.overview || englishById[m.id]?.overview || "",
          }));
        }

        // Saved under ITS OWN language, so a slow response can never
        // overwrite the list of a different language
        dispatch(addAction({ language, movies }));
      } catch (error) {
        console.error(error);
        dispatch(addAction({ language, movies: [] })); // stops the shimmer
      }
    };

    loadMovies();
  }, [language]);
};

export default useMovieList;