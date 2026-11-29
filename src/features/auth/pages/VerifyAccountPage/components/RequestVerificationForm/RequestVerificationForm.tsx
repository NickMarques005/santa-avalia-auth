import FormInputField from "@/shared/components/input/FormInputField";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./RequestVerificationForm.module.scss";
import { useResendAccountVerificationHandler } from "@/features/auth/hooks/useResendAccountVerificationHandler";
import { useResendVerificationForm } from "../../hooks/useResendVerificationForm";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";

const RequestVerificationForm = () => {
    const resendLogic = useResendAccountVerificationHandler();
    const formHandler = useResendVerificationForm({ resendAccountVerification: resendLogic.handleResendVerification });
    const { hardNavigateToSignIn } = useAuthNavigation();

    const isLoading = resendLogic.resendLoading.loading || resendLogic.isWaiting;

    return (
        <form className={styles.contentContainer} onSubmit={formHandler.handleFormSubmit}>
            <div className={styles.inputWrapper}>
                <span className={styles.inputLabel}>Email ou nome do usuário</span>
                <FormInputField
                    id={"resend-email"}
                    value={formHandler.form.resendEmail}
                    onChange={formHandler.handleInputChange("resendEmail")}
                    placeholder="Email ou nome do usuário"
                    variant="custom-generic-input-rounded"
                    disabled={isLoading}
                    errorMessage={formHandler.errors.resendEmail}
                    onBlur={() => formHandler.validateSingleField("resendEmail")}
                />
            </div>
            <div className={styles.buttonGroup}>
                <BaseButton
                    type="submit"
                    textLabel={resendLogic.isWaiting ? `${resendLogic.secondsLeft}s` : "Reenviar Solicitação"}
                    loading={resendLogic.resendLoading.loading}
                    disabled={isLoading}
                />
                <BaseButton
                    type="button"
                    onClick={hardNavigateToSignIn}
                    textLabel="Voltar ao login"
                    disabled={resendLogic.resendLoading.loading}
                    variant={"outlined"}
                />
            </div>
        </form>
    );
};

export default RequestVerificationForm;