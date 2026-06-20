import { useState, useEffect } from "react";
import { getMovies, getGenres, searchMovies } from "../services/tmdApi";
import type { Movie, Genre } from "../models";
import { MoviesList } from "../components/MovieList";
import { GenreBadge } from '../components/GenreBadge';
import { useDebounce } from "../hooks/useDebounce";

interface MoviesPageProps {
    search: string;
    selectedGenre: number | null;
    setSelectedGenre: (id: number | null) => void;
    page: number;
    setPage: (page: number | ((prev: number) => number)) => void;
}

export function MoviesPage({
                               search,
                               selectedGenre,
                               setSelectedGenre,
                               page,
                               setPage
                           }: MoviesPageProps) {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [genres, setGenres] = useState<Genre[]>([]);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        getGenres()
            .then((data) => setGenres(data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        let isCurrent = true;

        const loadData = async () => {
            setLoading(true);
            try {
                let data;

                if (debouncedSearch.trim()) {
                    data = await searchMovies(debouncedSearch.trim(), page);
                } else {
                    data = await getMovies(page, selectedGenre || undefined);
                }

                if (isCurrent) {
                    setMovies(data.results);
                    setTotalPages(data.total_pages);
                }
            } catch (error) {
                console.error(error);
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => {
            isCurrent = false;
        };
    }, [page, selectedGenre, debouncedSearch]);

    const handleGenreSelect = (id: number) => {
        setSelectedGenre(selectedGenre === id ? null : id);
        setPage(1);
    };

    return (
        <div className="movies-page-layout">
            <aside className="sidebar">
                <h3>Filter by Genres</h3>
                <div className="genres-container">
                    {genres.map((g) => (
                        <GenreBadge
                            key={g.id}
                            name={g.name}
                            isActive={selectedGenre === g.id}
                            onClick={() => handleGenreSelect(g.id)}
                        />
                    ))}
                </div>
            </aside>

            <main className="main-content">
                {loading ? (
                    <div className="loader">Loading...</div>
                ) : (
                    <>
                        <MoviesList movies={movies} />

                        {totalPages > 1 && (
                            <div className="pagination-bar">
                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage((p) => p - 1)}
                                >
                                    Prev
                                </button>
                                <span>{page} of {totalPages}</span>
                                <button
                                    disabled={page === totalPages}
                                    onClick={() => setPage((p) => p + 1)}
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}