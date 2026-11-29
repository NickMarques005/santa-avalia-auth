import { Link } from "react-router-dom";
import images from "@/shared/utils/ui/images/images";
import styles from "./PasswordLogoApp.module.scss";
import clsx from "clsx";
import { PasswordLogoAppProps, PasswordLogoVariant } from "./types";

const PasswordLogoApp = ({
    isLink = true,
    navigateTo,
    onClick,
    variant = "default",
    size = 45,
}: PasswordLogoAppProps) => {
    const getPasswordLogoImage = (logoType: PasswordLogoVariant) => {
        switch (logoType) {
            case "outline-white":
                return images.generic_images.logo.santaavalia_password_icon_outline_white;
            case "default":
            default:
                return images.generic_images.logo.santaavalia_password_icon_default;
        }
    };

    const logoImage = (
        <div className={clsx(styles.logoContainer, variant)}>
            <img
                src={getPasswordLogoImage(variant)}
                alt="Ícone de senha - Santa Avalia"
                className={styles.logoImage}
                style={{ width: size, height: size }}
            />
        </div>
    );

    if (!isLink) return logoImage;

    if (navigateTo) {
        return (
            <Link to={navigateTo} className={styles.logoLinkWrapper}>
                {logoImage}
            </Link>
        );
    }

    if (onClick) {
        return (
            <button
                type="button"
                onClick={onClick}
                className={clsx(styles.logoLinkWrapper, styles.resetButton)}
            >
                {logoImage}
            </button>
        );
    }

    return logoImage;
};

export default PasswordLogoApp;