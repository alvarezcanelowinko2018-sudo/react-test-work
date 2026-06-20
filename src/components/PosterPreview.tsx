import {IMAGE_BASE_URL} from "../services/tmdApi.ts";

interface PosterProps {
    path: string | null;
    alt: string;
}

export function PosterPreview ({ path, alt}: PosterProps) {
    const imageUrl = path
    ? `${IMAGE_BASE_URL}${path}`
        : 'https://via.placeholder.com/500x750?text=No+Poster';

    return (
        <div className="poster-wrap">
            <img src={imageUrl} alt={alt} className='poster-img' />
        </div>
    );
}