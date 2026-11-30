import { mutationOptions, type QueryClient } from "@tanstack/react-query";
import { addFavorite, removeFavorite, type FavoriteStatus } from "./favorites";
import { getApiErrorMessage } from "../../utils/get-api-error-message";
export const favoriteMutations = {
  add: (queryClient: QueryClient) =>
    mutationOptions({
      mutationKey: ["favorites", "add"],
      mutationFn: addFavorite,
      onSuccess: async (_data, movieId) => {
        queryClient.setQueryData<FavoriteStatus>(["favorites", movieId], { isFavorite: true });
        await queryClient.invalidateQueries({ queryKey: ["favorites"], exact: true });
      },
      onError: (error) => {
        alert(getApiErrorMessage(error, "즐겨찾기 등록에 실패했어요."));
      },
    }),

  remove: (queryClient: QueryClient) =>
    mutationOptions({
      mutationKey: ["favorites", "remove"],
      mutationFn: removeFavorite,
      onSuccess: async (_data, movieId) => {
        queryClient.setQueryData<FavoriteStatus>(["favorites", movieId], { isFavorite: false });
        await queryClient.invalidateQueries({ queryKey: ["favorites"], exact: true });
      },
      onError: (error) => {
        alert(getApiErrorMessage(error, "즐겨찾기 해제에 실패했어요."));
      },
    }),
};