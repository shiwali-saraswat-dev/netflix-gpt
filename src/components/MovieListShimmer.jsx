import Shimmer from "./Shimmer";

const MovieListShimmer = () => (
  <div className="py-2" aria-busy="true">
    {/* Row title */}
    <Shimmer className="h-6 md:h-8 w-40 my-4" />

    {/* Poster placeholders, same size as MovieCard */}
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="w-44 md:w-60 shrink-0">
          <Shimmer className="w-full aspect-[2/3]" />
        </div>
      ))}
    </div>
  </div>
);

export default MovieListShimmer;