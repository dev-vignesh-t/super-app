import axios from "axios";

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

const MOVIE_API_KEY = import.meta.env.VITE_MOVIE_API_KEY;

export const searchMoviesByGenre = async (genre) => {
  const response = await movieClient.get("/", {
    params: { s: genre, type: "movie", apikey: MOVIE_API_KEY },
  });
  return response.data.Search || [];
};

export const fetchMovieDetails = async (imdbID) => {
  const response = await movieClient.get("/", {
    params: { i: imdbID, plot: "full", apikey: MOVIE_API_KEY },
  });
  return response.data;
};
