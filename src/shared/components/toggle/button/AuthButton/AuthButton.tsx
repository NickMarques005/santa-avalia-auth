import React from "react";
import BaseLoader from "@/shared/components/loader/BaseLoader";
import { AuthButtonProps } from "./types";
import styles from "./AuthButton.module.scss";
import clsx from "clsx";

const AuthButton: React.FC<AuthButtonProps> = ({
  onClick,
  textLabel,
  type = "submit",
  userRole,
  variant,
  style,
  disabled = false,
  loading = false,
}) => {
  const resolvedVariant = variant ?? (userRole === "administrador" ? "admin" : "default");

  return (
    <button
      onClick={onClick}
      type={type}
      style={style}
      disabled={disabled}
      className={clsx(
        styles.container,
        styles[resolvedVariant],
        disabled && styles.disabled
      )}
    >
      {loading
        ? <BaseLoader size={22} loading={loading} />
        : <span className={styles.label}>{textLabel}</span>
      }
    </button>
  );
};

export default AuthButton;