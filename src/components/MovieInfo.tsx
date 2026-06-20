import {StarsRating} from "./StarsRaiting.tsx";
import {GenreBadge} from './GenreBadge';
import type {Genre} from "../models";

interface MovieInfoProps {
    title: string;
    overview: string;
    rating: number;
    genres?: Genre[];
}

export function MovieInfo({ title, overview, rating, genres }: MovieInfoProps) {
    return (
        <div className="movie-text-block">
            <h2>{title}</h2>

            <StarsRating rating={rating} />

            {genres && genres.length > 0 && (
                <div className="info-genres">
                    {genres.map((g) => (
                        <GenreBadge key={g.id} name={g.name} />
                    ))}
                </div>
            )}

            <p className="description">
                {overview ? overview : 'Описание фильма пока не завезли.'}
            </p>
        </div>
    );
}