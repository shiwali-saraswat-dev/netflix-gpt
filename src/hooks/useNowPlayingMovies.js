import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/movieSlice";
import useTmdbLanguage from "./useTmdbLanguage";

const useNowPlayingMovies = () => {

  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const nowPlayingMovies = useSelector(
    (store) => store.movie.nowPlayingMovies
  );

  const language = useTmdbLanguage();

  const getNowPlayingMovies = async () => {
    try {
      const fetchList = async (language) => {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/now_playing?page=1&language=${language}`,
        API_OPTIONS
      );

      // fetch() doesn't throw on HTTP errors (401, 404...), so check explicitly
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
      // Look up English movies by id: { 123: {...}, 456: {...} }
      const englishById = Object.fromEntries(english.map((m) => [m.id, m]));

      // Fill in any title or description that TMDB left empty
      movies = localized.map((m) => ({
        ...m,
        title: m.title || englishById[m.id]?.title || m.original_title,
        overview: m.overview || englishById[m.id]?.overview || "",
      }));
    }

    dispatch(addNowPlayingMovies(movies));
    } catch (error) {
      console.error(error);

      // Store an empty list so the UI stops showing the loading shimmer
      dispatch(addNowPlayingMovies([]));
    }
  };

  // Fetch on mount, and fetch again each time the language changes
  useEffect (() => {
    // Fetch only if the movies aren't already in the store (avoids repeat API calls)
    !nowPlayingMovies && getNowPlayingMovies();
  }, [language]);
};

export default useNowPlayingMovies;