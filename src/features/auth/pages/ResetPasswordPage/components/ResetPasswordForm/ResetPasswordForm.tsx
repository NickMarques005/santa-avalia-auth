import FormInputField from "@/shared/components/input/FormInputField";
import styles from "./ResetPasswordForm.module.scss";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import { useResetPasswordFormHandling } from "./hooks/useResetPasswordFormHandling";
import PasswordChangedSection from "../PasswordChangedSection";
import { FaEyeSlash, FaLock } from "react-icons/fa6";

const ResetPasswordForm = () => {

    const {
        password,
        confirmPassword,
        errors,
        passwordChanged,
        showPasswords,
        isLoading,
        handleChangePassword,
        handleChangeConfirmPassword,
        handleResetPassword,
        hardNavigateToSignIn,
        togglePasswordVisibility,
        validateResetPasswordField,
    } = useResetPasswordFormHandling();

    if (passwordChanged) {
        return <PasswordChangedSection onBackToLogin={hardNavigateToSignIn} />;
    }

    const passwordType = showPasswords.password ? "text" : "password";
    const confirmPasswordType = showPasswords.confirmPassword ? "text" : "password";

    const passwordRightIcon = showPasswords.password ? FaEyeSlash : FaLock;
    const confirmPasswordRightIcon = showPasswords.confirmPassword ? FaEyeSlash : FaLock;

    return (
        <div className={styles.formContainer}>
            <div className={styles.textContainer}>
                <h1 className={styles.title}>Redefinir Senha</h1>
                <p className={styles.subtitle}>
                    Insira sua nova senha para redefinir o acesso à sua conta.
                </p>
            </div>

            <form className={styles.form} onSubmit={handleResetPassword}>
                <div className={styles.inputsContainer}>
                    <FormInputField
                        id="new-password"
                        type={passwordType}
                        placeholder="Nova Senha"
                        leftIcon={FaLock}
                        iconColor="#A29E9E"
                        value={password}
                        onChange={handleChangePassword}
                        onBlur={() => validateResetPasswordField("password")}
                        title="Nova Senha"
                        showTitle
                        rightIcon={passwordRightIcon}
                        onRightIconPress={() => togglePasswordVisibility("password")}
                        errorMessage={errors.password}
                        disabled={isLoading}
                    />

                    <FormInputField
                        id="confirm-password"
                        type={confirmPasswordType}
                        placeholder="Repita a Nova Senha"
                        leftIcon={FaLock}
                        iconColor="#A29E9E"
                        value={confirmPassword}
                        onChange={handleChangeConfirmPassword}
                        onBlur={() => validateResetPasswordField("confirmPassword")}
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
                        textLabel="Alterar"
                        disabled={isLoading}
                        loading={isLoading}
                    />
                </div>
            </form>
        </div>
    );
};

export default ResetPasswordForm;