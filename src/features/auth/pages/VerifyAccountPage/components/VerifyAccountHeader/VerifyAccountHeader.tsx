import CircleLogoApp from "@/shared/components/logo/CircleLogoApp";
import styles from "./VerifyAccountHeader.module.scss";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";

const VerifyAccountHeader = () => {
    return (
        <header className={styles.header}>
            <CircleLogoApp
                navigateTo={CompleteMainAppPaths.ROOT}
                size="4.4rem"
                showLabel={false}
            />
        </header>
    );
};

export default VerifyAccountHeader;
