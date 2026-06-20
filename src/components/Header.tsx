import { useNavigate } from "react-router";
import { UserInfo } from "./UserInfo.tsx";
import { useTheme } from "../hooks/useTheme.ts";

interface HeaderProps {
    search: string;
    setSearch: (value: string) => void;
    setSelectedGenre: (id: number | null) => void;
    setPage: (page: number) => void;
}

export function Header({ search, setSearch, setSelectedGenre, setPage }: HeaderProps) {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    const handleLogoClick = () => {
        setSearch('');
        setSelectedGenre(null);
        setPage(1);
        navigate('/');
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        setPage(1);
    };

    return (
        <header className="main-header">
            <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
                Movies For You
            </div>

            <div className="search-block">
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={search}
                    onChange={handleSearchChange}
                />
                {search && (
                    <button className="clear-search" onClick={() => setSearch('')}>
                        ✕
                    </button>
                )}
            </div>

            <div className="user-info" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
                <UserInfo />
            </div>
        </header>
    );
}