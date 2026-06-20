import { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router";
import { getMovieDetails } from "../services/tmdApi";
import type { MovieDetailed } from "../models";
import { PosterPreview } from '../components/PosterPreview';
import { MovieInfo } from '../components/MovieInfo';

export function MovieDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [movie, setMovie] = useState<MovieDetailed | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        getMovieDetails(id)
            .then((data) => {
                setMovie(data);
            })
            .catch((err) => {
                console.error(err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="loader">Loading movie details...</div>;
    }

    if (!movie) {
        return <div className="error-message">Movie not found.</div>;
    }

    return (
        <div className="movie-details-layout">
            <button className="back-button" onClick={() => navigate(-1)}>
                Back
            </button>
            <div className="movie-details-content">
                <PosterPreview path={movie.poster_path} alt={movie.title} />
                <MovieInfo
                    title={movie.title}
                    overview={movie.overview}
                    rating={movie.vote_average}
                    genres={movie.genres}
                />
            </div>
        </div>
    );
}