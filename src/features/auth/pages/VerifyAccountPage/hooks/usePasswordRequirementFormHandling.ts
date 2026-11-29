import { useState } from "react";
import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { verifyAccountPasswordSchema } from "@/features/auth/constants/validations/verifyAccountPasswordSchema";
import { useAuthService } from "@/features/auth/hooks/useAuthService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

interface PasswordRequirementFormState {
  password: string;
  confirmPassword: string;
}

interface ShowPasswordState {
  password: boolean;
  confirmPassword: boolean;
}

interface UsePasswordRequirementFormHandlingParams {
  token: string;
  onSuccess: () => void;
}

export const usePasswordRequirementFormHandling = ({
  token,
  onSuccess,
}: UsePasswordRequirementFormHandlingParams) => {
  const { verifyAccountWithPassword } = useAuthService();
  const { error } = useRequestToast();

  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
    confirmPassword: false,
  });

  const {
    values: form,
    errors,
    handleChange,
    validateSingleField,
    handleSubmit,
  } = useValidatedForm<PasswordRequirementFormState>({
    initialValues: { password: "", confirmPassword: "" },
    schema: verifyAccountPasswordSchema,
    crossValidateGroups: [["password", "confirmPassword"]],
    onValid: async ({ password }) => {
      try {
        await verifyAccountWithPassword.mutateAsync({ token, password });
        onSuccess();
      } catch (err) {
        if (isDefaultRequestError(err)) {
          error(err.message);
          return;
        }
        error("Não foi possível ativar sua conta. Tente novamente.");
      }
    },
  });

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return {
    password: form.password,
    confirmPassword: form.confirmPassword,
    errors,
    showPasswords,
    isLoading: verifyAccountWithPassword.isPending,
    handleChangePassword: handleChange("password"),
    handleChangeConfirmPassword: handleChange("confirmPassword"),
    handleSubmit,
    togglePasswordVisibility,
    validatePasswordField: validateSingleField,
  };
};
