import AuthPaths from "@/features/auth/constants/paths/authPaths";
import { SignInCardProps } from "./types";
import SignInForm from "../SignInForm";
import styles from "./SignInCard.module.scss";

const SignInCard = ({ userRole }: SignInCardProps) => {

  return (
    <div className={styles.cardContainer}>

      {/* Linhas de brilho decorativas */}
      <div className={styles.shimmerLine} aria-hidden="true" />
      <div className={styles.shimmerLineBottom} aria-hidden="true" />

      <div className={styles.formWrapper}>
        <SignInForm
          userRole={userRole}
          forgotPasswordPath={AuthPaths.FORGOT_PASSWORD}
        />
      </div>
    </div>
  );
};

export default SignInCard;