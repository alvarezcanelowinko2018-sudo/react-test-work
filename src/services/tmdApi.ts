import type { Genre, Movie, MovieDetailed } from "../models";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

if (!API_KEY) {
    console.error('❌ TMDB API Key is missing! Check your .env file.');
}

export async function getMovies(page: number = 1, genreId?: number) {
    let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&page=${page}&language=ru-US`;

    if (genreId) {
        url += `&with_genres=${genreId}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch movies');
    const data = await response.json();

    return data as { results: Movie[]; total_pages: number };
}

export async function getGenres() {
    const url = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=ru-US`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch genres');
    const data = await response.json();

    return data.genres as Genre[];
}

export async function searchMovies(query: string, page: number = 1) {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}&language=ru-US`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to search movies');
    const data = await response.json();

    return data as { results: Movie[]; total_pages: number };
}

export async function getMovieDetails(id: string) {
    const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ru-US`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch movie details');
    const data = await response.json();

    return data as MovieDetailed;
}