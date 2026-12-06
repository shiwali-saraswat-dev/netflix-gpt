import { IMG_CDN_URL } from "../utils/constants";

const GptMovieCard = ({ movie }) => {
  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

  return (
    <article className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/10">
      { movie.poster_path ? (
        <img
          src={ IMG_CDN_URL + movie.poster_path }
          alt={ movie.title }
          className="w-28 sm:w-36 shrink-0 aspect-[2/3] rounded-lg object-cover"
        />
      ) : (
        <div className="w-28 sm:w-36 shrink-0 aspect-[2/3] rounded-lg bg-white/10" />
      ) }

      <div className="min-w-0 py-1 text-left">
        <h3 className="text-lg font-semibold sm:text-xl">{ movie.title }</h3>

        <p className="mt-1 flex items-center gap-3 text-sm text-gray-300">
          { year && <span>{ year }</span>}
          { rating && (
            <span className="rounded bg-yellow-500/20 px-2 py-0.5 font-semibold text-yellow-300">
              ★ { rating }
            </span>
          ) }
        </p>

        { movie.overview && (
          <p className="mt-3 line-clamp-4 text-sm text-gray-300">
            { movie.overview }
          </p>
        ) }
      </div>
    </article>
  );
};

export default GptMovieCard;