import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import GptMovieCard from "./GptMovieCard";
import Shimmer from "./Shimmer";

const Wrapper = ({ children }) => (
  <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 text-white">
    { children }
  </section>
);

const GptMovieSuggestions = ({ loading }) => {

  const { t } = useTranslation();

  const { movieResults, movieNames } = useSelector((store) => store.gpt);

  // Searching: card-shaped skeletons
  if (loading) {
    return (
      <Wrapper>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          { Array.from({ length: 4 }, (_, i) => (
            <div key={ i }
              className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-3"
            >
              <Shimmer className="w-28 sm:w-36 shrink-0 aspect-[2/3] rounded-lg" />
              <div className="flex-1 space-y-3 py-1">
                <Shimmer className="h-6 w-2/3" />
                <Shimmer className="h-4 w-1/3" />
                <Shimmer className="h-4 w-full" />
                <Shimmer className="h-4 w-5/6" />
              </div>
            </div>
          )) }
        </div>
      </Wrapper>
    );
  }

  if (!movieNames) return null;

  // Best TMDB match for each suggested title
  const matches = movieNames
    .map((_, index) => movieResults?.[index]?.[0])
    .filter(Boolean);

  return (
    <Wrapper>
      { matches.length === 0 ? (
          <p className="text-center text-gray-300">{ t("gpt.noResults") }</p>
        ) : (
          <>
            <h2 className="mb-4 text-xl font-semibold md:text-2xl">
              { t("gpt.resultsTitle") }
            </h2>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              { matches.map((movie) => (
                <GptMovieCard key={ movie.id } movie={ movie } />
              )) }
            </div>
          </>
        )
      }
    </Wrapper>
  );
  
};

export default GptMovieSuggestions;