import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";
import MainContainerShimmer from "./MainContainerShimmer";
import useMoviesForLanguage from "../hooks/useMoviesForLanguage";
import { BACK_TRAILER_FILTER } from "../utils/constants";
import { pickBackgroundTrailerMovie } from "../utils/pickBackgroundTrailerMovie";

const MainContainer = () => {
  const movies = useMoviesForLanguage("nowPlayingMovies");
  if (!movies) return <MainContainerShimmer />; // still loading
  if (!movies.length) return null; // loaded, nothing to show

  const backgroundTrailerMovie = pickBackgroundTrailerMovie(movies, BACK_TRAILER_FILTER);
  if (!backgroundTrailerMovie) return null; // every movie was filtered out

  const { title, overview, id, original_language, backdrop_path } = backgroundTrailerMovie;

  return (
    <div className="my-3 bg-black pt-[30%] md:pt-0">
      <div className="relative w-full aspect-video overflow-hidden">
        <VideoTitle title={title} overview={overview} />
        <VideoBackground movieId={id} originalLanguage={original_language} backdropPath={backdrop_path} />
        <div className="absolute bottom-0 inset-x-0 h-1/4 bg-linear-to-t from-black pointer-events-none" />
      </div>
    </div>
  );
};

export default MainContainer;