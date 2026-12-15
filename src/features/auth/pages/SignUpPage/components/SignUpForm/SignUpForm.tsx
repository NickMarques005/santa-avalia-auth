import { SignUpFormProps } from "./types";

import AuthPaths from "@/shared/constants/paths/authPaths";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import FormInputField from "@/shared/components/input/FormInputField";
import AuthButton from "@/shared/components/toggle/button/AuthButton";
import { signUpFormInputs } from "@/features/auth/constants/inputs/SignUpForm.inputs";
import { SingleSignOnContainer } from "@/features/auth/components/SingleSignOnContainer";
import { AuthPromptRedirect } from "@/features/auth/components/AuthPromptRedirect";
import BaseForm from "@/shared/components/form/BaseForm";

import styles from "./SignUpForm.module.scss";
import { useSignUpForm } from "../../hooks/useSignUpForm";
import { useSignUpHandler } from "@/features/auth/hooks/useSignUpHandler";
import { ShowPasswordState } from "@/features/auth/types/authForm.types";
import { USER_ROLE_LABEL } from "@/shared/types/auth/userRole.types";
import { useGetRedirectResult } from "@/features/auth/hooks/redirect/useGetRedirectResult";
import { useProviderRedirect } from "@/features/auth/hooks/redirect/useProviderRedirect";
import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import { env } from "@/shared/config/env";
import { useInstitutionalEmailHint } from "@/features/auth/services/api/getAccessPolicy";

const SignUpForm = ({ userRole, isMobile }: SignUpFormProps) => {
  const signUpLogic = useSignUpHandler();
  const formHandler = useSignUpForm({ signUp: signUpLogic.signUp });
  const { isTabletLargeDown } = useResponsive();

  const { redirectLoading, completePopupSSO } = useGetRedirectResult({
    action: "signUp",
  });
  const { startGoogleRedirect, startMicrosoftRedirect, startUnisantaRedirect } =
    useProviderRedirect(completePopupSSO);

  const isAdmin = userRole === "administrador";
  const isSignUpLoading = signUpLogic.signUpLoading.loading || redirectLoading;
  const inputTheme = isAdmin ? "admin" : "default";
  const inputIconColor = "#A29E9E";

  const roleLabel = USER_ROLE_LABEL[userRole ?? ""] ?? "funcionário";
  const institutionalHint = useInstitutionalEmailHint("signUp", userRole);

  return (
    <BaseForm
      onSubmit={() => formHandler.handleSignUpSubmit()}
      onValidateField={formHandler.validateFieldById}
      className={styles.container}
    >
      <div className={styles.titleContainer}>
        <ExplanationBlock
          title="Crie sua conta"
          subTitle={`Acesso como ${roleLabel} · ${institutionalHint ?? "Leva menos de um minuto"}`}
          variant={isMobile ? "light" : "default"}
          align={"left"}
        />
      </div>

      <div className={styles.inputsContainer}>
        {signUpFormInputs.map((field) => {
          const isPasswordField =
            field.key === "password" || field.key === "confirmPassword";

          const inputType = isPasswordField
            ? formHandler.showPasswords[field.key as keyof ShowPasswordState]
              ? "text"
              : "password"
            : field.type;

          const rightIcon =
            field.iconRight && isPasswordField
              ? formHandler.showPasswords[field.key as keyof ShowPasswordState]
                ? field.iconRight.show
                : field.iconRight.hide
              : undefined;

          return (
            <FormInputField
              key={field.id}
              id={field.id}
              type={inputType}
              placeholder={field.placeholder}
              value={formHandler.signUpForm[field.key]}
              onChange={formHandler.handleInputChange(field.key)}
              leftIcon={field.icon}
              iconColor={inputIconColor}
              rightIcon={rightIcon}
              onRightIconPress={
                isPasswordField
                  ? () =>
                      formHandler.togglePasswordVisibility(
                        field.key as keyof ShowPasswordState,
                      )
                  : undefined
              }
              errorMessage={formHandler.signUpFormErrors[field.key]}
              errorMessageColor="default"
              forceErrorMessage={isTabletLargeDown}
              onBlur={() =>
                formHandler.signUpFormInputFieldValidation(field.key)
              }
              disabled={isSignUpLoading}
              variant={"default"}
              theme={inputTheme}
            />
          );
        })}
      </div>

      <div className={styles.submitContainer}>
        <AuthButton
          type="submit"
          textLabel="Cadastrar"
          userRole={userRole}
          disabled={isSignUpLoading}
          loading={isSignUpLoading}
        />
      </div>

      <p className={styles.legalNotice}>
        Ao criar sua conta ou entrar com Google/Microsoft, você concorda com os{" "}
        <a href={`${env.app.mainAppUrl}/termos-de-uso`} target="_blank" rel="noopener noreferrer">
          Termos de Uso
        </a>{" "}
        e a{" "}
        <a href={`${env.app.mainAppUrl}/politica-de-privacidade`} target="_blank" rel="noopener noreferrer">
          Política de Privacidade
        </a>
        .
      </p>

      <div className={styles.footerContainer}>
        <SingleSignOnContainer
          onGoogleSignIn={startGoogleRedirect}
          onMicrosoftSignIn={startMicrosoftRedirect}
          onUnisantaSignIn={startUnisantaRedirect}
          userRole={userRole}
          loading={isSignUpLoading}
          textType={"default"}
          dividerText="ou inscreva-se com"
          mode={"signUp"}
        />
        <AuthPromptRedirect
          promptText="Já possui uma conta?"
          linkText="Entre agora"
          to={AuthPaths.SIGNIN}
          userRole={userRole}
          promptType={"default"}
        />
      </div>
    </BaseForm>
  );
};

export default SignUpForm;
