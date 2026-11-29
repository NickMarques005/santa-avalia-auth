import { Link } from "react-router-dom";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";
import styles from "./CircleLogoApp.module.scss";
import { CircleLogoAppProps } from "./types";
import React from "react";

const CircleLogoApp: React.FC<CircleLogoAppProps> = ({
    isLink = true,
    showLabel = true,
    navigateTo,
    onClick,
    background = "linear-gradient(0deg, #c34b8f, #EB5555)",
    size = "3rem",
}) => {
    const logoSrc = images.generic_images.logo.santaavalia_icon_outline_white;

    const circleLogoContent = (
        <div className={styles.circleLogoContainer}>
            <div
                className={styles.circleLogo}
                style={{ background, width: size, height: size }}
            >
                <img src={logoSrc} alt="Logo Santa Avalia branca" />
            </div>
            {showLabel && (
                <span className={styles.circleLogoLabel}>SantaAvalia</span>
            )}
        </div>
    );

    if (!isLink) return circleLogoContent;

    if (navigateTo) {
        return (
            <Link to={navigateTo} className={styles.circleLogoLinkWrapper}>
                {circleLogoContent}
            </Link>
        );
    }

    if (onClick) {
        return (
            <button
                type="button"
                onClick={onClick}
                className={clsx(styles.circleLogoLinkWrapper, styles.resetButton)}
            >
                {circleLogoContent}
            </button>
        );
    }

    return circleLogoContent;
};

export default CircleLogoApp;