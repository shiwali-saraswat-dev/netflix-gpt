import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addPopularMovies } from "../utils/movieSlice";
import useTmdbLanguage from "./useTmdbLanguage";

const usePopularMovies = () => {
  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const language = useTmdbLanguage();

  const popularMovies = useSelector((store) => store.movie.popularMovies);

  const getPopularMovies = async (language) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/popular?page=1&language=${language}`,
      API_OPTIONS
    );
    const json = await data.json();
    dispatch(addPopularMovies(json.results));
  };

  useEffect(() => {
    !popularMovies && getPopularMovies();
  }, [language]);
};

export default usePopularMovies;