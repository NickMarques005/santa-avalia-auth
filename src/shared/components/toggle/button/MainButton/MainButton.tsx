import React from "react";
import clsx from "clsx";
import styles from "./MainButton.module.scss";
import { MainButtonProps } from "./types";

const MainButton = React.forwardRef<HTMLButtonElement, MainButtonProps>(
  (
    {
      children,
      variant  = "filled",
      scheme   = "primary",
      size     = "md",
      fullWidth = false,
      type      = "button",
      className,
      ...rest
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={clsx(
          styles.btn,
          styles[variant],
          styles[scheme],
          styles[size],
          fullWidth && styles.fullWidth,
          className
        )}
        {...rest}
      >
        {children}
      </button>
    );
  }
);

MainButton.displayName = "MainButton";

export default MainButton;