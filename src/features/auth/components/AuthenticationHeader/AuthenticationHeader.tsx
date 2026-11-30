import React from "react";
import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import styles from "./AuthenticationHeader.module.scss";
import { AuthenticationHeaderProps } from "./types";
import clsx from "clsx";
import { useUserRole } from "@/app/contexts/auth/UserRoleContext";
import { UserRole } from "@/shared/types/auth/userRole.types";
import useChooseRolePopover from "./hooks/useChooseRolePopover";
import ChooseRolePopover from "./_parts/ChooseRolePopover";
import MainButton from "@/shared/components/toggle/button/MainButton";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";

const AuthenticationHeader: React.FC<AuthenticationHeaderProps> = ({
  clearRole,
  variant = "outline-white",
  buttonScheme = "primary",
  showLabel = true,
  isMobile = false,
}) => {
  const { userRole, handleUserRole } = useUserRole();
  const chooseRolePopover = useChooseRolePopover();

  const isAdmin = userRole === "administrador";
  const hasClearRole = !!clearRole;

  const handleSelectRole = (role: UserRole) => {
    handleUserRole?.(role);
    chooseRolePopover.close();
  };

  return (
    <div className={clsx(styles.headerContainer, isMobile && styles.mobileHeader)}>
      <div className={clsx(styles.wrapper, !hasClearRole && styles.onlyMainContent)}>
        <div className={clsx(styles.mainContent, isMobile && (isAdmin ? styles.headerBackgroundAdmin : styles.headerBackgroundDefault))}>
          <BaseLogoApp
            variant={variant}
            navigateTo={CompleteMainAppPaths.ROOT}
            showLabel={showLabel}
          />
        </div>

        <div className={styles.subHeaderContent}>
          {
            clearRole && (
              isMobile ? (
                <button
                  ref={chooseRolePopover.triggerRef as React.RefObject<HTMLButtonElement>}
                  onClick={chooseRolePopover.toggle}
                  className={clsx(
                    styles.chooseRoleMobile,
                    isAdmin ? styles.admin : styles.default
                  )}
                >
                  Trocar cargo
                </button>
              ) : (
                <MainButton
                  ref={chooseRolePopover.triggerRef as React.RefObject<HTMLButtonElement>}
                  onClick={chooseRolePopover.toggle}
                  variant="glass"
                  scheme={buttonScheme}
                >
                  Trocar cargo
                </MainButton>
              )
            )}
        </div>
      </div>

      <ChooseRolePopover
        isOpen={chooseRolePopover.isOpen}
        onClose={chooseRolePopover.close}
        triggerRef={chooseRolePopover.triggerRef}
        currentRole={userRole}
        onSelectRole={handleSelectRole}
        placement="bottom-start"
      />
    </div>
  );
};

export default AuthenticationHeader;