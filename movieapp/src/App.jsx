import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setsearch] = useState("");
  const [res, setres] = useState([]);
  const [err, seterr] = useState("");
  const [load, setload] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    const url = `https://www.omdbapi.com/?apikey=64967968&s=${encodeURIComponent(search)}`;

    seterr("");
    setload(true);

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Movie not found");

      const data = await response.json();
      if (data.Response === "False") throw new Error(data.Error);

      setres(data.Search || []);
    } catch (error) {
      seterr(error.message);
      setres([]);
    } finally {
      setload(false);
    }
  }

  return (
    <>
      <div className="container">
        <p>Movie search here</p>
        <form onSubmit={searchMovie}>
          <input
            type="search"
            value={search}
            onChange={(e) => setsearch(e.target.value)}
          />
          <button type="submit">search</button>
        </form>

        {load && <p>Loading...</p>}
        {err && <p>{err}</p>}

        <div className="movielist">
          {res.map((val) => (
            <div key={val.imdbID}>
              <h3>{val.Title}</h3>
              <p>{val.Year}</p>
              <img src={val.Poster} alt={val.Title} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default App;