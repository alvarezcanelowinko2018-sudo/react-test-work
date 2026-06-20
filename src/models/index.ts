export interface Genre {
    id: number;
    name: string;
}
export interface Movie {
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    vote_average: number;
    genre_ids: number[];
    release_date: string;
}
export interface MovieDetailed {
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    vote_average: number;
    genres: Genre[];
    runtime: number;
    release_date: string;
}


























