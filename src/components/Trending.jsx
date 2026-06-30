import "../style/Trending.css";
import MovieCard from "../components/Moviecard";
import { useEffect, useState } from "react";

function Trending() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/trending/movie/week?api_key=467b48a97dd7533d975570ce843af624",
    )
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.results);
      });
  }, []);

  return (
    <section className="trending">
      <h2 className="trending-title">Trending Now</h2>

      <div className="movie-row">
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            rank={index + 1}
            image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Trending;
