import MovieCard from "./MovieCard";
import MovieListShimmer from "./MovieListShimmer";

const MovieList = ({ title, movies }) => {
    if (!movies) return <MovieListShimmer />; // still loading
    // Hide a row if it has no movies (your "Popular" row is empty right now)
    if (!movies?.length) return null;

    return (
        <div className="py-2">
            <h2 className="text-lg md:text-3xl py-4 text-white">{ title }</h2>

            <div className="flex overflow-x-auto gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                { movies.map((movie) => (
                    <div key={ movie.id } className="w-44 md:w-60 shrink-0">
                        <MovieCard posterPath={ movie.poster_path } />
                    </div>
                )) }
            </div>
        </div>
    );
};

export default MovieList;