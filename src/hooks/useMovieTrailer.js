import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/movieSlice";
import useTmdbLanguage from "./useTmdbLanguage";

/**
 * Finds a YouTube trailer for a movie and stores it in Redux.
 * Tries these video languages in order and stops at the first match:
 *   1. the app language, 2. English, 3. the movie's original language.
 * (TMDB tags a video with the language it was uploaded in, so a Turkish
 * film's trailer is usually only listed under Turkish.)
 */
const useMovieTrailer = (movieId, originalLanguage) => {
  const dispatch = useDispatch();
  const language = useTmdbLanguage();

  useEffect(() => {
    if (!movieId) return;

    // Ignore the result if the movie or language changed while we waited
    let ignore = false;

    // Videos TMDB lists for this movie in one language
    const fetchVideos = async (lang) => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=${lang}`,
        API_OPTIONS
      );
      if (!response.ok) throw new Error("TMDB videos request failed: " + response.status);

      const json = await response.json();
      return json.results ?? [];
    };

    // Best video first: Trailer, then Teaser, then anything else
    const pickTrailer = (videos) =>
      videos.find((v) => v.type === "Trailer") ??
      videos.find((v) => v.type === "Teaser") ??
      videos[0] ??
      null;

    const getMovieVideos = async () => {
      try {
        // Languages to try, without duplicates
        const languages = [
          ...new Set([language, "en-US", originalLanguage].filter(Boolean)),
        ];

        let trailer = null;
        for (const lang of languages) {
          // The player is a YouTube iframe, so keep only YouTube videos
          const videos = (await fetchVideos(lang)).filter((v) => v.site === "YouTube");
          trailer = pickTrailer(videos);
          if (trailer) break; // found one, stop trying
        }

        if (!ignore) dispatch(addTrailerVideo(trailer));
      } catch (error) {
        console.error(error);
        if (!ignore) dispatch(addTrailerVideo(null));
      }
    };

    getMovieVideos();

    return () => {
      ignore = true;
    };
  }, [movieId, language, originalLanguage]);
};

export default useMovieTrailer;