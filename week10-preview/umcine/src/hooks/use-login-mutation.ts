import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { login } from "../api/auth/login";
import { useAuthStore } from "../stores/auth-store";
import { getApiErrorMessage } from "../utils/get-api-error-message";

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  return useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      queryClient.removeQueries({ queryKey: ["favorites"] });
      queryClient.removeQueries({ queryKey: ["members", "me"] });
      setAccessToken(response.result.accessToken);
      alert("로그인에 성공했어요.");
      router.push("/");
    },
    onError: (error) => {
      alert(getApiErrorMessage(error, "로그인에 실패했어요. 다시 시도해 주세요."));
    },
  });
}