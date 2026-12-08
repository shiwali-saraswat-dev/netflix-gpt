import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/movieSlice";
import useTmdbLanguage from "./useTmdbLanguage";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  const language = useTmdbLanguage();

  const trailerVideo = useSelector((store) => store.movie.trailerVideo);

  const getMovieVideos = async (language) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?language=${language}`,
      API_OPTIONS
    );
    const json = await data.json();

    const filterData = json.results.filter((video) => video.type === "Trailer");
    const trailer = filterData.length ? filterData[0] : json.results[0];
    dispatch(addTrailerVideo(trailer));
  };
  
  useEffect(() => {
    !trailerVideo && getMovieVideos();
  }, [language]);
};

export default useMovieTrailer;