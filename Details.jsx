import { useParams, useNavigate } from "react-router-dom";
import { useMovie, useToggleFavorite } from "../hooks/useMovies";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data } = useMovie(id);
  const favMutation = useToggleFavorite();

  if (!data) return null;

  return (
    <div>
      <img src={data.posterUrl} width="200" />
      <h1>{data.title}</h1>
      <p>{data.description}</p>

      <button
        onClick={() =>
          favMutation.mutate({
            id: data.id,
            isFavorite: !data.isFavorite,
          })
        }
      >
        {data.isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>

      <br />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}
