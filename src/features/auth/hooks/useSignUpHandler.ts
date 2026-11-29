// src/shared/hooks/auth/useSignUpLogic.ts
import { useNavigate } from "react-router-dom";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { useUserRole } from "@/app/contexts/auth/UserRoleContext";
import AuthPaths from "@/features/auth/constants/paths/authPaths";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { SignUpFormState } from "@/features/auth/types/authForm.types";
import { Request_SignUpArgs } from "@/features/auth/types/authService.types";
import { LoadingStructure } from "@/shared/types/loading/loading.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

export interface UseSignUpLogic {
  signUp: (form: SignUpFormState) => Promise<boolean | void>;
  signUpLoading: LoadingStructure;
}

export const useSignUpHandler = (): UseSignUpLogic => {
  const { signUp } = useAuthService();
  const { success, error } = useRequestToast();
  const { userRole } = useUserRole();
  const navigate = useNavigate();

  const signUpLoading = useLoading(false);

  const signUpHandler = async (form: SignUpFormState) => {
    signUpLoading.setLoading(true);
    try {
      const payload: Request_SignUpArgs = {
        name: form.name,
        username: form.username,
        email: form.email,
        password: form.password,
        role: userRole,
      };

      const response = await signUp.mutateAsync(payload);

      if (response.success) {
        success(response.message || "Conta cadastrada com sucesso!");
        navigate(AuthPaths.SIGNIN);
        return true;
      } else {
        error(response.error || "Erro ao criar conta.");
        return false;
      }
    } catch (err) {
      console.error("Erro no cadastro:", err);
      if (isDefaultRequestError(err)) {
        return error(err.message);
      }

      error("Erro inesperado ao criar conta.");
      return false;
    } finally {
      signUpLoading.setLoading(false);
    }
  };

  return { signUp: signUpHandler, signUpLoading };
};
