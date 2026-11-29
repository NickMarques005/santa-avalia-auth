import { LoadingStructure } from "@/shared/types/loading/loading.types";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

export interface VerifyAccountLogic {
  verifyAccountLoading: LoadingStructure;
  requiresPasswordSetup: boolean;
  token: string | null;
  handlePasswordSetupSuccess: () => void;
}

export const useVerifyAccountHandler = (): VerifyAccountLogic => {
  const verifyAccountLoading = useLoading(true);
  const { navigateToVerifyAccountSuccess } = useAuthNavigation();
  const { error } = useRequestToast();
  const location = useLocation();

  const { verifyAccount } = useAuthService();

  const getTokenFromUrl = () => {
    const urlParams = new URLSearchParams(location.search);
    return urlParams.get("token");
  };

  const getRequiresPasswordSetupFromUrl = () => {
    const urlParams = new URLSearchParams(location.search);
    return urlParams.get("requiresPasswordSetup") === "true";
  };

  const token = getTokenFromUrl();
  const requiresPasswordSetup = getRequiresPasswordSetupFromUrl();

  const handleAccountVerification = async (token: string | null) => {
    if (token == null) {
      error("Token não encontrado. Verifique o link de verificação.");
      verifyAccountLoading.setLoading(false);
      return;
    }

    try {
      const response = await verifyAccount.mutateAsync(token);
      if (response.success) {
        navigateToVerifyAccountSuccess();
      } else {
        error(response.error || "Houve um erro ao verificar conta.");
      }
    } catch (err) {
      console.error("Erro na verificação de conta: ", err);
      if (isDefaultRequestError(err)) {
        return error(err.message);
      }
      error("Erro inesperado ao verificar conta.");
    } finally {
      verifyAccountLoading.setLoading(false);
    }
  };

  const handlePasswordSetupSuccess = () => {
    navigateToVerifyAccountSuccess();
  };

  useEffect(() => {
    // Conta criada por admin exige definição de senha antes de verificar —
    // não dispara o GET automático, aguarda submit do PasswordRequirementSection
    if (requiresPasswordSetup) {
      verifyAccountLoading.setLoading(false);
      return;
    }

    const token = getTokenFromUrl();
    handleAccountVerification(token);
    // Só deve rodar quando a URL mudar; getTokenFromUrl/handleAccountVerification/
    // verifyAccountLoading são recriados a cada render e incluí-los repetiria a verificação.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return {
    verifyAccountLoading,
    requiresPasswordSetup,
    token,
    handlePasswordSetupSuccess,
  };
};
