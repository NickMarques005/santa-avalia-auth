import {
  useCheckUserAccount,
  useCreateUserSession,
  useSignUpUser,
  useVerifyAccountUser,
  useResendVerificationEmail,
  useSsoSignUpUser,
  useSsoSignInUser,
  useSignOutUser,
  useResetPassword,
  useRequestPasswordReset,
  useValidateResetPasswordToken,
  useVerifyAccountWithPassword
} from "@/features/auth/services/api";
import { useGetCustomToken } from "@/features/auth/services/api/getCustomToken";

export const useAuthService = () => {
  const checkUserAccount = useCheckUserAccount();
  const createSession = useCreateUserSession();
  const signUp = useSignUpUser();
  const verifyAccount = useVerifyAccountUser();
  const verifyAccountWithPassword = useVerifyAccountWithPassword();
  const resendVerification = useResendVerificationEmail();
  const ssoSignUp = useSsoSignUpUser();
  const ssoSignIn = useSsoSignInUser();
  const signOut = useSignOutUser();
  const requestPasswordReset = useRequestPasswordReset();
  const validateResetPasswordToken = useValidateResetPasswordToken();
  const resetPassword = useResetPassword();
  const getCustomToken = useGetCustomToken();

  return {
    checkUserAccount,
    createSession,
    signUp,
    verifyAccount,
    verifyAccountWithPassword,
    resendVerification,
    ssoSignUp,
    ssoSignIn,
    signOut,
    requestPasswordReset,
    validateResetPasswordToken,
    resetPassword,
    getCustomToken,
  };
};
