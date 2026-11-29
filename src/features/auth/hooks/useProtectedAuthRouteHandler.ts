import { useEffect, useState } from "react";
import { useUserService } from "@/features/user/hooks/useUserService";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";

/**
 * Hook que lida com a lógica de rota protegida de autenticação (login/cadastro).
 * Verifica se o usuário já está autenticado e deve ser redirecionado.
 */
export function useProtectedAuthRouteHandler() {
  const { checkCurrentUserSession } = useUserService();
  const [isChecking, setIsChecking] = useState(true);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [authAuthorized, setAuthAuthorized] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const result = await checkCurrentUserSession.refetch();
        if (result.isSuccess) {
          setShouldRedirect(true);
        } else {
          setAuthAuthorized(true); // Permite autenticação
        }
      } catch {
        setAuthAuthorized(true); // Também autoriza visualização se der erro
      } finally {
        setIsChecking(false);
      }
    };

    checkSession();
    // Roda apenas uma vez ao entrar na rota; checkCurrentUserSession vem de useQuery e
    // é uma referência nova a cada render, então incluí-la repetiria a checagem de sessão.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isChecking,
    shouldRedirect,
    authAuthorized,
    fullRedirectUrl: `${CompleteMainAppPaths.DESKTOP}`,
  };
}