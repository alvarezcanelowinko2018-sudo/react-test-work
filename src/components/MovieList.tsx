import type {Movie} from "../models";
import {MoviesListCard} from "./MovieListCard.tsx";

interface listProps {
    movies: Movie[];
}
export function MoviesList({movies}: listProps) {
    if (movies.length === 0) {
        return <div className='no-movies'>No movies found</div>;
    }
    return (
        <div className='movies-grid'>
            {movies.map((item) => (
                <MoviesListCard key={item.id} movie={item}/>
            ))}
        </div>
    );
}






















