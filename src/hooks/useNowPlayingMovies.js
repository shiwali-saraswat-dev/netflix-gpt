import { addNowPlayingMovies } from "../utils/movieSlice";
import useMovieList from "./useMovieList";

const useNowPlayingMovies = () =>
  useMovieList("now_playing", "nowPlayingMovies", addNowPlayingMovies);

export default useNowPlayingMovies;