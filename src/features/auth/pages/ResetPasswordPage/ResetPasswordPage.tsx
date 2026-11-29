import styles from "./ResetPasswordPage.module.scss";
import PasswordLogoApp from "@/shared/components/logo/PasswordLogoApp";
import images from "@/shared/utils/ui/images/images";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import { useResetPasswordLayoutHandling } from "./hooks/useResetPasswordLayoutHandling";
import { useValidateResetTokenHandler } from "./hooks/useResetTokenValidation";
import ResetPasswordCard from "./components/ResetPasswordCard";
import NotAllowedSection from "./components/NotAllowedSection";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";

const ResetPasswordPage = () => {
  const { isMobile } = useResetPasswordLayoutHandling();
  const { validateTokenLoading, isTokenValid } = useValidateResetTokenHandler();

  return (
    <div className={styles.container}>
      {validateTokenLoading.loading ? (
        <div className={styles.loadingContainer}>
          <BaseLoaderBox size={200} />
        </div>
      ) : (
        <div className={styles.wrapper}>
          <div className={styles.headerBackground}>
            <div className={styles.headerWrapper}>
              {isMobile && (
                <div
                  className={styles.illustrationMobile}
                  style={{
                    backgroundImage: `url(${images.authentication_images.illustration.reset_password_background_illustration_type_2})`,
                  }}
                />
              )}
            </div>
          </div>

          <div className={styles.cardWrapper}>
            <div className={styles.iconContainer}>
              <PasswordLogoApp
                size={50}
                variant={"outline-white"}
                navigateTo={CompleteMainAppPaths.ROOT}
              />
            </div>
            {isTokenValid ? <ResetPasswordCard /> : <NotAllowedSection />}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResetPasswordPage;
