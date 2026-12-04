import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/movieSlice";

const useNowPlayingMovies = () => {

  const dispatch = useDispatch();

  const getNowPlayingMovies = async () => {
    try {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/now_playing?page=1",
        API_OPTIONS
      );

      if (!data.ok) throw new Error("TMDB request failed: " + data.status);

      const json = await data.json();
      console.log("json: ", json.results);
      dispatch(addNowPlayingMovies(json.results));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect (() => {
    getNowPlayingMovies();
  }, []);
};

export default useNowPlayingMovies;