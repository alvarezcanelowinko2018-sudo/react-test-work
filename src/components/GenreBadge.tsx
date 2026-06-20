interface Props {
    name: string;
    isActive?: boolean;
    onClick?: () => void;
}

export function GenreBadge ({ name, isActive, onClick }: Props) {
    return (
        <span className={`genre-badge ${isActive ? 'active' : ''}`}
            onClick={onClick}>
            {name}
        </span>
    );
}




































