import { useEffect } from "react";
import { firebaseAuthService } from "@/features/auth/services/firebase/FirebaseAuthService";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { useProviderAuthHandler } from "../useProviderAuthHandler";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { AuthMode } from "@/features/auth/types/authMode.types";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";

type SSOResult = { idToken: string; credentials: SSOCredentials };

interface UseGetRedirectResultParams {
  action: AuthMode; // Define se é login ou cadastro
}

// Resultado do redirecionamento de provedor
// *ATENÇÃO* O resultado só é captado quando app e authDomain do Firebase
// estão no mesmo domínio (ex: produção). Em localhost, authDomain aponta
// para um domínio diferente (ex: santa-avalia.web.app) e o navegador
// bloqueia o acesso ao storage cross-origin usado pelo iframe de retorno,
// então getSSORedirectResult() retorna null silenciosamente, sem erro.
// Por isso, em desenvolvimento, useProviderRedirect usa popup (completePopupSSO).
export const useGetRedirectResult = ({
  action,
}: UseGetRedirectResultParams) => {
  const redirectLoading = useLoading(false);
  const { handleSSOAuth } = useProviderAuthHandler();
  const { ssoSignIn, ssoSignUp } = useAuthService();
  const { error } = useRequestToast();

  const completeSSO = ({ idToken, credentials }: SSOResult) =>
    handleSSOAuth({
      idToken,
      credentials,
      ssoAction:
        action === "signIn" ? ssoSignIn.mutateAsync : ssoSignUp.mutateAsync,
      setLoading: redirectLoading.setLoading,
    });

  // Popup (dev): o resultado volta na própria página, sem getRedirectResult.
  const completePopupSSO = async (openPopup: () => Promise<SSOResult>) => {
    try {
      await completeSSO(await openPopup());
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
      console.error("Erro no login via popup:", err);
      error("Erro ao concluir o login. Tente novamente.");
    }
  };

  useEffect(() => {
    const hadPendingRedirect =
      sessionStorage.getItem("sso_redirect_pending") === "true";

    const processRedirect = async () => {
      try {
        const result = await firebaseAuthService.getSSORedirectResult();

        if (!result) {
          if (hadPendingRedirect) {
            sessionStorage.removeItem("sso_redirect_pending");
            error("Não foi possível concluir o login. Tente novamente.");
          }
          return;
        }

        sessionStorage.removeItem("sso_redirect_pending");
        await completeSSO(result);
      } catch (err) {
        sessionStorage.removeItem("sso_redirect_pending");
        console.error("Erro ao processar redirect result:", err);
        error("Erro ao concluir o login. Tente novamente.");
        redirectLoading.setLoading(false);
      }
    };

    processRedirect();
    // Roda apenas uma vez no mount para capturar o resultado do redirect SSO pendente;
    // as dependências (handleSSOAuth, ssoSignIn/ssoSignUp, error) não são memoizadas e
    // mudam a cada render, então incluí-las repetiria o processamento do redirect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    redirectLoading: redirectLoading.loading,
    completePopupSSO,
  };
};
