import FormInputField from "@/shared/components/input/FormInputField";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import { LuLock, LuEye, LuEyeOff } from "react-icons/lu";
import styles from "./PasswordRequirementSection.module.scss";
import { usePasswordRequirementFormHandling } from "../../hooks/usePasswordRequirementFormHandling";

interface PasswordRequirementSectionProps {
  token: string;
  onSuccess: () => void;
}

const PasswordRequirementSection = ({
  token,
  onSuccess,
}: PasswordRequirementSectionProps) => {
  const {
    password,
    confirmPassword,
    errors,
    showPasswords,
    isLoading,
    handleChangePassword,
    handleChangeConfirmPassword,
    handleSubmit,
    togglePasswordVisibility,
    validatePasswordField,
  } = usePasswordRequirementFormHandling({ token, onSuccess });

  const passwordType = showPasswords.password ? "text" : "password";
  const confirmPasswordType = showPasswords.confirmPassword
    ? "text"
    : "password";

  const passwordRightIcon = showPasswords.password ? LuEyeOff : LuEye;
  const confirmPasswordRightIcon = showPasswords.confirmPassword
    ? LuEyeOff
    : LuEye;

  return (
    <div className={styles.formContainer}>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>Defina sua senha</h1>
        <p className={styles.subtitle}>
          Sua conta foi criada por um administrador. Escolha uma senha para
          concluir a ativação e acessar o Santa Avalia.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputsContainer}>
          <FormInputField
            id="new-password"
            type={passwordType}
            placeholder="Nova Senha"
            leftIcon={LuLock}
            iconColor="#A29E9E"
            value={password}
            onChange={handleChangePassword}
            onBlur={() => validatePasswordField("password")}
            title="Senha"
            showTitle
            rightIcon={passwordRightIcon}
            onRightIconPress={() => togglePasswordVisibility("password")}
            errorMessage={errors.password}
            disabled={isLoading}
          />

          <FormInputField
            id="confirm-password"
            type={confirmPasswordType}
            placeholder="Repita a Senha"
            leftIcon={LuLock}
            iconColor="#A29E9E"
            value={confirmPassword}
            onChange={handleChangeConfirmPassword}
            onBlur={() => validatePasswordField("confirmPassword")}
            title="Confirmar Senha"
            showTitle
            rightIcon={confirmPasswordRightIcon}
            onRightIconPress={() => togglePasswordVisibility("confirmPassword")}
            errorMessage={errors.confirmPassword}
            disabled={isLoading}
          />
        </div>

        <div className={styles.formListButton}>
          <BaseButton
            type="submit"
            textLabel="Ativar conta"
            disabled={isLoading}
            loading={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

export default PasswordRequirementSection;