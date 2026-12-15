import { SignInFormProps } from './types';
import ExplanationBlock from '@/shared/components/explanation/ExplanationBlock';
import FormInputField from '@/shared/components/input/FormInputField';
import AuthButton from '@/shared/components/toggle/button/AuthButton';
import AuthPaths from '@/shared/constants/paths/authPaths';

import styles from './SignInForm.module.scss';

import { RememberMeAndForgot } from '@/features/auth/pages/SignInPage/components/RememberMeAndForgot';
import { SingleSignOnContainer } from '@/features/auth/components/SingleSignOnContainer';
import { AuthPromptRedirect } from '@/features/auth/components/AuthPromptRedirect';
import { useSignInForm } from '../../hooks/useSignInForm';
import { useSignInHandler } from '@/features/auth/hooks/useSignInHandler';
import { useProviderRedirect } from '@/features/auth/hooks/redirect/useProviderRedirect';
import { useGetRedirectResult } from '@/features/auth/hooks/redirect/useGetRedirectResult';
import BaseForm from '@/shared/components/form/BaseForm';
import { USER_ROLE_LABEL } from '@/shared/types/auth/userRole.types';
import { useInstitutionalEmailHint } from '@/features/auth/services/api/getAccessPolicy';
import { LuMail, LuEye, LuEyeOff, LuKeyRound } from 'react-icons/lu';

const SignInForm = (props: SignInFormProps) => {
  const signInLogic = useSignInHandler();
  const { redirectLoading, completePopupSSO } = useGetRedirectResult({
    action: "signIn"
  });
  const { startGoogleRedirect, startMicrosoftRedirect, startUnisantaRedirect } =
    useProviderRedirect(completePopupSSO);

  const formHandler = useSignInForm({ signIn: signInLogic.signIn, userRole: props.userRole });

  const isProviderLoading = redirectLoading;
  const isSignInLoading = signInLogic.signInLoading.loading || isProviderLoading;

  const roleLabel = USER_ROLE_LABEL[props.userRole ?? ""] ?? "funcionário";
  const institutionalHint = useInstitutionalEmailHint('signIn', props.userRole);
  const passwordRightIcon = formHandler.showPasswords.password ? LuEye : LuEyeOff;

  return (
    <BaseForm
      onSubmit={() => formHandler.handleSignInSubmit()}
      className={styles.container}
    >
      <div className={styles.titleContainer}>
        <ExplanationBlock
          title="Bem-vindo de volta"
          subTitle={institutionalHint ? `Entrando como ${roleLabel} · ${institutionalHint}` : `Entrando como ${roleLabel}`}
          variant="light"
          size="lg"
          align="center"
        />
      </div>

      <div className={styles.inputsContainer}>
        <FormInputField
          id="email"
          type="email"
          placeholder="Email"
          value={formHandler.signInForm.email}
          onChange={formHandler.handleInputChange('email')}
          leftIcon={LuMail}
          iconColor="rgba(168, 221, 240, 0.6)"
          disabled={isSignInLoading}
          errorMessage={formHandler.signInFormErrors.email}
          errorMessagePosition="left"
          onBlur={() => formHandler.signInFormInputFieldValidation('email')}
          theme="ocean"
        />

        <FormInputField
          id="password"
          type={formHandler.showPasswords.password ? 'text' : 'password'}
          placeholder="Senha"
          value={formHandler.signInForm.password}
          onChange={formHandler.handleInputChange('password')}
          leftIcon={LuKeyRound}
          iconColor="rgba(168, 221, 240, 0.6)"
          rightIcon={passwordRightIcon}
          onRightIconPress={() => formHandler.togglePasswordVisibility('password')}
          disabled={isSignInLoading}
          errorMessage={formHandler.signInFormErrors.password}
          onBlur={() => formHandler.signInFormInputFieldValidation('password')}
          theme="ocean"
          errorMessagePosition="left"
        />

        <RememberMeAndForgot
          loading={isSignInLoading}
          remember={formHandler.signInForm.rememberMe}
          onToggleRemember={formHandler.handleToggleRememberMe}
          forgotPasswordPath={props.forgotPasswordPath}
          userRole={props.userRole}
          variant="light"
        />
      </div>

      <div className={styles.submitContainer}>
        <AuthButton
          type="submit"
          textLabel="Continuar"
          userRole={props.userRole}
          variant="ocean"
          disabled={isProviderLoading}
          loading={signInLogic.signInLoading.loading}
        />
      </div>

      <div className={styles.footerContainer}>
        <SingleSignOnContainer
          onGoogleSignIn={startGoogleRedirect}
          onMicrosoftSignIn={startMicrosoftRedirect}
          onUnisantaSignIn={startUnisantaRedirect}
          userRole={props.userRole}
          loading={isSignInLoading}
          textType="light"
          variant="ocean"
          mode={"signIn"}
        />
        <AuthPromptRedirect
          promptText="Não tem uma conta?"
          linkText="Cadastre-se"
          to={AuthPaths.SIGNUP}
          userRole={props.userRole}
          promptType="ocean"
        />
      </div>
    </BaseForm>
  );
};

export default SignInForm;