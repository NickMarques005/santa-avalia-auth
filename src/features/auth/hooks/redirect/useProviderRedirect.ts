import { firebaseAuthService } from "@/features/auth/services/firebase/FirebaseAuthService";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";

type OpenPopup = () => Promise<{ idToken: string; credentials: SSOCredentials }>;

// Popup por padrão: o redirect só volta com resultado quando a página e o `authDomain` do Firebase estão no mesmo
// domínio (exige proxy de `/__/auth/*`). Para usar redirect em produção, defina VITE_SSO_MODE=redirect.
export const useProviderRedirect = (completePopupSSO: (openPopup: OpenPopup) => Promise<void>) => {
  const start = (openPopup: OpenPopup, startRedirect: () => void) => () => {
    if (import.meta.env.DEV || import.meta.env.VITE_SSO_MODE !== "redirect") return completePopupSSO(openPopup);
    sessionStorage.setItem("sso_redirect_pending", "true");
    startRedirect();
  };

  return {
    startGoogleRedirect: start(
      firebaseAuthService.popupLoginWithGoogle,
      firebaseAuthService.startRedirectLoginWithGoogle,
    ),
    startMicrosoftRedirect: start(
      firebaseAuthService.popupLoginWithMicrosoft,
      firebaseAuthService.startRedirectLoginWithMicrosoft,
    ),
    startUnisantaRedirect: start(
      firebaseAuthService.popupLoginWithUnisanta,
      firebaseAuthService.startRedirectLoginWithUnisanta,
    ),
  };
};
