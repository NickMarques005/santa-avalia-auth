import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { forgotPasswordValidationSchema } from "@/features/auth/constants/validations/forgotPasswordSchema";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";
import { useResetPasswordHandler } from "@/features/auth/hooks/useResetPasswordHandler";

interface ForgotPasswordFormHandlingParams {
  onSuccessEmailSend: (email: string) => void;
}

type ForgotPasswordFormState = {
  email: string;
};

export const useForgotPasswordFormHandling = ({
  onSuccessEmailSend,
}: ForgotPasswordFormHandlingParams) => {
  const { hardNavigateToSignIn } = useAuthNavigation();
  const { requestResetHandler, requestResetLoading } =
    useResetPasswordHandler();

  const {
    values: form,
    errors,
    handleChange,
    validateSingleField,
    handleSubmit,
  } = useValidatedForm<ForgotPasswordFormState>({
    initialValues: { email: "" },
    schema: forgotPasswordValidationSchema,
    onValid: async ({ email }) => {
      const success = await requestResetHandler(email);
      if (success) onSuccessEmailSend(email);
    },
  });

  return {
    email: form.email,
    errorMessage: errors.email,
    handleChangeEmail: handleChange("email"),
    validateForgotPasswordField: validateSingleField,
    handleSubmitForm: handleSubmit,
    hardNavigateToSignIn,
    isLoading: requestResetLoading,
  };
};
