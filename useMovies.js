import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";

export const useMovies = () =>
  useQuery({
    queryKey: ["movies"],
    queryFn: async () => (await api.get("/movies")).data.data,
  });

export const useMovie = (id) =>
  useQuery({
    queryKey: ["movie", id],
    queryFn: async () => (await api.get(`/movies/${id}`)).data.data,
  });

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isFavorite }) =>
      api.put(`/movies/${id}/favorite`, { isFavorite }),
    onSuccess: () => {
      queryClient.invalidateQueries(["movies"]);
    },
  });
};
