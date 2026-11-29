import { firebaseAuthService } from "@/features/auth/services/firebase/FirebaseAuthService";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";

type OpenPopup = () => Promise<{ idToken: string; credentials: SSOCredentials }>;

// Em dev o app (auth.santa-avalia-test.com) e o authDomain (santa-avalia.web.app)
// estão em domínios diferentes e o redirect volta sem resultado; o popup não
// depende disso. Em produção o redirect exige app e authDomain no mesmo domínio.
export const useProviderRedirect = (completePopupSSO: (openPopup: OpenPopup) => Promise<void>) => {
  const start = (openPopup: OpenPopup, startRedirect: () => void) => () => {
    if (import.meta.env.DEV) return completePopupSSO(openPopup);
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
