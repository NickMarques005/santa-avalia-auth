import React from "react";
import { Link } from "react-router-dom";
import styles from "./ChooseRolePopover.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import BasePopover from "@/shared/components/popover/BasePopover";
import { ChooseRolePopoverProps } from "./types";
import { ROLE_CONFIG } from "./constants/role.config";
import { ImCheckmark } from "react-icons/im";
import { PiQuestion } from "react-icons/pi";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";
import { LuChevronRight } from "react-icons/lu";

const ChooseRolePopover: React.FC<ChooseRolePopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  currentRole,
  onSelectRole,
  placement = "bottom-start",
}) => {
  const handleSelect = (role: UserRole) => {
    onSelectRole(role);
    onClose();
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      placement={placement}
    >
      <div className={styles.header}>
        <div className={styles.titleContainer}>
          <span className={styles.headerTitle}>Selecionar Cargo</span>
          <span className={styles.headerSubtitle}>Escolha como deseja acessar o sistema</span>
        </div>

        <div className={styles.actions}>
          <Link
            to={`${CompleteMainAppPaths.HELP_FAQ}?q=cargo`}
            className={styles.faqLink}
            aria-label="Ir para perguntas frequentes"
            onClick={onClose}
          >
            <PiQuestion size={24} />
          </Link>
        </div>
      </div>

      <div className={styles.roleList}>
        {ROLE_CONFIG.map(({ role, label, description, icon: Icon, colorClass }) => {
          const isActive = currentRole === role;
          return (
            <button
              key={role}
              type="button"
              className={`${styles.roleCard} ${styles[colorClass]} ${isActive ? styles.active : styles.inactive}`}
              onClick={() => handleSelect(role)}
              aria-pressed={isActive}
              aria-label={`Selecionar cargo ${label}`}
            >
              <div className={styles.gloss} />

              <div className={`${styles.checkCircle} ${isActive ? styles.checkActive : ""}`}>
                {isActive && <ImCheckmark size={10} color={"currentColor"} />}
              </div>

              <div className={styles.iconWrapper}>
                <Icon size={20} color="#fff" />
              </div>

              <div className={styles.textGroup}>
                <span className={styles.roleLabel}>{label}</span>
                <span className={styles.roleDescription}>{description}</span>
              </div>

              <div className={styles.arrow}>
                <LuChevronRight size={13} color="rgba(255,255,255,0.6)" />
              </div>
            </button>
          );
        })}
      </div>
    </BasePopover>
  );
};

export default ChooseRolePopover;