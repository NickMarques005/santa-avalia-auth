import AuthPaths from "@/features/auth/constants/paths/authPaths";
import { useLocation, useNavigate } from "react-router-dom";

interface NavigateOptions {
  /** Substituir a rota atual no histórico? (replace) */
  replace?: boolean;
  /** Estado para passar para a rota (ex: dados temporários) */
  state?: Record<string, unknown>;
}

/**
 * Hook de navegação
 * Inclui funções para:
 * - Navegação SPA via React Router (push/replace)
 * - Navegação forçada com recarregamento completo (hard reload)
 * - Abrir nova aba/janela (external)
 */
export const useNavigationHelper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Navegação SPA dentro do app usando React Router.
   * Usa push (replace=false) por padrão para manter histórico.
   * Use replace=true para substituir rota atual (ex: após login).
   *
   * @param path Rota para navegar, ex: "/dashboard"
   * @param options Configurações extras: replace, state
   */
  const navigateTo = (path: string, options?: NavigateOptions) => {
    navigate(path, {
      replace: options?.replace ?? false,
      state: options?.state,
    });
  };

  /**
   * Volta para a rota anterior no histórico do navegador caso esteja dentro da pilha do app.
   */
  const navigateBack = () => {
    // Tenta pegar a rota anterior salva no estado de localização
    const fromPath = location.state?.from?.pathname;

    if (fromPath) {
      // Se existir rota segura no estado, volta para ela (replace para não empilhar)
      navigate(fromPath, { replace: true });
    }  else {
      // Fallback: navega para login (ou rota segura padrão)
      navigate(AuthPaths.SIGNIN, { replace: true });
    }
  };

  /**
   * Navegação forçada que recarrega toda a página.
   * Use para sair do app, logout, ou para garantir que tudo seja recarregado.
   *
   * @param url URL completa para carregar, pode ser externa ou interna
   */
  const hardNavigateTo = (url: string) => {
    window.location.href = url;
  };

  /**
   * Abre uma URL em uma nova aba ou janela.
   *
   * @param url URL para abrir
   * @param newTab Se true, abre em nova aba. Default true.
   */
  const openInNewTab = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      // Abre na mesma aba — equivale a hardNavigateTo
      window.location.href = url;
    }
  };

  return {
    navigateTo,
    navigateBack,
    hardNavigateTo,
    openInNewTab,
  };
};
