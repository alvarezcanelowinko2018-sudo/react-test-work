import type { Genre, Movie, MovieDetailed } from "../models";

const TOKEN = import.meta.env.VITE_TMDB_API_TOKEN;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${TOKEN}`
    }
};

export async function getMovies(page: number = 1, genreId?: number) {
    let url = `${BASE_URL}/discover/movie?page=${page}&language=ru-RU`;

    if (genreId) {
        url += `&with_genres=${genreId}`;
    }

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Failed to fetch movies');
    const data = await response.json();

    return data as { results: Movie[]; total_pages: number };
}

export async function getGenres() {
    const response = await fetch(`${BASE_URL}/genre/movie/list?language=ru-RU`, options);
    if (!response.ok) throw new Error('Failed to fetch genres');
    const data = await response.json();

    return data.genres as Genre[];
}

export async function searchMovies(query: string, page: number = 1) {
    const response = await fetch(`${BASE_URL}/search/movie?query=${query}&page=${page}&language=ru-RU`, options);
    if (!response.ok) throw new Error('Failed to search movies');
    const data = await response.json();

    return data as { results: Movie[]; total_pages: number };
}

export async function getMovieDetails(id: string) {
    const response = await fetch(`${BASE_URL}/movie/${id}?language=ru-RU`, options);
    if (!response.ok) throw new Error('Failed to fetch movie details');
    const data = await response.json();

    return data as MovieDetailed;
}