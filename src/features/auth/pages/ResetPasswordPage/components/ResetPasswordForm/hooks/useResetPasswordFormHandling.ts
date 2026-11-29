import { useState } from "react";
import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { resetPasswordValidationSchema } from "@/features/auth/constants/validations/resetPasswordSchema";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";
import { ShowPasswordState } from "@/features/auth/types/authForm.types";
import { useLocation } from "react-router-dom";
import { useResetPasswordHandler } from "@/features/auth/hooks/useResetPasswordHandler";

type ResetPasswordFormState = {
  password: string;
  confirmPassword: string;
};

export const useResetPasswordFormHandling = () => {
  const { hardNavigateToSignIn } = useAuthNavigation();
  const location = useLocation();
  const { changePasswordHandler, changePasswordLoading } = useResetPasswordHandler();

  const [passwordChanged, setPasswordChanged] = useState(false);
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
    confirmPassword: false,
  });

  const getTokenFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get("token");
  };

  const {
    values: form,
    errors,
    handleChange,
    validateSingleField,
    handleSubmit,
  } = useValidatedForm<ResetPasswordFormState>({
    initialValues: { password: "", confirmPassword: "" },
    schema: resetPasswordValidationSchema,
    crossValidateGroups: [["password", "confirmPassword"]],
    onValid: async ({ password }) => {
      const token = getTokenFromUrl();
      if (!token) return;

      const success = await changePasswordHandler(token, password);
      if (success) setPasswordChanged(true);
    },
  });

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return {
    ...form,
    errors,
    passwordChanged,
    showPasswords,
    handleChangePassword: handleChange("password"),
    handleChangeConfirmPassword: handleChange("confirmPassword"),
    handleResetPassword: handleSubmit,
    validateResetPasswordField: validateSingleField,
    togglePasswordVisibility,
    hardNavigateToSignIn,
    isLoading: changePasswordLoading,
  };
};
