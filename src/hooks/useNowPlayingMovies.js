import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/movieSlice";
import useTmdbLanguage from "./useTmdbLanguage";

const useNowPlayingMovies = () => {

  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const language = useTmdbLanguage();

  const getNowPlayingMovies = async () => {
    try {
      const fetchList = async (language) => {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/now_playing?page=1&language=${language}`,
        API_OPTIONS
      );
      if (!data.ok) throw new Error("TMDB request failed: " + data.status);
      return (await data.json()).results;
    };

    // Second request only when the app language isn't English
    const [localized, english] = await Promise.all([
      fetchList(language),
      language === "en-US" ? Promise.resolve(null) : fetchList("en-US"),
    ]);

    let movies = localized;
    if (english) {
      const englishById = Object.fromEntries(english.map((m) => [m.id, m]));
      movies = localized.map((m) => ({
        ...m,
        title: m.title || englishById[m.id]?.title || m.original_title,
        overview: m.overview || englishById[m.id]?.overview || "",
      }));
    }

    dispatch(addNowPlayingMovies(movies));
    } catch (error) {
      console.error(error);
      dispatch(addNowPlayingMovies([]));
    }
  };

  useEffect (() => {
    getNowPlayingMovies();
  }, [language]);
};

export default useNowPlayingMovies;