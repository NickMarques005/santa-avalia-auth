import AuthPaths from "@/features/auth/constants/paths/authPaths";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";

export const useAuthNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    // Navega para tela de login (SPA)
    navigateToSignIn: () => navigateTo(AuthPaths.SIGNIN),

    // Navega para login com recarregamento completo (hard reload)
    hardNavigateToSignIn: () => hardNavigateTo(AuthPaths.SIGNIN),

    // Navega para tela de cadastro (SPA)
    navigateToSignUp: () => navigateTo(AuthPaths.SIGNUP),

    // Navega para cadastro com recarregamento completo
    hardNavigateToSignUp: () => hardNavigateTo(AuthPaths.SIGNUP),

    // Navega para sucesso de verificação de conta (SPA)
    navigateToVerifyAccountSuccess: () =>
      navigateTo(AuthPaths.VERIFY_ACCOUNT_SUCCESS),

    // Hard reload para sucesso de verificação de conta
    hardNavigateToVerifyAccountSuccess: () =>
      hardNavigateTo(AuthPaths.VERIFY_ACCOUNT_SUCCESS),

    // Navega para tela de esqueci a senha (SPA)
    navigateToForgotPassword: () => navigateTo(AuthPaths.FORGOT_PASSWORD),

    // Hard reload para esqueci a senha
    hardNavigateToForgotPassword: () => hardNavigateTo(AuthPaths.FORGOT_PASSWORD),

    // Navega para tela de resetar senha com token (SPA)
    navigateToResetPassword: (token: string) =>
      navigateTo(`${AuthPaths.RESET_PASSWORD}?token=${token}`),

    // Hard reload para resetar senha com token
    hardNavigateToResetPassword: (token: string) =>
      hardNavigateTo(`${AuthPaths.RESET_PASSWORD}?token=${token}`),

    // Navega para redirecionamento de provider (SPA)
    navigateToRedirectProvider: () => navigateTo(AuthPaths.REDIRECT_PROVIDER),
  };
};