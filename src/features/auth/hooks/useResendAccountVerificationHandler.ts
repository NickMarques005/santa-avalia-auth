import { useEffect, useState } from "react";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

export const useResendAccountVerificationHandler = () => {
  const { success, error } = useRequestToast();
  const { resendVerification } = useAuthService();
  const resendLoading = useLoading(false);

  const [isWaiting, setIsWaiting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const handleResendVerification = async (email: string) => {
    if (isWaiting) return;

    resendLoading.setLoading(true);

    try {
      const response = await resendVerification.mutateAsync(email);

      if (response.success) {
        success(response.message || "Email reenviado com sucesso!");
        setSecondsLeft(response.data?.secondsLeft || 60);
        setIsWaiting(true);
      } else {
        error(response.error || "Erro ao reenviar.");
        if (response.data?.secondsLeft) {
          setSecondsLeft(response.data.secondsLeft);
          setIsWaiting(true);
        }
      }
    } catch (err) {
      console.error("Erro no reenvio de verificação:", err);
      if (isDefaultRequestError(err)) {
        const data = err.data as { secondsLeft?: number } | undefined;
        if (data?.secondsLeft) {
          setSecondsLeft(data.secondsLeft);
          setIsWaiting(true);
        }
        return error(err.message);
      }
      error("Houve um erro inesperado.");
    } finally {
      resendLoading.setLoading(false);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isWaiting && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsWaiting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isWaiting, secondsLeft]);

  return {
    resendLoading,
    isWaiting,
    secondsLeft,
    handleResendVerification,
  };
};
