import { SingleSignOnContainerProps } from "./types";
import styles from "./SingleSignOnContainer.module.scss";
import SSOButton from "@/shared/components/toggle/button/SSOButton";
import clsx from "clsx";

const SingleSignOnContainer = ({
  onGoogleSignIn,
  onMicrosoftSignIn,
  onUnisantaSignIn,
  dividerText = "ou entre com",
  textType = "default",
  userRole,
  loading,
  variant = "default",
  mode,
}: SingleSignOnContainerProps) => {
  const isOcean = variant === "ocean";
  const isAdminSignUp = mode === "signUp" && userRole === "administrador";

  const lineClass = isOcean ? styles.lineDark : styles.line;
  const textClass = clsx(
    styles.dividerText,
    isOcean
      ? styles.ocean
      : textType === "light"
        ? styles.light
        : styles.default,
  );

  return (
    <div className={styles.container}>
      <div className={styles.divider}>
        <span className={lineClass} />
        <span className={textClass}>{dividerText}</span>
        <span className={lineClass} />
      </div>

      {isAdminSignUp ? (
        <div key="unisanta-only" className={styles.buttonsContainer}>
          <SSOButton
            type="button"
            onClick={onUnisantaSignIn}
            provider="unisanta"
            variant={variant}
            disabled={loading}
          />
        </div>
      ) : (
        <div
          key="full-provider-set"
          className={clsx(styles.buttonsContainer, styles.fullProviderSet)}
        >
          <SSOButton
            type="button"
            onClick={onGoogleSignIn}
            provider="google"
            disabled={loading}
            variant={variant}
          />
          <SSOButton
            type="button"
            onClick={onMicrosoftSignIn}
            provider="microsoft"
            disabled={loading}
            variant={variant}
          />
          <SSOButton
            type="button"
            onClick={onUnisantaSignIn}
            provider="unisanta"
            disabled={loading}
            variant={variant}
          />
        </div>
      )}
    </div>
  );
};

export default SingleSignOnContainer;
