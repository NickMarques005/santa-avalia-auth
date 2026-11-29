import React from "react";
import clsx from "clsx";
import styles from "./IconWrapper.module.scss";

interface IconWrapperProps {
  children: React.ReactNode;
  hasHover?: boolean;
  onClick?: () => void;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

const IconWrapper: React.FC<IconWrapperProps> = ({
  children,
  hasHover = false,
  onClick,
  size,
  className,
  style,
}) => {
  return (
    <span
      className={clsx(styles.iconWrapper, { [styles.hasHover]: hasHover }, className)}
      onClick={onClick}
      style={{ fontSize: size, ...style }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
    >
      {children}
    </span>
  );
};

export default IconWrapper;