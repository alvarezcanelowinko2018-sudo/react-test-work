interface Props {
    rating: number;
}
export function StarsRating({ rating }: Props) {

    const starsCount = Math.round(rating / 2);

    const starsArray = [1, 2, 3, 4, 5];

    return (
        <div className="stars-rating">
            {starsArray.map((num) => (
                <span key={num} className={`star ${num <= starsCount ? 'filled' : ''}`}>★</span>
            ))}
            <span className="rating-text">({rating.toFixed(1)})</span>
        </div>
    );
}

























