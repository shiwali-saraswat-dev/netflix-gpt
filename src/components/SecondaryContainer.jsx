import useMoviesForLanguage from "../hooks/useMoviesForLanguage";
import MovieList from "./MovieList";

const SecondaryContainer = () => {

    const nowPlaying = useMoviesForLanguage("nowPlayingMovies");
    const topRated = useMoviesForLanguage("topRatedMovies");
    const popular = useMoviesForLanguage("popularMovies");

    //const movies = useSelector((store) => store.movie);

    return (
        <div className="bg-black">
            <div className="mt-0 md:-mt-52 px-4 md:px-12 pb-12 relative z-20">
                <MovieList title={"Now Playing"} movies={nowPlaying} />
                <MovieList title={"Top Rated"} movies={topRated} />
                <MovieList title={"Popular"} movies={popular} />
            </div>
        </div>
    );
};

export default SecondaryContainer;