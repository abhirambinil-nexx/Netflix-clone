import "../style/MovieCard.css";

function MovieCard({ rank, image }) {
  return (
    <div className="movie-card">

      <span className="movie-rank">
        {rank}
      </span>

      <img
        src={image}
        alt="movie"
        className="movie-image"
      />

    </div>
  );
}

export default MovieCard;
