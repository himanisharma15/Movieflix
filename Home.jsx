import { useMovies } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const { data, isLoading } = useMovies();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      {data.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
