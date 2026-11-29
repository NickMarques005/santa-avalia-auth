import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { firebaseAuthService } from "@/features/auth/services/firebase/FirebaseAuthService";
import { SignInFormState } from "@/features/auth/types/authForm.types";
import { isFirebaseError } from "@/features/auth/types/type-guards/isFirebaseError";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { Request_CheckUserAccountArgs } from "@/features/auth/types/authService.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { LoadingStructure } from "@/shared/types/loading/loading.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useMainAppNavigation } from "@/features/auth/hooks/navigation/useMainAppNavigation";

export interface UseSignInLogic {
  signIn: (
    form: SignInFormState,
    userRole: UserRole,
  ) => Promise<boolean | void>;
  signInLoading: LoadingStructure;
}

export const useSignInHandler = (): UseSignInLogic => {
  const signInLoading = useLoading(false);
  const { checkUserAccount, createSession } = useAuthService();
  const { error } = useRequestToast();
  const { navigateToDesktop, navigateToReactivateAccount } =
    useMainAppNavigation();

  const signIn = async (form: SignInFormState, userRole: UserRole) => {
    signInLoading.setLoading(true);

    try {
      const sessionOnly = !form.rememberMe;
      const credentials: Request_CheckUserAccountArgs = {
        email: form.email,
        role: userRole,
      };

      const checkResponse = await checkUserAccount.mutateAsync(credentials);
      if (!checkResponse.success) {
        error(checkResponse.error || "Conta inválida ou não verificada.");
        return false;
      }

      const idToken = await firebaseAuthService.loginWithEmailPassword(
        form.email,
        form.password,
      );

      const sessionResponse = await createSession.mutateAsync({
        idToken,
        sessionOnly,
      });
      if (!sessionResponse.success) {
        await firebaseAuthService.logoutFromFirebase();
        error(sessionResponse.error || "Erro ao criar sessão.");
        return false;
      }

      navigateToDesktop();
      return true;
    } catch (err) {
      console.error("Erro no processo de login:", err);
      await firebaseAuthService.logoutFromFirebase();

      if (isDefaultRequestError(err)) {
        if (err.code === "ACCOUNT_INACTIVE") {
          navigateToReactivateAccount(form.email);
          return false;
        }
        return error(err.message);
      }

      if (isFirebaseError(err)) {
        if (
          err.code === "auth/invalid-credential" ||
          err.code === "auth/wrong-password"
        )
          return error("E-mail ou senha incorretos.");
        if (err.code === "auth/user-not-found")
          return error("Usuário não encontrado.");
      }

      error("Houve um erro inesperado. Tente novamente.");
      return false;
    } finally {
      signInLoading.setLoading(false);
    }
  };

  return { signIn, signInLoading };
};
