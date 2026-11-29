import { useValidatedForm } from "@/shared/hooks/form/useValidatedForm";
import { resendAccountVerificationValidationSchema } from "@/features/auth/constants/validations/resendAccountVerificationValidationSchema";
import { ResendAccountVerificationFormState } from "@/features/auth/types/authForm.types";

interface UseResendVerificationFormParams {
  resendAccountVerification: (email: string) => Promise<void>;
}

export const useResendVerificationForm = ({
  resendAccountVerification,
}: UseResendVerificationFormParams) => {
  const {
    values: form,
    errors,
    handleChange,
    validateSingleField,
    handleSubmit,
  } = useValidatedForm<ResendAccountVerificationFormState>({
    initialValues: { resendEmail: "" },
    schema: resendAccountVerificationValidationSchema,
    onValid: ({ resendEmail }) => resendAccountVerification(resendEmail),
  });

  return {
    form,
    errors,
    handleInputChange: handleChange,
    validateSingleField,
    handleFormSubmit: handleSubmit,
  };
};
