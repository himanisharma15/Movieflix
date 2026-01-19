import { useMovies } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

export default function Favourites() {
  const { data } = useMovies();
  const favourites = data?.filter((movie) => movie.isFavorite);

  if (!favourites || favourites.length === 0) {
    return <p>No favourite movies yet</p>;
  }

  return (
    <div>
      <h2>{favourites.length} Movies in Favourites</h2>

      {favourites.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
