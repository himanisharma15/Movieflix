import { Link } from "react-router-dom";
import { useToggleFavorite } from "../hooks/useMovies";

export default function MovieCard({ movie }) {
  const favMutation = useToggleFavorite();

  return (
    <div>
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.posterUrl} width="150" />
      </Link>

      <h3>{movie.title}</h3>
      <p>
        {movie.releaseYear} | ⭐ {movie.rating}
      </p>

      <button
        onClick={() =>
          favMutation.mutate({
            id: movie.id,
            isFavorite: !movie.isFavorite,
          })
        }
      >
        {movie.isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>
    </div>
  );
}
