import CircleLogoApp from "@/shared/components/logo/CircleLogoApp";
import styles from "./AccountVerifiedHeader.module.scss";

const AccountVerifiedHeader = () => (
  <header className={styles.header}>
    <CircleLogoApp isLink={false} size="4.4rem" showLabel={false} />
  </header>
);

export default AccountVerifiedHeader;
