import { addTopRatedMovies } from "../utils/movieSlice";
import useMovieList from "./useMovieList";

const useTopRatedMovies = () =>
  useMovieList("top_rated", "topRatedMovies", addTopRatedMovies);

export default useTopRatedMovies;