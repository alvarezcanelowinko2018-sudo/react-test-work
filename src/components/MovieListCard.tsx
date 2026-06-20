import type {Movie} from "../models";
import {useNavigate} from "react-router";
import {PosterPreview} from "./PosterPreview.tsx";
import {MovieInfo} from "./MovieInfo.tsx";

interface CardProps {
    movie: Movie;
}
export function MoviesListCard ({movie}: CardProps) {
    const navigate = useNavigate();

    const goToDetails = () => {
        navigate(`/movies/${movie.id}`);
    };
    return (
        <div className="movie-card" onClick={goToDetails}>
            <PosterPreview path={movie.poster_path} alt={movie.title}/>
            <MovieInfo title={movie.title} overview={movie.overview} rating={movie.vote_average}/>
        </div>
    );

}





























