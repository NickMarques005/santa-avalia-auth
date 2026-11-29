import { useVerifyAccountHandler } from "@/features/auth/hooks/useVerifyAccountHandler";
import styles from "./VerifyAccountPage.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import VerifyAccountHeader from "./components/VerifyAccountHeader";
import VerifyAccountTitle from "./components/VerifyAccountTitle/VerifyAccountTitle";
import RequestVerificationForm from "./components/RequestVerificationForm";
import PasswordRequirementSection from "./components/PasswordRequirementSection";

const VerifyAccountPage = () => {
  const {
    verifyAccountLoading,
    requiresPasswordSetup,
    token,
    handlePasswordSetupSuccess,
  } = useVerifyAccountHandler();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {verifyAccountLoading.loading ? (
          <div className={styles.loadingContainer}>
            <BaseLoaderBox size={200} />
          </div>
        ) : requiresPasswordSetup && token ? (
          <>
            <VerifyAccountHeader />
            <div className={styles.card}>
              <PasswordRequirementSection
                token={token}
                onSuccess={handlePasswordSetupSuccess}
              />
            </div>
          </>
        ) : (
          <>
            <VerifyAccountHeader />

            <div className={styles.card}>
              <VerifyAccountTitle />
              <div className={styles.divider} />
              <RequestVerificationForm />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyAccountPage;
