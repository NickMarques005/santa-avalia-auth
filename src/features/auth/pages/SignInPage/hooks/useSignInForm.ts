import { useState } from "react";
import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { signInValidationSchema } from "@/features/auth/constants/validations/signInValidationSchema";
import {
  SignInFormState,
  ShowPasswordState,
} from "@/features/auth/types/authForm.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

interface UseSignInFormParams {
  signIn: (form: SignInFormState, userRole: UserRole) => Promise<boolean | void>;
  userRole: UserRole;
}

export const useSignInForm = ({ signIn, userRole }: UseSignInFormParams) => {
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
  });

  const {
    values: signInForm,
    errors: signInFormErrors,
    setFieldValue,
    handleChange,
    validateSingleField,
    handleSubmit,
  } = useValidatedForm<SignInFormState>({
    initialValues: { email: "", password: "", rememberMe: false },
    schema: signInValidationSchema,
    onValid: (form) => signIn(form, userRole),
  });

  const handleToggleRememberMe = (checked: boolean) => {
    setFieldValue("rememberMe", checked);
  };

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return {
    signInForm,
    signInFormErrors,
    showPasswords,
    handleInputChange: handleChange,
    handleToggleRememberMe,
    togglePasswordVisibility,
    signInFormInputFieldValidation: validateSingleField,
    handleSignInSubmit: handleSubmit,
  };
};
