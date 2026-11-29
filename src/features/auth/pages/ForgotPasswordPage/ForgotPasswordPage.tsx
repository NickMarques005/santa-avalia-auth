import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import styles from "./ForgotPasswordPage.module.scss";
import ForgotPasswordForm from "./components/ForgotPasswordForm";
import EmailSentSection from "./components/EmailSentSection";
import { useForgotPasswordLayoutHandling } from "./hooks/useForgotPasswordLayoutHandling";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";

const ForgotPasswordPage = () => {

    const { 
        emailSent,
        handleSuccessEmailSend
    } = useForgotPasswordLayoutHandling();

    return (
        <div className={styles.container}>
            <div className={styles.headerBackground}>
                <div className={styles.headerWrapper}>
                    <BaseLogoApp size={50} showLabel={false} variant={"outline-white"} navigateTo={CompleteMainAppPaths.ROOT} />
                </div>
            </div>
            <div className={styles.card}>
                <div className={styles.cardWrapper}>
                    {!emailSent ? (
                        <ForgotPasswordForm onSuccessEmailSend={handleSuccessEmailSend} />
                    ) : (
                        <EmailSentSection emailSent={emailSent} />
                    )}
                </div>
            </div>
        </div>
    )
}

export default ForgotPasswordPage;