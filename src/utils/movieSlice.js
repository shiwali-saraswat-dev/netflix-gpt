import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: "movie",
    initialState: {
        // Each list is cached per TMDB language, e.g. { "en-US": [...], "hi-IN": [...] }
        // A missing key means "not loaded yet" (the UI shows the shimmer)
        nowPlayingMovies: {},
        popularMovies: {},
        topRatedMovies: {},
        trailerVideo: null,
    },
    reducers: {
        addNowPlayingMovies: (state, action) => {
            const { language, movies } = action.payload;
            state.nowPlayingMovies[language] = movies;
        },
        addPopularMovies: (state, action) => {
            const { language, movies } = action.payload;
            state.popularMovies[language] = movies;
        },
        addTopRatedMovies: (state, action) => {
            const { language, movies } = action.payload;
            state.topRatedMovies[language] = movies;
        },
        addTrailerVideo: (state, action) => {
            state.trailerVideo = action.payload;
        },
    },
});

export const { addNowPlayingMovies, addPopularMovies, addTopRatedMovies, addTrailerVideo } = movieSlice.actions;

export default movieSlice.reducer;