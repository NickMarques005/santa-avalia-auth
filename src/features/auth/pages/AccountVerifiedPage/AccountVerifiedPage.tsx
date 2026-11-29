// AccountVerifiedPage.tsx
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";
import styles from "./AccountVerifiedPage.module.scss";
import AccountVerifiedHeader from "./components/AccountVerifiedHeader/AccountVerifiedHeader";
import AccountVerifiedTitle from "./components/AccountVerifiedTitle";
import AccountVerifiedAction from "./components/AccountVerifiedAction";
import AnimatedSeahorse from "@/shared/components/feedback/AnimatedSeahorse";

const AccountVerifiedPage = () => {
  const { navigateToSignIn } = useAuthNavigation();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <AccountVerifiedHeader />
        <div className={styles.card}>
          <AccountVerifiedTitle />
          <div className={styles.divider} />
          <AnimatedSeahorse size={150} />
          <AccountVerifiedAction onClick={navigateToSignIn} />
        </div>
      </div>
    </div>
  );
};

export default AccountVerifiedPage;