import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUserRole } from "@/app/contexts/auth/UserRoleContext";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { Response } from "@/shared/types/api/response.types";
import { Request_SSOArgs } from "@/features/auth/types/authService.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { FirebaseError } from "firebase/app";
import { firebaseAuthService } from "@/features/auth/services/firebase/FirebaseAuthService";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";
import { useMainAppNavigation } from "@/features/auth/hooks/navigation/useMainAppNavigation";

interface HandleSSOAuthParams<T = null> {
  idToken: string;
  credentials: SSOCredentials;
  ssoAction: UseMutateAsyncFunction<Response<T>, Error, Request_SSOArgs, unknown>;
  setLoading: (loading: boolean) => void;
}

export const useProviderAuthHandler = () => {
  const { userRole } = useUserRole();
  const { error } = useRequestToast();
  const { navigateToDesktop } = useMainAppNavigation();

  const handleSSOAuth = async <T = null>({
    idToken,
    credentials,
    ssoAction,
    setLoading,
  }: HandleSSOAuthParams<T>) => {
    setLoading(true);
    try {
      if (!idToken || !credentials || !userRole) {
        console.error(`Não foi possível realizar login.`);
        return;
      }

      const ssoResponse = await ssoAction({ idToken, credentials, userRole });

      if (!ssoResponse.success) {
        await firebaseAuthService.logoutFromFirebase();
        error(ssoResponse.error || `Erro ao realizar login.`);
        return;
      }

      navigateToDesktop();
    } catch (err) {
      // Recusa da API (ex.: regras de e-mail institucional) também encerra a sessão do Firebase.
      if (isDefaultRequestError(err)) {
        error(err.message);
      } else if (err instanceof FirebaseError) {
        if (err.code === "auth/account-exists-with-different-credential") {
          error("Essa conta já está autenticada com outro provedor.");
        } else {
          error("Erro inesperado: " + err.message);
        }
      } else {
        error((err as Error).message || "Erro desconhecido durante o login.");
      }

      await firebaseAuthService.logoutFromFirebase();
    } finally {
      setLoading(false);
    }
  };

  return { handleSSOAuth };
};