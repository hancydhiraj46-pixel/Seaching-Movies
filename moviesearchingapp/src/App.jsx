
import { useState } from "react";
import "./App.css";

// Paste your actual OMDb API key here
const API_KEY = "YOUR_API_KEY";

const App = () => {
    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function searchMovie(e) {
        e.preventDefault();

        if (!search.trim()) {
            setError("Please enter movie name!");
            setData([]);
            return;
        }

        try {
            setLoading(true);
            setError("");
            setData([]);

            const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`;

            const res = await fetch(url);
            const result = await res.json();

            if (result.Response === "True") {
                setData(result.Search);
            } else {
                setError(result.Error || "Movies not found!");
            }
        } catch (err) {
            setError("Something went wrong! Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">

            <h1>🎬 Movie Search App</h1>

            <p className="subtitle">
                Search your favourite movies
            </p>

            <form onSubmit={searchMovie}>
                <input
                    type="search"
                    placeholder="Enter movie name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>

            {loading && (
                <h2 className="loading">Loading movies...</h2>
            )}

            {error && (
                <h3 className="error">{error}</h3>
            )}

            <div className="movie-container">

                {data.map((val) => (

                    <div className="movie-card" key={val.imdbID}>

                        <img
                            src={
                                val.Poster && val.Poster !== "N/A"
                                    ? val.Poster
                                    : "https://placehold.co/200x300?text=No+Poster"
                            }
                            alt={val.Title}
                        />

                        <div className="movie-info">

                            <h2>{val.Title}</h2>

                            <p>Year: {val.Year}</p>

                            <p>Type: {val.Type}</p>

                            <a
                                href={`https://www.imdb.com/title/${val.imdbID}/`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                View Details →
                            </a>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default App;