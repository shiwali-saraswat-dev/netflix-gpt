import { useSelector } from "react-redux";
import useTmdbLanguage from "./useTmdbLanguage";

/**
 * Returns the cached movie list for the CURRENT app language.
 * stateKey: "nowPlayingMovies" | "popularMovies" | "topRatedMovies"
 * Returns undefined while that language hasn't been loaded yet.
 */
const useMoviesForLanguage = (stateKey) => {
  const language = useTmdbLanguage();
  return useSelector((store) => store.movie[stateKey]?.[language]);
};

export default useMoviesForLanguage;