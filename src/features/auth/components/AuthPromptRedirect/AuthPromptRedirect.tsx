import { AuthPromptRedirectProps } from "./types";
import styles from "./AuthPromptRedirect.module.scss";
import AuthLink from "@/shared/components/toggle/link/AuthLink";
import clsx from "clsx";

const AuthPromptRedirect = ({
  promptText,
  linkText = "link",
  to,
  userRole,
  promptType = "default",
}: AuthPromptRedirectProps) => {
  const getPromptLinkVariant = () => {
    if (promptType === "ocean") return "custom-light";

    if (userRole === "administrador") {
      return promptType === "light" ? "admin-light" : "admin";
    }

    return promptType === "light" ? "custom-light" : "default";
  };

  const getPromptTextClass = () => {
    if (promptType === "ocean") return styles.oceanText;
    return promptType === "light" ? styles.lightText : styles.defaultText;
  };

  return (
    <div className={styles.promptContainer}>
      <span className={clsx(styles.promptText, getPromptTextClass())}>
        {promptText}
      </span>
      <AuthLink to={to} label={linkText} variant={getPromptLinkVariant()} />
    </div>
  );
};

export default AuthPromptRedirect;