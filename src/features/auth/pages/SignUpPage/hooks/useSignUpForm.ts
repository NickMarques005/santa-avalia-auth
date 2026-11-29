import { useState } from "react";
import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { signUpValidationSchema } from "@/features/auth/constants/validations/signUpValidationSchema";
import {
  ShowPasswordState,
  SignUpFormState,
} from "@/features/auth/types/authForm.types";

interface UseSignUpFormParams {
  signUp: (form: SignUpFormState) => Promise<boolean | void>;
}

export const useSignUpForm = ({ signUp }: UseSignUpFormParams) => {
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
    confirmPassword: false,
  });

  const {
    values: signUpForm,
    errors: signUpFormErrors,
    handleChange,
    validateSingleField,
    validateFieldByElementId,
    handleSubmit,
  } = useValidatedForm<SignUpFormState>({
    initialValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    schema: signUpValidationSchema,
    crossValidateGroups: [["password", "confirmPassword"]],
    onValid: (form) => signUp(form),
  });

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return {
    signUpForm,
    signUpFormErrors,
    showPasswords,
    handleInputChange: handleChange,
    togglePasswordVisibility,
    signUpFormInputFieldValidation: validateSingleField,
    validateFieldById: validateFieldByElementId,
    handleSignUpSubmit: handleSubmit,
  };
};
