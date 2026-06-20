import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router";
import { Header } from './components/Header';
import { MoviesPage } from './containers/MoviesPage';
import { MovieDetailsPage } from './containers/MovieDetailsPage';

export default function App() {
    const [search, setSearch] = useState('');
    const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
    const [page, setPage] = useState(1);

    return (
        <Router>
            <div className="app-container">
                <Header
                    search={search}
                    setSearch={setSearch}
                    setSelectedGenre={setSelectedGenre}
                    setPage={setPage}
                />
                <main className="main-layout">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <MoviesPage
                                    search={search}
                                    selectedGenre={selectedGenre}
                                    setSelectedGenre={setSelectedGenre}
                                    page={page}
                                    setPage={setPage}
                                />
                            }
                        />
                        <Route path="/movies/:id" element={<MovieDetailsPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}