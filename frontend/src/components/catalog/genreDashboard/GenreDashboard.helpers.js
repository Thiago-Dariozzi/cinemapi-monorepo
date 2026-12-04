export const countMoviesByGenre = (movies) => movies.reduce((counts, movie) => ({
    ...counts,
    [movie.genreId]: (counts[movie.genreId] ?? 0) + 1,
}), {});
