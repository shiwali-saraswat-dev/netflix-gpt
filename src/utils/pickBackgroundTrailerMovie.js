/**
 * Chooses the background trailer movie from a TMDB list.
 * - allowAdult: when false, movies flagged adult are skipped
 * - genreId: when set, movies in that genre are preferred
 * If nothing matches the genre, any allowed movie is used instead,
 * so the background trailer is never empty just because of the genre filter.
 */
export const pickBackgroundTrailerMovie = (movies, { allowAdult = false, genreId = null } = {}) => {
  const allowed = allowAdult ? movies : movies.filter((m) => !m.adult);

  const inGenre = genreId
    ? allowed.filter((m) => m.genre_ids?.includes(genreId))
    : allowed;

  return inGenre[0] ?? allowed[0] ?? null;
};