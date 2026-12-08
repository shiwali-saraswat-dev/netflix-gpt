import { addPopularMovies } from "../utils/movieSlice";
import useMovieList from "./useMovieList";

const usePopularMovies = () =>
  useMovieList("popular", "popularMovies", addPopularMovies);

export default usePopularMovies;