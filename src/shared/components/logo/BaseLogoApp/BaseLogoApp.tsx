import { Link } from "react-router-dom";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";
import styles from "./BaseLogoApp.module.scss";
import { BaseLogoAppProps, LogoVariant } from "./types";

const BaseLogoApp: React.FC<BaseLogoAppProps> = ({
    showLabel = true,
    isLink = true,
    navigateTo,
    onClick,
    variant = "default",
    size = 45,
}) => {
    const getLogoImage = (logoType: LogoVariant) => {
        switch (logoType) {
            case "outline-red":
                return images.generic_images.logo.santaavalia_icon_outline_red;
            case "outline-white":
                return images.generic_images.logo.santaavalia_icon_outline_white;
            case "default":
            default:
                return images.generic_images.logo.santaavalia_icon_default;
        }
    };

    const logoContent = (
        <div className={clsx(styles.logoContainer, variant)}>
            <img
                src={getLogoImage(variant)}
                alt="Logo Santa Avalia"
                className={styles.logoImage}
                style={{ width: size, height: size }}
            />
            {showLabel && (
                <span
                    className={clsx(styles.logoLabel, {
                        [styles["custom-white"]]: variant === "outline-white",
                    })}
                >
                    Santa Avalia
                </span>
            )}
        </div>
    );

    if (!isLink) return logoContent;

    if (navigateTo) {
        return (
            <Link to={navigateTo} className={styles.logoLinkWrapper}>
                {logoContent}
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
                {logoContent}
            </button>
        );
    }

    return logoContent;
};

export default BaseLogoApp;